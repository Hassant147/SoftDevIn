# SoftDevIn Website

Marketing website for SoftDevIn, a software development agency. Built with Next.js (App Router), Tailwind CSS and framer-motion.

## Stack

- Next.js 16 (App Router) with React 18
- Tailwind CSS 3
- framer-motion for animations
- Google Analytics 4 (loaded when a measurement ID is set)

## Requirements

- Node.js 20.9 or newer (required by Next.js 16)

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Currently broken: the script calls `next lint`, which Next.js 16 no longer provides. It needs to be switched to an ESLint CLI command. |
| `npm run seo:check` | Runs `npm run build`, starts the production server on port 3010 (set `SEO_CHECK_PORT` to change it) and checks the title, meta description, canonical, Open Graph and Twitter tags, and JSON-LD on key pages (`scripts/seo-check.mjs`) |

## Environment variables

Copy `.env.example` to `.env.local` for local development. Set the same variables in your hosting provider's environment settings for production.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (`G-...`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console verification token |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Bing Webmaster Tools verification token (optional) |
| `RESEND_API_KEY` | Resend API key used to send contact emails |
| `CONTACT_TO_EMAIL` | Address that receives contact form submissions |
| `CONTACT_FROM_EMAIL` | Sender address used for contact emails (must be verified in Resend) |

Only variables prefixed with `NEXT_PUBLIC_` are exposed to the browser. Keep `RESEND_API_KEY` server-side only.

## Contact forms

The website forms submit to `/api/contact` (`src/app/api/contact/route.js`), which validates the lead with the shared schema in `src/lib/contact.js` and emails it through [Resend](https://resend.com).

- `RESEND_API_KEY` must be set, otherwise the route returns a 503 and no email is sent.
- `CONTACT_TO_EMAIL` defaults to `support@softdevin.com`.
- `CONTACT_FROM_EMAIL` defaults to `SoftDevIn Website <onboarding@resend.dev>`, which is for testing only. Use an address on a domain verified in Resend for production.
- Submissions with a filled-in hidden `website` honeypot field are accepted silently and not sent.

## Project structure

- `src/app` - routes, layout, metadata routes (`robots.js`, `sitemap.js`)
- `src/app/api/contact` - contact form endpoint (Resend)
- `src/components` - page and UI components
- `src/data` - content data (blog posts, etc.)
- `src/lib/seo.js` - site URL and SEO helpers
- `src/lib/contact.js` - shared lead validation and client submit helper
- `scripts` - build-time and SEO tooling
