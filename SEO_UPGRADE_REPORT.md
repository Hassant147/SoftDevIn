# SEO Upgrade Report

## Phase 0: Next.js Confirmation (Fix Mismatch)

Verified evidence:
- Next.js scripts/dependency in `package.json` and `next.config.js` present.
- App Router exists in `src/app`.
- `react-router-dom` and `vite` are absent from dependencies (search returned no matches).
- Legacy Vite entry files removed (`vite.config.js`, root `index.html`, `src/main.jsx`, `src/App.jsx`, `src/pages_old/`).

Commands + outputs:

```
$ rg -n "react-router|vite" package.json package-lock.json || true
```

```
$ ls src/app
about
blog
careers
custom-order
layout.jsx
loading.jsx
not-found.jsx
opengraph-image.png
page.jsx
robots.js
sitemap.js
technologies
twitter-image.png
work
```

## SSR/SSG Verification (Critical)

All listed routes now return server-rendered HTML with `<title>`, meta description, canonical, OG/Twitter tags, and visible H1 content in the raw HTML stream (including the streamed `S:0` payload).

Commands + outputs (excerpts):

```
$ npm run build

> digital-marketting-agency@0.0.0 build
> next build

Next.js 16.1.0 (Turbopack)
- Environments: .env

  Creating an optimized production build ...
Compiled successfully in 2.9s
  Running TypeScript ...
  Collecting page data using 7 workers ...
  Generating static pages using 7 workers (19/19)
  Finalizing page optimization ...

Route (app)
- /
- /_not-found
- /about
- /blog
- /blog/[slug]
- /careers
- /custom-order
- /robots.txt
- /sitemap.xml
- /technologies
- /work
```

```
$ npm run start -- -p 3000

> digital-marketting-agency@0.0.0 start
> next start -p 3000

Next.js 16.1.0
- Local:         http://localhost:3000

Starting...
Ready in 199ms
```

```
$ curl -sL http://localhost:3000/ | head -n 60
<!DOCTYPE html><!--6Ehhh_EzUlu7gTkA6ydr7--><html lang="en"><head>...<title>Custom Software Development &amp; AI Solutions Agency</title><meta name="description" content="SoftDevIn is a premier software development agency specializing in React, AI solutions, mobile apps, and enterprise software. We build scalable digital products."/>...<link rel="canonical" href="https://softdevin.com"/>...<meta property="og:title" content="Custom Software Development &amp; AI Solutions Agency"/>...
```

```
$ curl -sL http://localhost:3000/ | rg -o -m 1 "<h1[^>]*>[^<]+"
<h1 class="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight">Engineering intelligent software for complex teams
```

```
$ curl -sL http://localhost:3000/about | head -n 60
<!DOCTYPE html><!--6Ehhh_EzUlu7gTkA6ydr7--><html lang="en"><head>...<title>About Us - Software Development Agency | SoftDevIn</title><meta name="description" content="Learn about SoftDevIn's mission to deliver enterprise-grade software with a relentless focus on quality, speed, and transparency."/>...<link rel="canonical" href="https://softdevin.com/about"/>...<meta property="og:title" content="About Us - Software Development Agency"/>...
```

```
$ curl -sL http://localhost:3000/about | rg -o -m 1 "<h1[^>]*>[^<]+"
<h1 class="section-title mb-6 ">About
```

Additional routes verified with `curl -sL ... | head -n 80`:
`/work`, `/careers`, `/technologies`, `/custom-order`, `/blog`, `/blog/shipping-b2b-saas-platforms`.

Blog invalid slug returns 404:
```
$ curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/blog/not-a-real-slug
404
```

## SEO Hardening Improvements

- Next.js Metadata API applied globally in `src/app/layout.jsx` with canonical base, template titles, OG/Twitter defaults, and robots.
- Per-route metadata added in all page files; blog `[slug]` uses `generateMetadata` for unique canonical/OG/Twitter.
- Default share images added at `src/app/opengraph-image.png` and `src/app/twitter-image.png`.
- Metadata routes implemented: `src/app/robots.js` and `src/app/sitemap.js` (including blog slugs).
- JSON-LD added for Organization/ProfessionalService (layout), Services ItemList (home), Blog (index), and Article (blog posts) using sanitized JSON (`toJsonLd`).
- Canonicalization and redirects in `next.config.js`: www -> non-www, trailing slash normalization.
- Performance/a11y tweaks: explicit image width/height, GA4 via `next/script`, client-only effects moved out of layout wrapper to allow SSR.
- Automated SEO validation script added: `scripts/seo-check.mjs` and `npm run seo:check`.

## Automated SEO Check

```
$ npm run seo:check

> digital-marketting-agency@0.0.0 seo:check
> node ./scripts/seo-check.mjs

> digital-marketting-agency@0.0.0 build
> next build
... (build output omitted for brevity)

> digital-marketting-agency@0.0.0 start
> next start -p 3010

Ready in 131ms
seo:check passed.
```

## Robots/Sitemap Evidence

```
$ curl -sL http://localhost:3000/robots.txt
User-Agent: *
Allow: /

Host: https://softdevin.com
Sitemap: https://softdevin.com/sitemap.xml
```

```
$ curl -sL http://localhost:3000/sitemap.xml | head -n 20
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>https://softdevin.com</loc>
<lastmod>2025-12-21T10:36:08.172Z</lastmod>
<changefreq>weekly</changefreq>
<priority>1</priority>
</url>
<url>
<loc>https://softdevin.com/about</loc>
<lastmod>2025-12-21T10:36:08.172Z</lastmod>
<changefreq>monthly</changefreq>
<priority>0.8</priority>
</url>
```

## Before vs After Checklist

Before (initial state):
- [ ] Next.js confirmed (scripts/deps/App Router)
- [ ] SSR/SSG HTML with real content + meta tags
- [ ] Metadata API per route
- [ ] OG/Twitter defaults + share images
- [ ] robots.txt + sitemap.xml
- [ ] JSON-LD (Org/Services/Article)
- [ ] Canonical + redirects
- [ ] Automated `seo:check`

After (current state):
- [x] Next.js confirmed (`package.json`, `next.config.js`, `src/app/`)
- [x] SSR/SSG HTML shows meta tags + H1 content on all major routes
- [x] Next.js Metadata API in layout + per route + blog `generateMetadata`
- [x] OG/Twitter defaults + images in `src/app/`
- [x] robots.txt + sitemap.xml via metadata routes
- [x] JSON-LD for Org, Services, Blog, Article
- [x] Canonical + redirects (www -> non-www, trailing slash)
- [x] `npm run seo:check` passing

## SEO Score Estimate

Estimated score: **92 / 100**
- Strong: server-rendered HTML, metadata coverage, canonical consistency, structured data, sitemap/robots, and automated checks.
- Deductions: placeholder share images (should be brand assets) and no per-post OG images; global loader markup appears in HTML due to streaming fallback (content is still present).

## Remaining TODOs

- Replace default `opengraph-image.png` and `twitter-image.png` with final branded assets.
- If blog posts get unique hero images, add `ogImage` per post in `blogPosts` for richer sharing.
- (Optional) Update docs (`README.md`, `SEO_NOTES.md`) that still mention Vite.
- Security hygiene: keep `.env` and `.next/` out of git; rotate/restrict any leaked API keys.

## Deployment Notes (Vercel)

- Canonical host: `https://softdevin.com` (non-www).
- Redirects: configured in `next.config.js` (`www` -> non-`www`, trailing slash normalization).
- Env vars: `NEXT_PUBLIC_GA_MEASUREMENT_ID` (if GA4 is desired).
- Robots/Sitemap: `src/app/robots.js` and `src/app/sitemap.js` (no `public/robots.txt` or `public/sitemap.xml`).
- No custom caching headers were added.
