# NanaimoAI Website — Project Guide

## What This Is
A lead-generation website for rank-and-rent AI consulting services. Target market: Nanaimo and Vancouver Island business owners seeking AI automation. **Critical:** This site is designed to swap renters—the {{PLACEHOLDERS}} are intentional, not bugs. See "Configuration Swaps" below.

## Business Model
**Rank-and-rent:** You build, rank for local AI keywords, then rent the leads/site to local consultants/agencies. Renters swap out business contact info and keep the site operating.

## Stack
- **Framework:** Astro 5 (static site generation)
- **Styling:** Tailwind CSS + PostCSS
- **Hosting:** Cloudflare Pages (static + serverless Functions)
- **Contact form backend:** Cloudflare Pages Function + Resend email + Turnstile CAPTCHA + KV backup
- **Security headers:** Cloudflare _headers file (HSTS, CSP, X-Frame-Options, etc.)
- **No database:** Static site; form submissions sent via email + logged to KV

## Key Commands
```bash
npm install              # Install deps
npm run dev             # Dev server (http://localhost:3000)
npm run build           # Build static to /dist
npm run preview         # Preview built site locally
npm run deploy          # Build + deploy to Cloudflare Pages
```

## Project Structure
- `src/pages/` — All routes (Astro file-based routing)
  - Homepage, 4 service pages, 2 location pages, resource hub, pricing, FAQ, About, Contact, Privacy, Terms, case studies
- `src/layouts/Layout.astro` — Master template (SEO, GA4, favicon, OG tags)
- `src/components/Header.astro`, `Footer.astro`, `ContactForm.astro` — Reusable UI
- `src/styles/globals.css` — Tailwind + custom utilities
- `src/config.ts` — Site config (business name, email, phone, GA ID, etc.)
- `functions/api/contact.js` — Form submission handler (Resend + Turnstile + KV)
- `public/_headers` — Cloudflare security headers
- `public/favicon.svg`, `site.webmanifest` — Icons + PWA manifest
- `public/og-image.svg` — Social share default image

## Configuration Swaps (For Renters)
These placeholders exist across all `.astro` files and are NOT bugs:
- `[YOUR_BUSINESS_NAME]` — Site operator's business name
- `[YOUR_PHONE]` — Site operator's phone (displayed in footer, contact pages)
- `[YOUR_EMAIL]` — Site operator's email (contact forms route here)

**To deploy this for a specific renter:** Search/replace these three values across `src/` before building. They appear in 10+ pages.

**Why not environment variables?** Astro is a static site builder—env vars at build time are the cleanest approach. Renters update values, rebuild, redeploy. Simple.

## Content Strategy
1. **Homepage** — Hero, social proof, services overview, how-it-works, FAQ preview, CTA
2. **Service pages** (4x) — Automation, Chatbots, Trades, Professional Services. Each 1,200–1,500 words, ROI-focused
3. **Local pages** (2x) — Nanaimo-specific + Parksville/Oceanside. Distinct content, location targeting
4. **Resource hub** (8 seed articles) — "AI for Small Business in BC", "10 Tasks to Automate", "AI vs Humans", etc. These RANK. Link back to service pages via internal links
5. **Pricing guide** — Transparent costs, payment options, real examples
6. **Case study** (1 detailed) — HVAC dispatch automation. Anonymized but realistic
7. **Supporting:** FAQ, About, Contact, Privacy, Terms

## Conventions & Hard Invariants
- **One H1 per page** — Always unique to that page's primary keyword
- **Title/meta unique** — No duplicate titles across pages
- **Canonical tags** — All pages have canonical (auto-via Layout)
- **Schema markup** — ProfessionalService (homepage), Service (service pages), Article (resources), FAQPage (FAQ)
- **Internal linking** — Resource hub articles link to service pages with varied anchor text. Builds topical authority
- **No Lorem Ipsum** — Every page has real, thoughtful content
- **No hardcoded URLs** — Everything derives from `site` config in astro.config.mjs
- **Lighthouse ≥95** — All categories. No compromises
- **Footer credit:** "Website by Think X Design Media" with link to thinkxdesign.ai (Joel, Dec 2026: keep the two sites separate but linked; leads go to Think X). Non-negotiable
- **AI answer engines:** keep public/llms.txt and the AI crawler allows in public/robots.txt current when pages are added

## SEO Rules to Preserve
- **One primary keyword per page.** Homepage: "AI consulting Nanaimo". Service pages: "AI automation", "AI chatbots", etc.
- **Title format:** 50–60 chars, primary keyword first, brand name last. E.g., "AI Workflow Automation for Nanaimo Businesses | NanaimoAI"
- **Meta description:** 120–160 chars, action-oriented. E.g., "Stop manual data entry. Automate workflows. Save 10-15 hours/week. Free audit included."
- **H1 matches title or is very close.** Readers and crawlers expect alignment
- **Never mass-generate location pages.** The 2 location pages (Nanaimo, Parksville) are hand-written with distinct content. More would dilute SEO authority
- **Internal links use varied anchor text.** Not all "learn more"—use "workflow automation", "AI chatbots for trading", etc.
- **Sitemap auto-generates** at `/sitemap-index.xml`. Verify it includes all pages post-build

## Copy Voice
- Jargon-free, skeptical-business-owner friendly
- ROI-focused. "Stop wasting 12 hours/week" beats "AI is transformative"
- Honest about limitations. AI won't replace your team, will multiply their output
- No sci-fi clichés (no glowing brains, gradient robots, empty jargon)
- Present tense, active voice. "We automate your data entry" not "Data entry automation can be implemented"

## Form Submissions
- **Frontend:** `src/components/ContactForm.astro` with honeypot + Turnstile CAPTCHA
- **Backend:** `functions/api/contact.js` — Resend email + KV backup
- **Flow:** User submits → Turnstile verifies → Function sends email + logs to KV → Success/error UI updates
- **Env vars required:** `RESEND_API_KEY`, `NOTIFY_EMAIL`, `TURNSTILE_SECRET_KEY`, `TURNSTILE_SITE_KEY`
- **Backup:** If email fails, submission still logged to KV for manual follow-up. No leads are lost

## Deployment Checklist (See OWNER-ACTIONS.md for Details)
- [ ] Update config placeholders (`[YOUR_BUSINESS_NAME]`, etc.)
- [ ] Set env vars in Cloudflare Pages (Resend API key, Turnstile keys, notify email)
- [ ] Connect GitHub repo to Cloudflare Pages with custom domain
- [ ] Verify SSL cert auto-issued
- [ ] Test contact form end-to-end
- [ ] Submit to Google Search Console
- [ ] Create Google Business Profile
- [ ] Add SPF/DKIM/DMARC records for email deliverability

## Monitoring Post-Launch
- **Search Console:** Check indexation daily first week, then weekly. Watch for errors
- **Lighthouse scores:** Target ≥95 all categories. Set CI check if available
- **Form submissions:** Confirm emails arriving + check KV logs for missed leads
- **Uptime:** Monitor homepage + /api/contact endpoint with Cloudflare Health Checks or UptimeRobot
- **Ranking:** Track primary keywords weekly. Expect page 2–3 by week 4, page 1 by month 3–4

## Principles (Don't Violate)
1. **Never remove canonical logic.** Every page must declare a canonical URL
2. **Never hardcode full URLs.** Use `site` config + relative paths
3. **Never ship Lorem Ipsum or TODOs in built output.** Test: `grep -r "lorem\|TODO" dist/`
4. **Think X footer credit is non-negotiable.** Do not remove
5. **Maintain minimum Lighthouse ≥95.** This is the credibility demo
6. **Keep copy honest and specific.** Generic corporate language kills conversion
