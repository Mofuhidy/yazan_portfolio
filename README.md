# Yazan Portfolio

A bilingual (Arabic/English) graphic design portfolio with Sanity CMS.

## Quick Start

### 1. Set up Sanity (one time only)

```bash
cd studio
npm install
npx sanity login            # Log in with Google/GitHub
npx sanity init --env       # Link to project nqj9l81m
npm run dev                 # Open http://localhost:3333
```

First time? When `sanity init` asks, choose **Create new project** or **Select existing** if you already have project `nqj9l81m`.

### 2. Add your works in Sanity Studio

Once the studio is running at `http://localhost:3333`:

1. Click **Project** → **Create**
2. Fill in:
   - **Title** — project name
   - **Category** — pick from the dropdown (Brand Identity, Logo Design, etc.)
   - **Main Image** — upload your project image
   - Click **Generate** on the slug field
3. Click **Publish** — it appears on the site instantly

### 3. Run the frontend

```bash
cd web
npm install
npm run dev                 # Open http://localhost:3000
```

### 4. Connect frontend to Sanity

Edit `web/.env`:

```
VITE_SANITY_PROJECT_ID=nqj9l81m
VITE_SANITY_DATASET=production
```

Then add `http://localhost:3000` as a CORS origin:
Go to [sanity.io/manage](https://www.sanity.io/manage) → your project → API → CORS origins → Add `http://localhost:3000`

## Adding Content in Sanity

| What | Where in Studio | Notes |
|------|----------------|-------|
| Portfolio projects | Project | Title + image + category. Arabic title is optional |
| Your bio & photo | About | Stats (years, projects, clients) show on the site |
| Your services | Service | Icon + title + description |
| Contact info | Contact Info | Email, phone, social links |
| Site settings | Site Settings | Title, tagline, CTA text |

## Project Structure

```
web/               → React + Vite frontend
  src/
    sections/      → Hero, About, Portfolio, Services, Contact
    components/    → Navbar, Footer
    lib/           → sanityClient, i18n, hooks
  public/locales/  → English & Arabic translations
studio/            → Sanity CMS (content management)
  schemas/         → Project, About, Service, ContactInfo, SiteSettings
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo on [vercel.com](https://vercel.com)
3. Add environment variables:
   - `VITE_SANITY_PROJECT_ID=nqj9l81m`
   - `VITE_SANITY_DATASET=production`
4. Deploy

## Tech Stack

- **Frontend**: React + Vite + Framer Motion + i18next
- **CMS**: Sanity Studio
- **Styling**: Custom CSS with glass morphism design
- **Deployment**: Vercel