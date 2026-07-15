# Owner Actions — Deployment & Setup Checklist

This document contains **exact steps** you must take to deploy this site live. Complete all items in order.

## Phase 1: Pre-Deployment (Your Actions)

### 1.1 Update Configuration Placeholders
Before deploying, search/replace these across all `.astro` files:
```
[YOUR_BUSINESS_NAME]  → Your business/agency name (e.g., "Think X Design Media")
[YOUR_PHONE]          → Your phone (e.g., "(604) 555-0100")
[YOUR_EMAIL]          → Your email (e.g., "leads@thinkxdesign.com")
```

**How to do it:**
1. Open the project in VS Code
2. Use Find & Replace (Ctrl+H)
3. Replace each placeholder across all files

### 1.2 Create Cloudflare Account (If Needed)
- Go to https://www.cloudflare.com
- Sign up or log in
- Verify your email

### 1.3 Create Resend Account
- Go to https://resend.com
- Sign up
- Verify your email
- Create an API key (you'll need this in step 2.1)

### 1.4 Set Up Cloudflare Turnstile
- In Cloudflare dashboard → Turnstile
- Create a new site
- Copy the **Site Key** (public)
- Copy the **Secret Key** (private, for backend)
- You'll need these in step 2.2

---

## Phase 2: Deployment (Exact Commands & Values)

### 2.1 Deploy to Cloudflare Pages

**Prerequisites:**
- GitHub account with this repo pushed (done: https://github.com/thinkxdesignmedia/nanaimo-ai-website)
- Cloudflare account

**Steps:**
1. Log into Cloudflare dashboard
2. Go to **Workers & Pages** → **Pages**
3. Click **Connect to Git**
4. Select **GitHub** and authorize
5. Select your repo: `nanaimo-ai-website`
6. Click **Next**
7. **Build settings:**
   - Framework: `Astro`
   - Build command: `npm run build`
   - Build output directory: `dist`
8. Click **Next**
9. **Add environment variables:**
   - `RESEND_API_KEY` = [Your Resend API key from 1.3]
   - `NOTIFY_EMAIL` = [Your email, e.g., "leads@thinkxdesign.com"]
   - `NOTIFY_BCC_EMAIL` = [Optional: second email for backup, e.g., "archive@yourdomain.com"]
   - `TURNSTILE_SITE_KEY` = [From 1.4]
   - `TURNSTILE_SECRET_KEY` = [From 1.4]
10. Click **Save and Deploy**

**Result:** Site is now live at `https://nanaimo-ai-website.pages.dev`

### 2.2 Add Custom Domain

1. In Cloudflare Pages dashboard, select the `nanaimo-ai-website` project
2. Go to **Settings** → **Domains**
3. Click **Add custom domain**
4. Enter `nanaimoai.com` (or your domain)
5. Click **Add domain**
6. Cloudflare will provide nameserver values. Follow the on-screen guide to update your domain registrar
7. Wait for DNS propagation (usually 5–30 minutes)
8. Cloudflare will automatically issue an SSL certificate
9. Verify: https://nanaimoai.com loads with a green lock

**DNS Setup (Copy/Paste into Your Domain Registrar):**
- Type: `NS`
- Name: `@`
- Value: `[Cloudflare will provide]`

Repeat for each NS record Cloudflare gives you.

### 2.3 Verify Email Deliverability (Resend)

1. Go to https://resend.com → Domains
2. Click **Add Domain**
3. Enter your domain (e.g., `thinkxdesign.com`)
4. Resend will provide SPF, DKIM, and DMARC records
5. Add these to your domain registrar (same place as DNS):

**SPF Record:**
- Type: `TXT`
- Name: `@`
- Value: `v=spf1 include:resend.com ~all`

**DKIM Record (Resend will give you exact value):**
- Type: `TXT`
- Name: `default._domainkey`
- Value: [Resend provides]

**DMARC Record (Start permissive):**
- Type: `TXT`
- Name: `_dmarc`
- Value: `v=DMARC1; p=none; rua=mailto:noreply@yourdomain.com`
  (Start with `p=none` to monitor. Tighten to `p=quarantine` after a week)

6. Resend will verify after ~1 hour
7. Test: Go to your site, fill out contact form, verify email arrives

### 2.4 Set Up Google Search Console

1. Go to https://search.google.com/search-console
2. Click **Start Now**
3. Select **URL prefix** property type
4. Enter: `https://nanaimoai.com`
5. Click **Continue**
6. Choose verification method: **DNS TXT record**
7. Copy the TXT value Goole provides
8. Add to your domain registrar:
   - Type: `TXT`
   - Name: `@`
   - Value: [Google provides]
9. Verify in GSC (click **Verify** button)
10. Go to **Sitemaps** → **New sitemap** → Enter: `sitemap.xml`
11. Submit your sitemap
12. Go to **Pages** → Check indexation status (should show within 48 hours)
13. Request indexing for key pages:
    - Homepage
    - /services/
    - /resources/
    - /pricing/

### 2.5 Create Google Business Profile

1. Go to https://www.google.com/business
2. Click **Manage now**
3. Enter business name: `[YOUR_BUSINESS_NAME]`
4. Service area: Nanaimo, Parksville, Qualicum Beach, Vancouver Island
5. Add phone: `[YOUR_PHONE]`
6. Add website: `https://nanaimoai.com`
7. Upload 5-10 business photos
8. Write business description (copy from homepage)
9. Verify phone number via SMS
10. Wait for Google to approve (24–72 hours)

### 2.6 Enable Cloudflare Security Features

1. In Cloudflare dashboard → Security
2. Go to **WAF (Web Application Firewall)**
3. Enable **OWASP Managed Rules** (Medium sensitivity)
4. Go to **Bot Management** → Enable **Bot Fight Mode** (free tier)
5. Go to **SSL/TLS** → Set to **Full (strict)**

---

## Phase 3: Post-Deployment Testing (Your Checklist)

### 3.1 Form Submission Test
1. Go to https://nanaimoai.com/contact
2. Fill out form with test data
3. Submit
4. **Verify:**
   - ✓ Success message appears on page
   - ✓ Email arrives in `[NOTIFY_EMAIL]` within 1 minute
   - ✓ Submission logged in KV (Cloudflare dashboard → Workers → KV → `SUBMISSIONS_KV`)

### 3.2 Email Quality Test
1. After form submission, go to https://www.mail-tester.com
2. Copy the test email address from Mail Tester
3. Submit the contact form with that email address
4. In Mail Tester, check your email score (target: 9+/10)
5. If score is low, check SPF/DKIM/DMARC records (Step 2.3)

### 3.3 Mobile Friendly Test
1. Go to https://search.google.com/test/mobile-friendly
2. Enter: `https://nanaimoai.com`
3. Should show **"Page is mobile friendly"**

### 3.4 Rich Results Test
1. Go to https://search.google.com/test/rich-results
2. Enter: `https://nanaimoai.com`
3. Should show structured data found (Schema.org markup)
4. Repeat for: `/services/automation`, `/faq`, `/pricing`

### 3.5 SSL/TLS Certificate Verification
1. Open https://nanaimoai.com in browser
2. Click the lock icon (address bar)
3. Verify:
   - ✓ SSL cert is issued by Cloudflare
   - ✓ No security warnings
   - ✓ Both apex (`nanaimoai.com`) and www (`www.nanaimoai.com`) work

### 3.6 Social Share Test
1. Share https://nanaimoai.com on:
   - iMessage (iPhone)
   - Slack
   - Facebook
2. Verify:
   - ✓ Preview shows og-image (branded graphic)
   - ✓ Title and description correct
   - ✓ No broken image link

### 3.7 Lighthouse Performance Audit
1. Open https://nanaimoai.com in Chrome
2. Press **F12** (Developer Tools) → **Lighthouse**
3. Run audit
4. **Target scores:**
   - Performance: ≥95
   - Accessibility: ≥95
   - Best Practices: ≥95
   - SEO: ≥95
5. If any score is <95, report to developer

---

## Phase 4: Ongoing Monitoring (Monthly)

### 4.1 Search Console Check
- Visit https://search.google.com/search-console
- Check for errors/warnings
- Verify indexation growth (target: all pages indexed within 1 month)
- Monitor top queries and impressions

### 4.2 Lighthouse Regression Test
- Run Lighthouse audit on homepage quarterly
- Ensure all scores remain ≥95

### 4.3 Form Delivery Monitoring
- Check Cloudflare KV logs weekly for any submission failures
- Test form submission monthly with a real email

### 4.4 Ranking Monitoring
- Use a rank tracking tool (e.g., SEMrush, Ahrefs, SE Ranking)
- Track these keywords:
  - "AI consulting Nanaimo"
  - "AI services Nanaimo"
  - "AI automation Nanaimo"
  - "AI automation Vancouver Island"
- Target: Page 1–3 by month 3

### 4.5 Uptime Monitoring
- Set up free uptime monitoring:
  - **Cloudflare Health Checks** (free) or
  - **UptimeRobot** (free tier)
- Monitor:
  - Homepage (https://nanaimoai.com)
  - Contact form endpoint (https://nanaimoai.com/api/contact)
- Alert threshold: 2 minutes downtime

---

## Backup & Recovery

### For a Static Site: GitHub + Cloudflare Pages ARE Your Backup
- **Source code backup:** GitHub repo (full history)
- **Deploy history:** Cloudflare Pages dashboard shows all deployments
- **Restore test:** To revert to an earlier deploy:
  1. Go to Cloudflare Pages → Deployments
  2. Click the desired deployment
  3. Click **Restore**
  4. Site rolls back within 60 seconds
  5. No data loss (site is static; form submissions in KV are independent)

### Form Submission Backup (KV Store)
- Primary backup: Email to `[NOTIFY_EMAIL]`
- Secondary backup: Cloudflare KV store (`SUBMISSIONS_KV`)
- To retrieve: Cloudflare dashboard → Workers → KV → View `SUBMISSIONS_KV`
- No leads are lost if email delivery fails temporarily

---

## Estimated Timeline
- **Domains/DNS:** 5–30 minutes
- **SSL cert:** Auto-issued by Cloudflare (immediate)
- **Email verification:** 1 hour
- **Google indexation:** 24–48 hours
- **Google Business Profile approval:** 24–72 hours
- **First page 1 ranking:** 3–4 months (depends on backlink building)

---

## Support & Troubleshooting

### Form submissions not arriving?
1. Check `[NOTIFY_EMAIL]` spelling in Cloudflare env vars
2. Check SPF/DKIM/DMARC records in domain registrar
3. Test at mail-tester.com
4. Check Resend dashboard for delivery logs

### Site not showing custom domain?
1. Verify DNS records were added to your domain registrar (not just Cloudflare)
2. Wait 30 minutes for DNS propagation
3. Clear browser cache (Ctrl+Shift+Del) and retry

### Pages not indexing in Google?
1. Verify robots.txt is correct (should allow all)
2. Check Search Console for crawl errors
3. Request indexation manually for key pages
4. Build takes ~1 min on Cloudflare; wait 5 minutes after pushing code

### Lighthouse scores dropping below 95?
1. Run audit on your own machine locally: `npm run build && npx lighthouse https://nanaimoai.com --view`
2. Check if newly added assets are optimized
3. Ensure no third-party scripts were added that block rendering

---

## DNS Records Summary (Copy-Paste Ready)

Replace `yourdomain.com` with your actual domain.

### For Domain Registrar (NameServers)
```
Name: @
Type: NS
Value: [Cloudflare will provide 4 NS records]
```

### For Email Deliverability
```
Name: @
Type: TXT
Value: v=spf1 include:resend.com ~all

Name: default._domainkey
Type: TXT
Value: [DKIM value from Resend]

Name: _dmarc
Type: TXT
Value: v=DMARC1; p=none; rua=mailto:noreply@yourdomain.com
```

### For Google Search Console Verification
```
Name: @
Type: TXT
Value: [Google provides at verification time]
```

---

**Last Updated:** July 2026
**Contact Form Email:** [NOTIFY_EMAIL] (configured in Cloudflare)
**GitHub Repo:** https://github.com/thinkxdesignmedia/nanaimo-ai-website
**Live Site:** https://nanaimoai.com
