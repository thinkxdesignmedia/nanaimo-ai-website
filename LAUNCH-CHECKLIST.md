# NanaimoAI Launch Checklist

Complete guide for launching nanaimoai.com and achieving #1 organic ranking for AI consulting terms in Nanaimo and Vancouver Island.

## Phase 1: Pre-Launch Configuration (Before Go-Live)

### Domain & Hosting
- [ ] Domain registered: nanaimoai.com (or your domain)
- [ ] DNS configured to point to Cloudflare
- [ ] Cloudflare Pages project created and connected
- [ ] SSL/TLS enabled (automatic with Cloudflare)
- [ ] Custom domain configured on Cloudflare Pages

### Site Configuration
- [ ] Update `{{BUSINESS_NAME}}`, `{{PHONE}}`, `{{EMAIL}}` placeholders across all pages
- [ ] Verify all internal links work (no 404s)
- [ ] Test contact form submission (configure email service: Resend, SendGrid, etc.)
- [ ] Set canonical URLs correctly
- [ ] Verify sitemap generation: https://nanaimoai.com/sitemap.xml (Astro auto-generates)
- [ ] Test robots.txt: https://nanaimoai.com/robots.txt

### SEO Fundamentals
- [ ] All pages have unique titles (max 60 chars)
- [ ] All pages have unique meta descriptions (120-160 chars)
- [ ] H1 is present and singular on every page
- [ ] Header hierarchy is clean (no H3 without H2, etc.)
- [ ] Image alt text is descriptive (not "image" or blank)
- [ ] No duplicate content issues
- [ ] Run through Lighthouse (target: 95+ on all metrics)

### Schema Markup
- [ ] ProfessionalService schema on homepage ✓
- [ ] Service schema on each service page ✓
- [ ] FAQPage schema on /faq ✓
- [ ] Article schema on all resource articles ✓
- [ ] BreadcrumbList on navigation ✓
- [ ] LocalBusiness schema on location pages ✓
- [ ] Validate all schema at https://schema.org/validator

### Performance
- [ ] Images are WebP format with JPG fallback
- [ ] All images have lazy loading attribute
- [ ] CSS is minified (Tailwind handles this)
- [ ] JavaScript is minimal (no unnecessary dependencies)
- [ ] Lighthouse Performance score 95+
- [ ] Core Web Vitals are good (use PageSpeed Insights)

### Content Audit
- [ ] All 8 resource articles are published (stubs OK, content can be filled in)
- [ ] All service pages link internally (automation → chatbots, etc.)
- [ ] Resource hub articles link to service pages with anchor text variations
- [ ] No broken internal links
- [ ] All CTAs work and are properly tracked

## Phase 2: Launch Day

### Go-Live
- [ ] Deploy to production: `npm run build && wrangler deploy`
- [ ] Verify site loads without errors
- [ ] Test all forms (contact form, lead magnet signup if added)
- [ ] Spot-check pages on mobile (use Lighthouse or real device)
- [ ] Verify analytics are loading (set up below first)

### Analytics & Conversion Tracking
- [ ] Set up Google Analytics 4 (GA4)
  - Add GA4 tag to head of Layout.astro or use Astro integration
  - Set up conversion goal: form submission
  - Create audience: "Contact form submitters"
- [ ] Set up Google Search Console
  - Verify domain ownership
  - Submit sitemap
  - Monitor indexation (should start within 24–48 hours)
- [ ] Set up Cloudflare Analytics Engine (free, already available)
- [ ] Test goal tracking by submitting a test form

### Search Console Submission
- [ ] Verify site ownership in Google Search Console
- [ ] Submit sitemap: https://nanaimoai.com/sitemap.xml
- [ ] Check crawl stats (should be low initially)
- [ ] Fix any crawl errors
- [ ] Request indexation of key pages (homepage, service pages, resources)

### Google Business Profile
- [ ] Create or claim Google Business Profile for {{BUSINESS_NAME}}
- [ ] Add accurate business info: phone, email, hours
- [ ] Add service areas: Nanaimo, Parksville, Oceanside, Vancouver Island
- [ ] Add business description (copy from homepage)
- [ ] Add 5-10 photos of your team/office
- [ ] Verify phone number via SMS
- [ ] Request review from satisfied clients (set reminder)

### Bing Webmaster Tools
- [ ] Verify domain in Bing Webmaster Tools
- [ ] Submit sitemap
- [ ] Submit homepage URL for crawling

## Phase 3: Post-Launch (Week 1–2)

### Indexation Monitoring
- [ ] Check Google Search Console daily for indexation status
- [ ] Monitor "Coverage" report (should grow from 0 to full count within 48–72 hrs)
- [ ] Verify all major pages are indexed: homepage, service pages, /faq, /about, /contact, /locations/nanaimo, /pricing
- [ ] Fix any "excluded" pages (usually duplicate content or noindex issues)
- [ ] Monitor "Core Web Vitals" tab for any issues

### Ranking Monitoring Setup
- [ ] Set up rank tracking tool (options):
  - Google Search Console (free, shows impressions/clicks)
  - SEMrush (paid, comprehensive)
  - Ahrefs (paid, comprehensive)
  - SE Ranking (affordable alternative)
- [ ] Track these keywords:
  - **Primary:** "AI consulting Nanaimo", "AI services Nanaimo", "AI automation Nanaimo"
  - **Secondary:** "AI services Vancouver Island", "AI consulting BC", "business automation Nanaimo"
  - **Long-tail:** "AI chatbot for small business", "AI for trades businesses", "how much does AI cost"
- [ ] Create baseline spreadsheet of initial rankings (probably not ranked yet)
- [ ] Set up weekly rank tracking reports

### Traffic Monitoring
- [ ] Check GA4 dashboard daily
- [ ] Monitor sessions, users, bounce rate
- [ ] Identify which pages are getting traffic (probably none yet)
- [ ] Set up real-time view to watch for traffic as it comes in

### Local SEO Verification
- [ ] Verify you appear in Google Maps for "AI consulting Nanaimo"
- [ ] Check that your Google Business Profile shows phone, address, hours correctly
- [ ] Test that all location pages (Nanaimo, Parksville) have correct address/service area schema

## Phase 4: Backlink & Authority Building (Weeks 2–12)

### Initial Backlink Strategy
Your resource hub and case studies are your top assets. Link-building in local markets is about:
1. News coverage (comment on local AI news)
2. Chamber of commerce / business associations
3. Local partnerships (recommend each other)
4. Industry directories (only high-quality ones)

### News & PR Angles
- [ ] Write short press release: "Nanaimo AI Consulting Firm Launches to Help Local Businesses Automate Operations"
- [ ] Send to:
  - Nanaimo News Now
  - Vancouver Island Free Daily
  - Nanaimo Chamber of Commerce
  - Local business journals
- [ ] Try to get 1–2 mentions in first month (each mention = backlink)

### Chamber & Business Association
- [ ] Join Nanaimo Chamber of Commerce (if applicable)
- [ ] Join regional business associations
- [ ] Add link to your website in business directory profiles
- [ ] Write case study or white paper to share with members

### Local Partnerships
- [ ] Identify 5–10 complementary local businesses (web design, bookkeeping, marketing agencies)
- [ ] Propose mutual linking or co-marketing (no money needed, just reciprocal value)
- [ ] Example: "We'll refer clients to you, can you link to us from your resources page?"

### Broken Link Building
- [ ] Use SEMrush or Ahrefs to find broken links on local news/business sites
- [ ] Reach out: "I noticed this link on your site is broken. I have a relevant resource that covers the same topic."
- [ ] Goal: 2–3 backlinks from this effort per month

### Directory Submissions (High-Quality Only)
Only submit to directories with actual traffic and editorial standards:
- [ ] Google My Business (completed above)
- [ ] Canada Business Directory (if accepted)
- [ ] Canadian Association of Management Consultants (if eligible)
- [ ] Avoid: low-quality directories, bulk submission services

### Initial Target
- Goal in first 3 months: 10–15 backlinks from local/relevant sources
- Preference: news mentions, chamber directory, local partnerships over paid directories

## Phase 5: Content Strategy & Ongoing Maintenance (Monthly)

### Content Calendar (2 articles/month recommended)
Publish new resource articles to:
1. Rank for broader keywords
2. Give people reasons to link to you
3. Build email list (optional lead magnet: AI Readiness Checklist)

**Recommended topics for months 2–6:**
- "How to Choose Between Zapier, Make, and Custom AI Automation"
- "Real ROI: What We Learned From 50 AI Implementations"
- "Is Your Nanaimo Business Losing Money to Manual Data Entry?"
- "AI for Real Estate: How Agents Are Using Automation to Close More Deals"
- "5 Industries Where AI Automation Is Already Mainstream"
- "Why AI Pilots Work Better Than Full Rollouts"
- "The True Cost of Not Automating (And How to Calculate It)"

### Link Building in Content
- [ ] Every new article should link back to relevant service pages
- [ ] Articles should link to case studies as proof points
- [ ] Anchor text should vary (not just "AI services", use "workflow automation", "dispatch automation", etc.)

### Email Nurture (Optional but Recommended)
- [ ] Add email signup CTA on high-traffic pages
- [ ] Lead magnet: "AI Readiness Checklist for BC Small Businesses" (PDF)
- [ ] Send monthly newsletter:
  - New article highlights
  - Case study snippets
  - Industry news relevant to Nanaimo
  - CTA: "Schedule your free audit"

### Monthly Metrics to Track
- [ ] Total sessions in GA4
- [ ] New vs. returning visitors
- [ ] Pages with highest traffic
- [ ] Conversion rate (submissions / sessions)
- [ ] Google Search Console impressions and CTR
- [ ] Current rankings for target keywords (use rank tracking tool)
- [ ] Backlink count (use Ahrefs or SEMrush free)
- [ ] Referring domains (new links)

### Quarterly Review
Every 3 months, assess:
1. **Are we ranking for target keywords?** (goal: page 1–3 by month 3–4 for primary keywords)
2. **Is traffic growing?** (goal: 50–100 sessions/month by month 3)
3. **Are we getting leads?** (goal: 2–5 qualified inquiries per month by month 3)
4. **What's working?** (which content, keywords, pages are driving traffic?)
5. **What's not?** (underperforming pages to update or remove)

## Phase 6: Scaling (Months 4+)

### If Ranking Well
- [ ] Increase content publishing to 3–4 articles per month
- [ ] Double down on topics that rank + drive leads
- [ ] Create advanced guides to capture high-intent keywords
- [ ] Consider paid ads (Google Ads) to complement organic

### If Not Ranking Yet
- [ ] Audit backlinks: are we getting high-quality links?
- [ ] Audit content: are our articles solving real problems? (check search intent)
- [ ] Audit technical SEO: any crawl errors or indexation issues?
- [ ] Consider adding more in-depth content (2,000–3,000 word guides)
- [ ] Ensure schema markup is correct

### Optimization Opportunities
- [ ] A/B test CTA copy (test "Book Free Audit" vs. "Start Here" vs. "Request Consultation")
- [ ] Monitor bounce rate by page and optimize high-bounce pages
- [ ] Improve pages with high impressions but low CTR in GSC (these need title/meta tweaks)

### LinkedIn Strategy (Parallel to SEO)
- [ ] Create company page: NanaimoAI
- [ ] Publish case studies and insights weekly
- [ ] Engage with local business posts
- [ ] Goal: 500–1,000 followers by month 6 (this helps credibility, links to site)

### Reputation Management
- [ ] Monitor Google reviews on Google Business Profile
- [ ] Encourage satisfied clients to leave reviews (email + text templates)
- [ ] Respond to all reviews (positive and constructive)

## Critical Dates & Milestones

| Milestone | Target Date | Owner | Status |
|-----------|-------------|-------|--------|
| Launch | Week 1 | Dev | |
| Submit to GSC & Bing | Week 1 | Dev | |
| Create Google Business Profile | Week 1 | Marketing | |
| First press mention | Week 4 | Marketing | |
| 50+ sessions/month | Month 2 | Growth | |
| First page 1 ranking | Month 3–4 | Growth | |
| 10+ qualified leads | Month 3 | Sales | |

## Ongoing Maintenance Tasks

### Weekly
- [ ] Check Google Search Console for new errors
- [ ] Monitor top landing pages in GA4
- [ ] Check for new backlinks (free tool: Ahrefs or Google Search Console)

### Monthly
- [ ] Publish new resource article
- [ ] Rank tracking review
- [ ] Broken link check
- [ ] Email campaign (if using)
- [ ] LinkedIn engagement (if using)

### Quarterly
- [ ] Full SEO audit (technical, content, backlinks)
- [ ] Competitive analysis (who's ranking for your keywords?)
- [ ] Content performance review (what's working?)
- [ ] Goal setting (adjust targets based on progress)

### Annually
- [ ] Comprehensive audit of entire site
- [ ] Redesign plan (if needed)
- [ ] Backlink quality audit
- [ ] Competitive landscape review

## Email Service Configuration (TODO)

For contact form emails, integrate with one of:

1. **Resend** (recommended for small projects)
   - Set up API key
   - Update contact.js to use Resend endpoint
   - Test form submission

2. **SendGrid**
   - Create API key
   - Configure sender domain
   - Update contact.js

3. **AWS SES**
   - Set up SMTP credentials
   - Verify domain
   - Configure in Cloudflare Environment

## Success Metrics (6-Month Goals)

| Metric | Target | How to Measure |
|--------|--------|-----------------|
| Organic Sessions/Month | 200–500 | Google Analytics 4 |
| Top Keyword Rankings | Page 1–2 for 5+ keywords | Rank tracking tool |
| Contact Form Submissions | 10–20/month | GA4 goal + form data |
| Qualified Leads | 5–10/month | Sales pipeline |
| Backlinks | 20–30 from quality sources | Ahrefs/SEMrush |
| Resource Articles | 15–20 published | Content inventory |
| Email Subscribers | 200–500 | Email platform |

## Notes

- **First-mover advantage:** Nanaimo's AI consulting market is nearly empty. Own the entire topic before competition arrives.
- **Patience:** Local SEO takes 2–4 months to show results. Ranking is not immediate; builds gradually.
- **Content is king:** Your resource hub is your ranking engine. A single good article can rank for 50+ keywords and drive hundreds of organic sessions.
- **Quality over quantity:** 10 high-quality backlinks from local news beats 100 directory submissions.
- **Google My Business is free:** This often outranks your website for local queries. Don't skip it.

---

**Setup Date:** [Fill in launch date]  
**Last Updated:** 2026  
**Next Review:** [30 days post-launch]
