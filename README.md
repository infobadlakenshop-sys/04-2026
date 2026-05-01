# Badlaken Shop

Een moderne e-commerce webshop voor luxe badlakens uit Portugal, gebouwd met Next.js, Supabase en Stripe.

## Features

- Modern en responsive design
- Productcatalogus met filtering en sortering
- Winkelwagen functionaliteit
- Guest en authenticated checkout met Stripe
- Admin dashboard voor order en product management
- Wishlist functionaliteit voor ingelogde gebruikers
- Database met Supabase
- Row Level Security (RLS) voor data beveiliging

## Installatie

### 1. Dependencies installeren

```bash
npm install
```

### 2. Environment variabelen instellen

Kopieer `.env.example` naar `.env` en vul de juiste waarden in:

```bash
cp .env.example .env
```

Vul de volgende waarden in:
- `NEXT_PUBLIC_SUPABASE_URL`: Je Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Je Supabase anon key
- `NEXT_PUBLIC_SITE_URL`: Je website URL
- `STRIPE_WEBHOOK_SECRET`: Je Stripe webhook secret

### 3. Database setup

De database migrations zitten in `supabase/migrations/`. Deze worden automatisch toegepast als je Supabase CLI gebruikt, of je kunt ze handmatig uitvoeren via de Supabase dashboard.

### 4. Stripe Edge Functions deployen

De Stripe checkout en webhook handlers zitten in `supabase/functions/`. Deploy deze via de Supabase CLI of dashboard.

### 5. Development server starten

```bash
npm run dev
```

De applicatie draait nu op [http://localhost:3000](http://localhost:3000).

## Project Structuur

```
├── app/                    # Next.js app directory
│   ├── account/           # Klant account paginas
│   ├── admin/             # Admin dashboard
│   ├── cart/              # Winkelwagen
│   ├── checkout/          # Checkout flow
│   ├── product/           # Product detail paginas
│   └── shop/              # Shop overzicht
├── components/            # React componenten
│   ├── auth/             # Authenticatie componenten
│   ├── cart/             # Winkelwagen componenten
│   ├── checkout/         # Checkout componenten
│   ├── home/             # Homepage secties
│   ├── layout/           # Header en footer
│   ├── products/         # Product componenten
│   └── ui/               # UI componenten (shadcn/ui)
├── lib/                   # Utility functies en contexten
├── public/               # Statische bestanden en afbeeldingen
└── supabase/             # Supabase migrations en functions
```

## Tech Stack

- **Frontend**: Next.js 13 (App Router), React, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Payments**: Stripe
- **Deployment**: Vercel / Netlify ready

## Admin Toegang

Om admin toegang te krijgen, moet je een user aanmaken en deze de admin rol geven in de `user_roles` tabel via de Supabase dashboard.

## Licentie

Alle rechten voorbehouden.
