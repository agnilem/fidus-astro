# Fidus for Astro

A static Astro 7 site. Node 22.12 or later.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/
```

## Where things are

| What | File |
| --- | --- |
| Matters, lawyers, insights | `src/content/matters/*.md`, `src/content/lawyers/*.md`, `src/content/insights/*.md` |
| All other copy, links, SEO | `src/content/site.json` |
| Colours, type scale | `src/styles/tokens.css` |
| Fonts | `src/styles/fonts.css`, files in `public/fonts/` |
| Images | `public/assets/`, social image in `public/og/` |
| Pages | `src/pages/` (detail pages: `src/pages/matters/[slug].astro`, `src/pages/insights/[slug].astro`) |
| Sections | `src/components/sections/<page>/` |
| Shared cards and buttons | `src/components/ui/` |
| Navbar, floating menu, contact block, footer | `src/components/chrome/` |
| Motion | `src/scripts/fx/*.js`, mounted by `data-fx="<name>"` |

Set your domain as `site` in `astro.config.mjs`: canonical URLs, social images, the sitemap and `robots.txt` are built from it.

## Environment variables

All optional, all off by default.

| Variable | Effect |
| --- | --- |
| `PUBLIC_VERCEL_ANALYTICS=true` | Loads Vercel Web Analytics and Speed Insights. |
| `PUBLIC_GA_ID=G-XXXX` | Loads Google Analytics. |

## Deploy

Any static host. On Vercel or Netlify, import the repository with `astro` as the root directory: the build command is `npm run build` and the output is `dist/`. `vercel.json` turns on clean URLs (`/about`, not `/about.html`).
