<p align="center">
  <a href="https://startfrom.co/templates/fidus?utm_source=github&utm_medium=readme&utm_campaign=fidus"><img alt="Fidus: A calm, editorial law and advisory firm template for Astro and Next.js. Free and MIT licensed, by Startfrom." src="./.github/assets/cover.jpg" width="100%"></a>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-111111?style=flat-square"></a>
  <img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-111111?style=flat-square">
  <img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-111111?style=flat-square">
  <img alt="Static output" src="https://img.shields.io/badge/output-static-111111?style=flat-square">
</p>

<p align="center">
  <a href="https://fidus.startfrom.co"><b>Astro demo</b></a>
  &nbsp;·&nbsp;
  <a href="https://fidus-next.startfrom.co"><b>Next.js demo</b></a>
  &nbsp;·&nbsp;
  <a href="https://startfrom.co/templates/fidus?utm_source=github&utm_medium=readme&utm_campaign=fidus"><b>Startfrom</b></a>
  &nbsp;·&nbsp;
  <a href="https://buy.polar.sh/polar_cl_C7mCmNfCQK9xTynrq5u0t4I4CpMoRc5tN5UCB3mx56l?utm_source=github&utm_medium=readme&utm_campaign=fidus"><b>All Astro Themes</b></a>
</p>

# Fidus, an Astro theme for law and advisory firms

A calm, editorial site for an independent law firm: warm paper tones, a quiet sans, signatures in ink, and every case filed like a paper folder. Eleven pages with Markdown collections for matters, lawyers and insights. Static output, no UI framework: every interaction is a small vanilla JavaScript module.

Two builds of the same site: Astro in [`astro/`](astro/) and Next.js 16 in [`next/`](next/). They are visually identical, checked element by element on every page at desktop, tablet and phone widths. Use either one on its own.

## Features

- Hero headline that arrives word by word over signed matter files
- Folder-style switcher between two practices (companies and funds), each with its own page
- Partner stage: pick a portrait and the partner's name and practice change
- Matters with practice filters, a grid of folders and an index view, a result figure per case and a "next matter" link
- Insights with topic filters, read time, author, Load More, a side index that follows the article and a copy-link button
- Track record figures, a four-step approach, credentials, an FAQ per practice and a contact form with a topic picker
- A floating menu that appears once you scroll, and a dark contact section uncovered at the end of every page
- Honours `prefers-reduced-motion`; every page reads correctly with JavaScript off
- Manrope and Geist, plus two script faces for the signatures, self-hosted

## Getting started

```sh
cd astro
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

```sh
cd next
npm install
npm run dev      # http://localhost:3000
npm run build    # outputs to out/
```

`next/` is generated from the Astro source by `tools/astro-to-next.mjs` and `tools/collect-css.mjs` (run from the repository root), so the two never drift. `tools/variantcmp.mjs` compares the two builds element by element.

## Pages

| Route | What it is |
| --- | --- |
| `/` | hero, practices, track record, partners, approach, credentials, matters, insights |
| `/companies`, `/funds` | one page per practice: services, who leads, fees, FAQ, related matters |
| `/about` | facts, principles, timeline, offices |
| `/matters` | filters, grid and index view |
| `/matters/[slug]` | one page per file in `src/content/matters/` |
| `/insights` | featured note, topic filters, Load More |
| `/insights/[slug]` | one page per file in `src/content/insights/` |
| `/contact` | contact form and offices |
| `/terms`, `/privacy` | legal pages |
| `/404` | not found |

## Editing content

- `src/content/matters/*.md`, `src/content/lawyers/*.md`, `src/content/insights/*.md`: one file per item, frontmatter only. Add a file and the lists, filters, detail pages and sitemap pick it up. A matter lists its team by lawyer slug (`matter_team`), an insight names its author by lawyer slug (`author_profile`).
- `src/content/site.json`: all other copy, links, contact details, SEO titles and structured data.
- Colours and the type scale are custom properties in `src/styles/tokens.css` (Next.js: the top of `src/styles/site.css`).
- Images live in `public/assets/`.

Each folder has its own README with the files to edit.

## Forms

The contact form and the form above the footer post `FormData` to the `action` URL in `site.json` (`contact.form.action` and `chrome.cta.form.action`): Formspree, Basin, Getform or your own endpoint. Empty, the form shows its success state without sending anything.

## Environment variables

All optional and off by default.

| Astro | Next.js | Effect |
| --- | --- | --- |
| | `NEXT_PUBLIC_SITE_URL` | Your domain (canonical URLs, sitemap, robots). In Astro set `site` in `astro.config.mjs`. |
| `PUBLIC_VERCEL_ANALYTICS` | `NEXT_PUBLIC_VERCEL_ANALYTICS` | `true` loads Vercel Web Analytics and Speed Insights |
| `PUBLIC_GA_ID` | `NEXT_PUBLIC_GA_ID` | Loads Google Analytics |
| `PUBLIC_STORE_BADGE` | `NEXT_PUBLIC_STORE_BADGE` | `true` shows the demo's store badge |

## Deploy

Any static host. On Vercel or Netlify, import the repository and set the root directory to `astro` or `next`.

## Demo content

Every name, matter, figure, quote, article and photograph is for demonstration only. The email is `hello@example.com`, the phones are 555 numbers and the offices are fictional. The privacy policy and terms are sample text, not legal advice.

## Licence

MIT, see `LICENSE`. Fonts are under the SIL Open Font License 1.1, see `THIRD_PARTY_LICENSES.txt`.

Fidus is also a free [Framer template](https://fidus.framer.website). More templates in code and Framer at [startfrom.co](https://startfrom.co/?utm_source=github&utm_medium=readme&utm_campaign=fidus).
