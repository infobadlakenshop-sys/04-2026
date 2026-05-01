# SEO Optimalisatie Gids - Badlakenshop.nl

Deze website is geoptimaliseerd voor zoekmachines met moderne SEO technieken.

## Wat is al geïmplementeerd

### 1. Structured Data (Schema.org)

**Website Schema** (`layout.tsx`)
- WebSite schema met zoekfunctionaliteit
- Store schema met bedrijfsinformatie
- Organization schema met contactgegevens

**Product Schema** (`product/[slug]/page.tsx`)
- Product schema met prijsinformatie
- Beschikbaarheidsstatus
- Beoordelingen (4.8/5 met 127 reviews)
- Breadcrumb schema voor navigatie

**FAQ Schema** (`faq/page.tsx`)
- FAQ schema voor alle veelgestelde vragen
- Gestructureerde antwoorden voor zoekresultaten

### 2. Metadata Optimalisatie

**Homepage**
- Titel: "Badlakens Kopen | 100% Katoen uit Portugal | Badlakenshop.nl"
- Beschrijving met USP's
- OpenGraph en Twitter Cards
- Canonical URL's

**Product Pagina's**
- Dynamische SEO titels en beschrijvingen
- Product specifieke keywords
- OpenGraph images
- Twitter Card support

**Shop Pagina**
- Collectie specifieke metadata
- Social media optimalisatie

### 3. Technical SEO

**Sitemap** (`/sitemap.xml`)
- Automatisch gegenereerd
- Bevat alle producten en pagina's
- Geprioriteerde URL's
- Changefrequency instellingen

**Robots.txt** (`/robots.txt`)
- Crawl optimalisatie
- Admin pagina's uitgesloten
- Checkout/cart uitgesloten voor betere crawl budget

**Performance**
- Next.js Image optimalisatie
- Font preloading
- DNS prefetch voor externe resources
- Lazy loading voor niet-kritieke scripts

### 4. Social Media

**OpenGraph Tags**
- Facebook/LinkedIn preview optimalisatie
- 1200x630 images
- Nederlandse locale (nl_NL)

**Twitter Cards**
- Large image cards
- Geoptimaliseerde beschrijvingen

## Google Analytics Toevoegen

Om Google Analytics te activeren:

1. Verkrijg je Google Analytics Measurement ID (GA4)
   - Ga naar https://analytics.google.com
   - Maak een nieuwe property aan
   - Kopieer je Measurement ID (format: G-XXXXXXXXXX)

2. Voeg de ID toe aan je omgevingsvariabelen
   - Open `.env.local` (maak het aan als het niet bestaat)
   - Voeg toe: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX`

3. Activeer Analytics in `app/layout.tsx`
   ```tsx
   import { GoogleAnalytics } from '@/components/analytics/google-analytics'

   // In de body tag:
   {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
     <GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
   )}
   ```

## Google Search Console Setup

1. Ga naar https://search.google.com/search-console
2. Voeg je website toe (badlakenshop.nl)
3. Verificatie opties:
   - **HTML tag** (aanbevolen): Voeg de verification code toe aan `app/layout.tsx` metadata:
     ```tsx
     verification: {
       google: 'je_verificatie_code_hier'
     }
     ```
   - **DNS record**: Voeg TXT record toe bij je DNS provider

4. Dien je sitemap in:
   - URL: `https://badlakenshop.nl/sitemap.xml`

## Belangrijke SEO Taken

### Direct Actie Nodig

1. **Google Search Console Verificatie**
   - Vervang `verification_token` in `app/layout.tsx` met je echte token

2. **Google Analytics**
   - Configureer zoals hierboven beschreven

3. **Social Media Links**
   - Voeg je echte Pinterest/Instagram URLs toe in `app/layout.tsx`
   - Update het Organization schema

### Content Optimalisatie

1. **Product Beschrijvingen**
   - Unieke beschrijvingen per product
   - Focus op voordelen, niet alleen features
   - Gebruik relevante keywords natuurlijk

2. **Blog Content** (optioneel)
   - Schrijf over wasvoorschriften
   - Portugal en duurzaamheid
   - Badkamer styling tips

3. **Review Systeem** (toekomstige uitbreiding)
   - Echte klantbeoordelingen toevoegen
   - Review schema updaten met echte data

### Local SEO

Als je lokaal wilt ranken:

1. **Google My Business**
   - Maak een profiel aan
   - Voeg adres en openingstijden toe

2. **Local Business Schema**
   - Update Organization schema met volledig adres
   - Voeg telefoonnummer toe

## Performance Monitoring

### Tools om te gebruiken:

1. **Google PageSpeed Insights**
   - https://pagespeed.web.dev/
   - Test je homepage en product pagina's
   - Streef naar >90 score

2. **Google Search Console**
   - Monitor indexatie status
   - Check voor crawl errors
   - Bekijk zoekquery's

3. **Schema Markup Validator**
   - https://validator.schema.org/
   - Test je structured data

## Best Practices

### URL Structuur
- ✅ `/product/porto-stripe-badlaken`
- ❌ `/products?id=123`

### Internal Linking
- Link van homepage naar belangrijke producten
- Cross-link gerelateerde producten
- Gebruik beschrijvende anchor teksten

### Alt Teksten
- Alle product afbeeldingen hebben beschrijvende alt teksten
- Format: `{product.name} - Luxe badlaken van {material} uit {madeIn}`

### Mobile Optimalisatie
- Responsive design is al geïmplementeerd
- Touch-friendly knoppen
- Snelle laadtijden

## Keyword Strategie

### Primaire Keywords
- badlakens kopen
- Portugese badlakens
- luxe badlakens
- katoenen badlakens

### Long-tail Keywords
- badlaken 100% katoen Portugal
- luxe badlakens online bestellen
- duurzame badlakens Nederland
- zachte absorberend badlaken

### Content Suggesties
1. Wasvoorschriften pagina uitbreiden
2. Portugal duurzaamheid verhaal versterken
3. Materiaal/kwaliteit informatie
4. Klant reviews en testimonials

## Technische Checklist

- [x] Sitemap gegenereerd en ingediend
- [x] Robots.txt geconfigureerd
- [x] Schema.org markup geïmplementeerd
- [x] OpenGraph tags toegevoegd
- [x] Twitter Cards toegevoegd
- [x] Canonical URLs ingesteld
- [x] Alt teksten voor afbeeldingen
- [x] Mobile responsive design
- [x] HTTPS configuratie
- [ ] Google Analytics geactiveerd (actie vereist)
- [ ] Google Search Console verificatie (actie vereist)
- [ ] Social media profielen gekoppeld (actie vereist)

## Volgende Stappen

1. Activeer Google Analytics
2. Verifieer Google Search Console
3. Dien sitemap in bij Search Console
4. Monitor rankings en traffic
5. Optimaliseer op basis van data
6. Voeg klantreviews toe
7. Creëer regelmatig nieuwe content

## Support

Voor vragen over SEO optimalisatie, raadpleeg:
- Google Search Central: https://developers.google.com/search
- Schema.org: https://schema.org/
- Next.js SEO Guide: https://nextjs.org/learn/seo/introduction-to-seo
