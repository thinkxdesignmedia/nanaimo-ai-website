# NanaimoAI Website — Project Guide

## Stack
- **Framework:** Astro 5 (static site generation)
- **Styling:** Tailwind CSS + PostCSS
- **Hosting:** Cloudflare Pages (static + Functions)
- **Language:** JavaScript/TypeScript
- **Database:** None (static site)

## Key Commands
```bash
npm install           # Install dependencies
npm run dev          # Local dev server (http://localhost:3000)
npm run build        # Build static site to /dist
npm run preview      # Preview production build locally
npm run deploy       # Deploy to Cloudflare Pages
```

## Project Structure
- `src/pages/` — All routes (Astro auto-routes by filename)
- `src/layouts/Layout.astro` — Base template (all pages extend)
- `src/components/` — Reusable components (Header, Footer, ContactForm)
- `src/styles/globals.css` — Tailwind setup
- `functions/api/` — Cloudflare Pages Functions (serverless)
- `public/robots.txt` — SEO robots file
- `LAUNCH-CHECKLIST.md` — 6-month deployment & growth strategy

## Conventions
- **Pages:** One `.astro` file per route; auto-routes by path
- **Styling:** Utility-first Tailwind; no component-scoped CSS
- **Schema:** Every page has unique title, meta, and structured data
- **Config:** {{BUSINESS_NAME}}, {{PHONE}}, {{EMAIL}} placeholders (search/replace before launch)
- **Content:** Service pages 1,200–1,500 words; resource hub drives organic traffic
- **Voice:** Jargon-free, ROI-focused (written for skeptical business owners)

## Before First Deploy
1. Replace {{PLACEHOLDERS}} with real business info
2. Configure email service (Resend/SendGrid/AWS SES) in `functions/api/contact.js`
3. Follow `LAUNCH-CHECKLIST.md` for GSC, Google Business Profile, analytics setup

## Deployment
```bash
npm run build && wrangler deploy
```
Or push to GitHub and connect to Vercel/Netlify for auto-deploy.

## SEO Notes
- Unique titles/metas per page ✓
- Schema markup (ProfessionalService, Service, Article, FAQPage) ✓
- Internal linking strategy (resources → services) ✓
- Static generation (fast crawling) ✓
- Sitemap auto-generated at `/sitemap.xml`

**Target:** #1 organic for "AI consulting Nanaimo" + related terms within 6 months
