---
title: "Website Speed for Local Businesses: What Core Web Vitals Mean"
description: "Core Web Vitals are three speed and stability scores Google measures. Here's what they mean for a local business site and which fixes to do first."
pubDate: 2026-12-20
category: "Local Business"
primaryKeyword: "website speed for local business"
serviceLink: "/services/"
serviceLabel: "Our services"
---

**Short answer:** Core Web Vitals are three measurements of how fast your page shows up, how quickly it responds to a tap, and whether things jump around while it loads. Good scores are 2.5 seconds or less for the main content, 200 milliseconds or less for responses, and 0.1 or less for layout shift. Check them in Google Search Console and PageSpeed Insights, fix the phone version first, and treat the result as a way to make the site easier to use. Don't expect a speed fix alone to move you up the map pack.

Most local business owners hear about page speed from an agency that wants to sell them a rebuild. This post is the version without the sales pitch: what the numbers mean, what actually slows a site down, and what's worth paying for.

## The three numbers in plain English

**Largest Contentful Paint (LCP)** measures how long it takes for the biggest visible thing on the page to appear, usually a hero photo or a headline block. If someone taps your site from a search result and stares at a blank screen, LCP is the measurement that captured it.

**Interaction to Next Paint (INP)** measures how long the page takes to respond after someone taps a button, opens the menu, or types into a form. A slow INP is what makes a site feel laggy even after it has loaded.

**Cumulative Layout Shift (CLS)** measures how much content moves around while the page loads. You know the feeling: you go to tap "Call now," and an ad banner pushes it down, so you hit something else.

Google's own thresholds for a "good" score are 2.5 seconds or less for LCP, 200 milliseconds or less for INP, and 0.1 or less for CLS. Google uses the 75th percentile of real visits to decide the category, so the number that matters is the experience of your slower visitors, not your fast office connection.

## What usually slows a local site down

Most small business sites don't have a problem with their code. They have too much stuff piled on top of it:

- **Oversized photos.** A 6 MB photo from a phone camera, displayed at 400 pixels wide, is the most common culprit. Resize it and serve a modern format.
- **Video backgrounds and autoplay sliders.** Both load a lot of data before anyone reads anything.
- **Third-party widgets.** Chat bubbles, review carousels, tag managers, and booking embeds each add requests. Ask whether you still use each one.
- **Late-loading fonts.** A font that swaps in after the page is visible can cause layout shift. Loading fonts from your own server or limiting the number of weights helps.

Fixing these usually takes an afternoon for a site with a few pages. It doesn't take a rebuild.

## What Google says about speed and local rankings

This is the part most agencies skip. A Whitespark study of roughly 4,000 Google Business Profile landing pages found that better Core Web Vitals scores did not currently correspond to higher local finder or map pack rankings. The same study found that only about 3 percent of those pages earned good mobile performance scores, which means most local sites have room to improve.

So the honest case for fixing speed is the visitor. A faster page gets more calls from the people who already found you, and it stops losing them on a slow phone connection while they're standing in a parking lot. Treat speed as a conversion fix first and a ranking fix maybe second.

## How to check your own site

1. **Open PageSpeed Insights** and run your homepage and your most important service page. Look at the mobile results first, since most local searches happen on phones.
2. **Open the Core Web Vitals report in Google Search Console.** This shows real visitor data grouped by URL. It only appears once your site has enough traffic, so a quiet site may show nothing.
3. **Write down the three numbers** for each important page before you change anything. You'll want a before-and-after.
4. **Don't chase a perfect score.** A lab score of 100 on a test server doesn't mean your real visitors have a good experience. Use the field data when you have it.

## A reasonable order of fixes

1. Compress and resize the hero image and any large photos above the fold.
2. Remove any slider, video background, or widget you aren't using.
3. Move non-essential scripts, like chat and some analytics tags, so they load after the main content.
4. Reserve space for images and embeds so the layout doesn't jump when they arrive.
5. Re-test on a mid-range Android phone over a mobile connection. That's closer to what many customers use than your desktop.

If you're paying someone to do this, ask for the before-and-after numbers in writing, and ask what they changed. A good result can be explained in a short list.

## Common questions

**Is my Google ranking going to drop if my site is slow?**
Google has described page experience as a factor, but the local study mentioned above did not find a clear link to map pack position. Speed is still worth fixing because slow pages lose visitors.

**Do I need a new website to fix this?**
Usually not. Most local sites improve a lot from image and script cleanup alone.

**What about the "Lighthouse" score I saw in a report?**
Lighthouse is a lab test. Useful for debugging, but Search Console's field data is closer to how real customers experience your site.

## What we checked

- [web.dev: How the Core Web Vitals metrics thresholds were defined](https://web.dev/articles/defining-core-web-vitals-thresholds) for the threshold values and the 75th percentile method.
- [Whitespark: Core Web Vitals and local search study](https://whitespark.ca/blog/core-web-vitals-local-search-study/) for the local ranking findings. This is an SEO-industry study, not a Google publication, so we report it as one data point.
