import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

const envFile = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8');
const supabaseUrl = envFile.match(/NEXT_PUBLIC_SUPABASE_URL=(.+)/)?.[1]?.trim() || '';
const supabaseKey = envFile.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/)?.[1]?.trim() || '';

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase credentials in .env file');
}

const supabase = createClient(supabaseUrl, supabaseKey);

const folders = ['blauw', 'bordeaux-rood', 'paars', 'palm-green', 'rose', 'images'];

async function uploadImagesToSupabase() {
  console.log('Starting image migration to Supabase Storage...\n');

  for (const folder of folders) {
    const folderPath = path.join(process.cwd(), 'public', folder);

    if (!fs.existsSync(folderPath)) {
      console.log(`Skipping ${folder} - folder not found`);
      continue;
    }

    const files = fs.readdirSync(folderPath);
    console.log(`\nProcessing folder: ${folder}`);
    console.log(`Found ${files.length} files`);

    for (const file of files) {
      if (!['.jpg', '.jpeg', '.JPG', '.JPEG', '.png', '.PNG'].some(ext => file.endsWith(ext))) {
        continue;
      }

      const filePath = path.join(folderPath, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');

      if (fileContent.startsWith('https://stackblitz.com/storage/blobs/redirect/')) {
        console.log(`  ${file}: Fetching from StackBlitz...`);

        try {
          const response = await fetch(fileContent.trim());
          if (!response.ok) {
            console.log(`    ❌ Failed to fetch: ${response.status}`);
            continue;
          }

          const blob = await response.blob();
          const buffer = Buffer.from(await blob.arrayBuffer());

          const storagePath = `${folder}/${file}`;
          const { error } = await supabase.storage
            .from('product-images')
            .upload(storagePath, buffer, {
              contentType: blob.type,
              cacheControl: '3600',
              upsert: true,
            });

          if (error) {
            console.log(`    ❌ Upload failed: ${error.message}`);
          } else {
            console.log(`    ✅ Uploaded successfully`);
          }
        } catch (err: any) {
          console.log(`    ❌ Error: ${err.message}`);
        }
      } else {
        console.log(`  ${file}: Skipping (not a StackBlitz redirect)`);
      }
    }
  }

  console.log('\n✅ Migration complete!');
  console.log('\nNext steps:');
  console.log('1. Update lib/products.ts to use Supabase Storage URLs');
  console.log('2. Format: ${supabaseUrl}/storage/v1/object/public/product-images/{folder}/{filename}');
}

uploadImagesToSupabase().catch(console.error);
