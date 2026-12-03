# Fidus for Next.js

Next.js 16 (App Router, React 19), exported as a static site. Node 20.9 or later.

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # static site in out/
npm start         # serve out/
```

## Where things are

| What | File |
| --- | --- |
| Matters, lawyers, insights | `src/content/matters/*.md`, `src/content/lawyers/*.md`, `src/content/insights/*.md` (read by `src/lib/content-loader.ts`) |
| All other copy, links, SEO | `src/content/site.json` |
| Colours, type scale, all styles | `src/styles/site.css` (fonts and tokens at the top) |
| Images | `public/assets/`, social image in `public/og/` |
| Pages | `src/app/` (detail pages: `src/app/matters/[slug]/page.tsx`, `src/app/insights/[slug]/page.tsx`) |
| Sections | `src/components/sections/<page>/` |
| Shared cards and buttons | `src/components/ui/` |
| Navbar, floating menu, contact block, footer | `src/components/chrome/` |
| Head tags and page shell | `src/layouts/Base.tsx` |
| Motion | `src/scripts/fx/*.js`, mounted by `data-fx="<name>"` from `src/app/Scripts.tsx` |

Components are server components that render plain markup. Behaviour is plain DOM JavaScript loaded once on the client, so the pages are complete before any script runs.

Set your domain in `NEXT_PUBLIC_SITE_URL` (used for canonical and social image URLs, the sitemap and `robots.txt`).

## Environment variables

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your domain, e.g. `https://example.com`. |
| `NEXT_PUBLIC_VERCEL_ANALYTICS=true` | Loads Vercel Web Analytics and Speed Insights. |
| `NEXT_PUBLIC_GA_ID=G-XXXX` | Loads Google Analytics. |

## Deploy

Any static host. On Vercel, import the folder; it detects Next.js. Elsewhere, upload `out/`. `vercel.json` turns on clean URLs. With Vercel and this repository, set the project root directory to `next`.
