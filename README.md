# NanaimoAI — Lead Generation Website

AI consulting & automation services for Nanaimo and Vancouver Island businesses.

**Goal:** Become the #1 organic result for AI consulting, automation, and AI services searches in Nanaimo and mid-Vancouver Island.

**Tech Stack:**
- Astro (static site generation)
- Tailwind CSS (styling)
- Cloudflare Pages (hosting + Functions)

## Project Structure

```
nanaimo-ai-website/
├── src/
│   ├── pages/                    # All pages (Astro auto-routes)
│   │   ├── index.astro          # Homepage
│   │   ├── services/            # Service pages (automation, chatbots, trades, professional-services)
│   │   ├── locations/           # Local pages (Nanaimo, Parksville/Oceanside)
│   │   ├── resources/           # Resource hub (articles)
│   │   ├── case-studies/        # Case studies (anonymized examples)
│   │   ├── pricing.astro        # Cost guide
│   │   ├── faq.astro            # FAQ
│   │   ├── about.astro          # About
│   │   ├── contact.astro        # Contact
│   │   ├── privacy.astro        # Privacy policy
│   │   └── terms.astro          # Terms of service
│   ├── layouts/
│   │   └── Layout.astro         # Base layout (all pages extend this)
│   ├── components/
│   │   ├── Header.astro         # Navigation header
│   │   ├── Footer.astro         # Footer
│   │   └── ContactForm.astro    # Reusable contact form
│   └── styles/
│       └── globals.css          # Tailwind setup + custom styles
├── functions/                    # Cloudflare Pages Functions
│   └── api/
│       └── contact.js           # Contact form handler (TODO: configure email service)
├── public/
│   └── robots.txt               # SEO robots file
├── astro.config.mjs             # Astro configuration
├── tailwind.config.mjs          # Tailwind configuration
├── postcss.config.cjs           # PostCSS configuration
├── package.json                 # Dependencies
├── LAUNCH-CHECKLIST.md          # Complete launch guide & SEO strategy
└── README.md                    # This file
```

## Setup & Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
cd nanaimo-ai-website
npm install
```

### Development Server
```bash
npm run dev
```
Opens http://localhost:3000 in your browser. Hot-reload enabled.

### Build for Production
```bash
npm run build
```
Generates static site in `dist/` folder.

### Deploy to Cloudflare Pages
```bash
npm run deploy
```
(Requires Cloudflare CLI: `npm install -g wrangler`)

## Configuration

### Before Launch
Update these placeholders across all pages:
- `{{BUSINESS_NAME}}` → Your business name
- `{{PHONE}}` → Your phone number
- `{{EMAIL}}` → Your email address

Search & replace in all files or edit in key pages:
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/pages/index.astro`
- All service pages

### Email Service (Contact Form)
The contact form is currently stubbed. Configure one of:
1. **Resend** (recommended)
   - Get API key from https://resend.com
   - Update `functions/api/contact.js` with Resend endpoint

2. **SendGrid**
   - Get API key from https://sendgrid.com
   - Update `functions/api/contact.js` with SendGrid endpoint

3. **AWS SES**
   - Configure SMTP in Cloudflare Environment
   - Update contact.js to use SMTP

## Content Areas

### Service Pages
- **Workflow Automation** (`/services/automation`) — 1,200+ words, detailed ROI, use cases
- **AI Chatbots** (`/services/chatbots`) — 1,200+ words, customer service focus
- **AI for Trades** (`/services/trades`) — 1,200+ words, dispatch, routing, scheduling
- **Professional Services** (`/services/professional-services`) — 1,200+ words, law, accounting, real estate

### Local Pages
- **Nanaimo** (`/locations/nanaimo`) — City-specific content, local case studies
- **Parksville/Oceanside** (`/locations/parksville`) — Tourism/hospitality focused, seasonal ROI

### Resource Hub (8 Seed Articles)
1. "AI for Small Business in BC: A Plain-English Starting Guide" ✓
2. "10 Tasks a Nanaimo Business Can Automate This Month"
3. "AI Chatbots for Trades: Do They Actually Book Jobs?"
4. "ChatGPT vs Claude vs Gemini for Business Use"
5. "How Much Does AI Implementation Cost?"
6. "AI and PIPA: BC Privacy Compliance"
7. "Will AI Replace Staff?"
8. "5 Signs You're Wasting Money on Manual Work"

### Case Studies
- **Example 1:** HVAC dispatch automation (realistic scenario) ✓
- **Example 2:** Law firm contract review + intake (TODO)

## SEO Features

- ✓ Unique title & meta description per page
- ✓ Structured data (schema): ProfessionalService, Service, FAQPage, Article, BreadcrumbList
- ✓ Internal linking (resources → service pages)
- ✓ Sitemap auto-generation (`/sitemap.xml`)
- ✓ Clean heading hierarchy (one H1 per page)
- ✓ Alt text on images
- ✓ Fast load times (static site + Cloudflare CDN)
- ✓ Mobile-responsive design

## Performance Targets

- **Lighthouse:** 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals:** All green
- **Page Load Time:** <2 seconds
- **Images:** WebP with JPG fallback, lazy loading

## Launch Strategy

See **LAUNCH-CHECKLIST.md** for:
- Pre-launch configuration (SEO, analytics, schema)
- Launch day steps (deployment, GSC, Google Business)
- Post-launch monitoring (indexation, rankings, traffic)
- Content strategy (2 articles/month for authority)
- Backlink building (local news, chamber, partnerships)
- 6-month success metrics

**TL;DR:** Launch → Submit to Google → Build backlinks → Publish content → Measure → Optimize

## Key Pages & Conversions

| Page | Goal | Primary CTA |
|------|------|------------|
| Homepage | Establish credibility, drive to audit | "Book Free Audit" |
| Service pages | Educate + conversion | "Start Free Audit" |
| Pricing | Transparency + comparison | "Get Custom Quote" |
| Resource hub | Rank for keywords, build authority | Service page links |
| Case studies | Proof points + credibility | "Schedule Audit" |
| Contact | Conversion | "Request Audit" |

## Maintenance

### Weekly
- Monitor Google Search Console for errors
- Check traffic in Analytics

### Monthly
- Publish new resource article
- Check rankings for target keywords
- Monitor backlinks

### Quarterly
- Full SEO audit
- Competitive analysis
- Content performance review

## Customization

### Branding
- Colors: Edit `tailwind.config.mjs` (primary, accent)
- Fonts: Update in `tailwind.config.mjs` (currently system fonts)
- Logo: Add to `src/components/Header.astro`

### Pages to Update
- Delete example case study pages if not using
- Stub articles in resource hub can be fleshed out
- Service pages can be adjusted for your specific offerings

### Mobile Menu
Header currently has a mobile menu button stub. To make it functional:
1. Add JavaScript for toggle state
2. Or use Astro's ViewTransitions for better UX

## Deployment

### Cloudflare Pages (Recommended)
```bash
npm run build
wrangler deploy
```

### Vercel
1. Push to GitHub
2. Connect Vercel to repo
3. Deploy (auto on push to main)

### Netlify
1. Push to GitHub
2. Connect Netlify to repo
3. Deploy (auto on push to main)

## Troubleshooting

**Build fails:**
```bash
npm install  # Reinstall dependencies
npm run build  # Try building again
```

**404 on pages:**
Check that file is in `src/pages/` and has correct filename (Astro auto-routes by filename).

**Contact form not sending:**
Configure email service in `functions/api/contact.js` and test with curl or Postman.

**CSS not loading:**
Ensure Tailwind CLI is running or rebuild project.

## Next Steps

1. **Configure Site**
   - [ ] Replace {{PLACEHOLDERS}} with real info
   - [ ] Set up email service for contact form
   - [ ] Add real business photos (header, about page)

2. **Flesh Out Content**
   - [ ] Complete stub articles in resource hub
   - [ ] Add second case study
   - [ ] Refine service page copy based on your specific offerings

3. **Launch**
   - [ ] Follow LAUNCH-CHECKLIST.md
   - [ ] Deploy to Cloudflare Pages
   - [ ] Submit sitemap to Google Search Console
   - [ ] Create Google Business Profile

4. **Post-Launch**
   - [ ] Monitor analytics & rankings
   - [ ] Publish 2 articles/month
   - [ ] Build backlinks (local news, partnerships)
   - [ ] Iterate based on performance data

## Questions?

For Astro docs: https://docs.astro.build
For Tailwind docs: https://tailwindcss.com/docs
For Cloudflare Pages: https://pages.cloudflare.com

---

**Built with:** Astro + Tailwind + Cloudflare Pages  
**Status:** Ready for deployment  
**Last Updated:** 2026
