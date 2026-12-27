# Aadi Jain — Developer Portfolio

Personal portfolio built with **Astro 7**, **TypeScript**, and **plain CSS** using the **Ember Glass** design.

## Tech stack

- **Framework:** Astro 7 (static output)
- **Language:** TypeScript (`strict`)
- **Styling:** Plain CSS with Ember Glass design tokens (`src/styles/tokens.css`)
- **Typography:** Self-hosted Sora and Manrope
- **Hero:** Lazy-loaded Three.js glass-stack scene with reduced-motion and WebGL fallbacks
- **Sitemap:** `@astrojs/sitemap`

## Project structure

```text
src/
├── assets/               # Static optimised images (e.g. aadi-photo.webp)
├── components/           # Header, Hero, project cards, Services, About, Contact, Footer
├── content/projects/     # One folder per project (index.md + screenshots)
├── content.config.ts     # Project content collection schema
├── data/                 # Typed site data (profile, skills, education, services, contact)
├── layouts/              # BaseLayout with meta tags, View Transitions, and theme script
├── pages/                # Home page (/), 404 (/404), and station case studies (/work/[slug]/)
├── scripts/              # Current-section IntersectionObserver and scroll listener
└── styles/               # tokens.css and base.css
public/
├── favicon.svg           # Theme-aware Line map favicon
├── og-preview.png        # 1200x630 Open Graph preview image
├── resume.pdf            # Public resume PDF
└── robots.txt            # Crawler rules and sitemap reference
```

## Commands

Requires **Node.js 22+** (see `.nvmrc`).

```bash
npm install       # Install dependencies
npm run dev       # Start local dev server
npm run check     # Run Astro and TypeScript diagnostics
npm run build     # Run astro check and build static output to dist/
npm run preview   # Preview the production build locally
npm run lint      # Run oxlint
```

## Updating content

See [CONTENT.md](./CONTENT.md) for instructions on adding, editing, reordering, or hiding projects and updating profile, skills, education, services, and contact details.

## Deployment (Netlify)

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node version:** `22` (`.nvmrc`)
