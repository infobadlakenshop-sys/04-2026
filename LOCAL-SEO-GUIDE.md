# Local SEO Implementation Guide

Deze gids legt uit hoe je de local SEO implementatie gebruikt en onderhoudt voor Badlakenshop.nl.

## Overzicht

De local SEO implementatie bevat:
- Gestructureerde data (Schema.org markup)
- NAP (Name, Address, Phone) consistentie
- Locatie-specifieke content
- Google Business Profile optimalisatie

## Componenten

### 1. Local Business Schema (`components/seo/local-business-schema.tsx`)

Herbruikbare component voor het toevoegen van gestructureerde data aan pagina's.

**Gebruik:**
```tsx
import LocalBusinessSchema from '@/components/seo/local-business-schema';
import { localBusinessData } from '@/lib/local-seo-config';

<LocalBusinessSchema data={localBusinessData} type="Store" />
```

**Schema Types:**
- `Store` - Voor winkel/bedrijf pagina's
- `LocalBusiness` - Voor algemene bedrijfspagina's
- `Organization` - Voor organisatie informatie

### 2. NAP Footer Component (`components/seo/nap-footer.tsx`)

Consistent contact informatieblok met gestructureerde data markup.

**Gebruik:**
```tsx
import NAPFooter from '@/components/seo/nap-footer';
import { napData } from '@/lib/local-seo-config';

<NAPFooter data={napData} showIcons={true} />
```

**Features:**
- Consistent NAP formaat door de hele site
- Microdata markup voor zoekmachines
- Klikbare telefoon en email links
- Optionele iconen

### 3. Location Section (`components/home/location-section.tsx`)

Locatie-specifieke content sectie voor de homepage.

**Gebruik:**
```tsx
import { LocationSection } from '@/components/home/location-section';

<LocationSection />
```

**Content:**
- Nederlandse steden waar je levert
- Lokale voordelen
- Verzending informatie
- Trust signals

### 4. Local SEO Config (`lib/local-seo-config.ts`)

Centrale configuratie voor alle local SEO data.

**Belangrijke Functies:**

#### `localBusinessData`
Alle bedrijfsinformatie voor schema markup:
```typescript
export const localBusinessData: LocalBusinessData = {
  name: "Badlakenshop.nl",
  address: {
    streetAddress: "Uw Bedrijfsadres",
    addressLocality: "Amsterdam",
    // ...
  },
  phone: "+31 6 12345678",
  email: "info@badlakenshop.nl",
  // ...
}
```

#### `napData`
NAP data voor footer en contact pagina's:
```typescript
export const napData: NAPData = {
  businessName: "Badlakenshop.nl",
  address: { /* ... */ },
  phone: "+31 6 12345678",
  email: "info@badlakenshop.nl"
}
```

#### `generateLocalSEOMetadata()`
Genereer SEO metadata met lokale keywords:
```typescript
const seo = generateLocalSEOMetadata(
  "Premium Badlakens",
  "Luxe Portugese badlakens van 100% katoen",
  ["extra zacht", "absorberend"]
);
```

#### Schema Helpers
- `breadcrumbSchema()` - Voor breadcrumb navigatie
- `productSchema()` - Voor product pagina's
- `organizationSchema` - Voor organisatie markup

## Implementatie in Layout

In `app/layout.tsx` zijn drie schema types toegevoegd:

1. **Website Schema** - Basis website informatie
2. **Store Schema** - Lokale winkel informatie met:
   - Volledig adres
   - Telefoonnummer
   - Email
   - Openingstijden
   - Geo-coördinaten
   - Servicegebied (Nederland)
3. **Organization Schema** - Bedrijfsinformatie met:
   - Contact informatie
   - Social media links
   - Logo

## NAP Consistentie

NAP (Name, Address, Phone) moet **exact hetzelfde** zijn op alle plaatsen:

### Locaties waar NAP voorkomt:
1. `app/layout.tsx` - Schema markup
2. `components/layout/footer.tsx` - Footer met microdata
3. `lib/local-seo-config.ts` - Centrale config

### Belangrijk:
- Gebruik altijd dezelfde schrijfwijze
- Gebruik altijd hetzelfde telefoonnummer formaat
- Gebruik altijd hetzelfde email adres
- Update alle locaties tegelijk bij wijzigingen

## Google Business Profile Integratie

### Stappen voor optimale integratie:

1. **Maak een Google Business Profile aan**
   - Ga naar https://business.google.com
   - Voeg je bedrijf toe
   - Verifieer je bedrijf

2. **Zorg voor NAP consistentie**
   - Gebruik exact dezelfde NAP als op je website
   - Update `lib/local-seo-config.ts` met correcte gegevens

3. **Voeg je website toe**
   - Link je website in Google Business Profile
   - Gebruik dezelfde URL als in schema markup

4. **Voeg foto's toe**
   - Product foto's
   - Bedrijfsfoto's
   - Logo

5. **Verzamel reviews**
   - Vraag klanten om reviews
   - Reageer op reviews

### Google Business Profile Checklist:
- [ ] Bedrijfsnaam is exact hetzelfde als op website
- [ ] Adres is exact hetzelfde als in schema markup
- [ ] Telefoonnummer is exact hetzelfde (formaat!)
- [ ] Website URL is toegevoegd
- [ ] Bedrijfscategorie is ingesteld
- [ ] Openingstijden zijn ingevuld
- [ ] Foto's zijn toegevoegd
- [ ] Bedrijfsbeschrijving is ingevuld
- [ ] Service gebied is ingesteld (Nederland)

## Locatie-specifieke Keywords

In `lib/local-seo-config.ts` zijn lokale keywords gedefinieerd:

```typescript
const locationKeywords = [
  "Nederland",
  "Amsterdam",
  "handdoeken Nederland",
  "Portugese handdoeken Amsterdam",
  "luxe handdoeken Nederland",
  // ...
]
```

### Gebruik deze keywords in:
- Page titles
- Meta descriptions
- H1/H2 headings
- Content
- Alt tags
- URL's

### Best Practices:
- Gebruik natuurlijke taal
- Niet te veel keywords in één zin
- Focus op de belangrijkste steden
- Gebruik long-tail keywords

## Content Optimalisatie

### Homepage Location Content

De `LocationSection` component bevat:
- Nederlandse steden waar je levert
- Voordelen van lokale service
- Verzending informatie
- Trust signals

### Andere Pagina's

Voor andere pagina's kun je lokale content toevoegen:

**Contact Pagina:**
```tsx
<NAPFooter data={napData} />
```

**Product Pagina's:**
```tsx
<script
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(productSchema({
      name: product.name,
      price: product.price,
      // ...
    }))
  }}
/>
```

**Over Ons Pagina:**
- Vermeld Nederlandse locatie
- Gebruik lokale keywords
- Voeg NAP toe

## Schema Markup Testen

Test je schema markup met deze tools:

1. **Google Rich Results Test**
   - URL: https://search.google.com/test/rich-results
   - Test individuele pagina's

2. **Schema Markup Validator**
   - URL: https://validator.schema.org
   - Valideer schema syntax

3. **Google Search Console**
   - Bekijk hoe Google je schema ziet
   - Check voor errors

## Onderhoud

### Maandelijks:
- [ ] Check NAP consistentie op alle pagina's
- [ ] Update Google Business Profile
- [ ] Reageer op reviews
- [ ] Voeg nieuwe foto's toe

### Bij Wijzigingen:
- [ ] Update `lib/local-seo-config.ts`
- [ ] Update `app/layout.tsx` schema's
- [ ] Update `components/layout/footer.tsx`
- [ ] Update Google Business Profile
- [ ] Test schema markup
- [ ] Check NAP consistentie

## Checklist voor Nieuwe Pagina's

Bij het toevoegen van een nieuwe pagina:

1. [ ] Voeg lokale keywords toe aan title
2. [ ] Voeg lokale keywords toe aan meta description
3. [ ] Gebruik lokale keywords in content
4. [ ] Voeg relevante schema markup toe
5. [ ] Test met Rich Results Test
6. [ ] Check NAP als het relevant is

## Tips voor Betere Local SEO

1. **Content:**
   - Schrijf over lokale onderwerpen
   - Vermeld Nederlandse steden
   - Gebruik lokale taal (Nederlands)

2. **Links:**
   - Krijg links van Nederlandse websites
   - Link naar Nederlandse bronnen
   - Gebruik lokale anchor tekst

3. **Social Media:**
   - Gebruik lokale hashtags
   - Tag lokale locaties
   - Deel lokale content

4. **Reviews:**
   - Vraag om Nederlandse reviews
   - Reageer in het Nederlands
   - Toon reviews op je website

5. **Mobile:**
   - Zorg voor snelle laadtijd
   - Test op mobiel
   - Gebruik click-to-call links

## Veelvoorkomende Fouten

### ❌ Inconsistente NAP
**Fout:** Verschillende schrijfwijzen van adres
**Oplossing:** Gebruik altijd `lib/local-seo-config.ts` als bron

### ❌ Missende Schema Markup
**Fout:** Geen schema markup op belangrijke pagina's
**Oplossing:** Voeg relevante schema toe aan alle pagina's

### ❌ Geen Lokale Content
**Fout:** Algemene content zonder lokale focus
**Oplossing:** Voeg Nederlandse steden en keywords toe

### ❌ Verkeerde Schema Type
**Fout:** Gebruik van verkeerd schema type
**Oplossing:** Gebruik `Store` voor winkel, `LocalBusiness` voor diensten

### ❌ Geen Geo-coördinaten
**Fout:** Ontbrekende latitude/longitude
**Oplossing:** Voeg correcte coördinaten toe in config

## Support en Resources

### Schema.org Documentation:
- LocalBusiness: https://schema.org/LocalBusiness
- Store: https://schema.org/Store
- Organization: https://schema.org/Organization
- Product: https://schema.org/Product

### Google Resources:
- Business Profile Help: https://support.google.com/business
- Search Central: https://developers.google.com/search
- Rich Results: https://developers.google.com/search/docs/appearance/structured-data

### Testing Tools:
- Rich Results Test: https://search.google.com/test/rich-results
- Schema Validator: https://validator.schema.org
- Mobile-Friendly Test: https://search.google.com/test/mobile-friendly
