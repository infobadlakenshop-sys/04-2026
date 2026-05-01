const { createClient } = require('@supabase/supabase-js');
const fs = require('fs');
const path = require('path');

// Read .env file manually
const envContent = fs.readFileSync(path.join(process.cwd(), '.env'), 'utf8');
const envVars = {};
envContent.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    envVars[match[1].trim()] = match[2].trim().replace(/^["']|["']$/g, '');
  }
});

const supabase = createClient(
  envVars.NEXT_PUBLIC_SUPABASE_URL,
  envVars.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

const imageFolders = [
  { folder: 'blauw', files: ['IMG_0178.JPG', 'IMG_0184.jpeg', 'IMG_3569.jpeg', 'IMG_3570.jpeg'] },
  { folder: 'rose', files: ['IMG_0164.JPG', 'IMG_0172.jpeg', 'IMG_3575.jpeg', 'IMG_3577.jpeg'] },
  { folder: 'paars', files: ['IMG_0231.JPG', 'IMG_0249.jpeg', 'IMG_3584.jpeg', 'IMG_3585.jpeg'] },
  { folder: 'palm-green', files: ['IMG_0096.jpeg', 'IMG_0117.jpeg', 'IMG_3564.jpeg', 'IMG_3565.jpeg'] },
  { folder: 'bordeaux-rood', files: ['IMG_0213.JPG', 'IMG_0044.jpeg', 'IMG_0173.jpeg', 'IMG_3579.jpeg', 'IMG_3583.jpeg'] },
  { folder: 'images', files: ['IMG_0140.JPG'] }
];

async function uploadImages() {
  console.log('Starting image upload to Supabase Storage...\n');

  const uploadedUrls = {};

  for (const { folder, files } of imageFolders) {
    console.log(`Processing folder: ${folder}`);
    uploadedUrls[folder] = [];

    for (const file of files) {
      const filePath = path.join(process.cwd(), 'public', folder, file);

      try {
        // Check if file exists and is not a placeholder
        const stats = fs.statSync(filePath);

        if (stats.size < 100) {
          console.log(`  ⚠️  Skipping ${file} (placeholder file)`);
          continue;
        }

        // Read the file
        const fileBuffer = fs.readFileSync(filePath);

        // Upload to Supabase Storage
        const storagePath = `${folder}/${file}`;
        const { data, error } = await supabase.storage
          .from('product-images')
          .upload(storagePath, fileBuffer, {
            contentType: file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg') ? 'image/jpeg' : 'image/png',
            upsert: true
          });

        if (error) {
          console.log(`  ❌ Error uploading ${file}:`, error.message);
        } else {
          const { data: { publicUrl } } = supabase.storage
            .from('product-images')
            .getPublicUrl(storagePath);

          uploadedUrls[folder].push(publicUrl);
          console.log(`  ✅ Uploaded ${file}`);
        }
      } catch (err) {
        console.log(`  ❌ Error processing ${file}:`, err.message);
      }
    }
    console.log('');
  }

  console.log('\n=== Upload Complete ===');
  console.log('\nGenerated URLs:');
  console.log(JSON.stringify(uploadedUrls, null, 2));
}

uploadImages().catch(console.error);
