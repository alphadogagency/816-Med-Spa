# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current assignment — December 17, 2026

- Assignment: four copy updates Willian Dos Santos (project manager) emailed
  Bryan on December 17, subject "816 weight loss & Weight Gain pages: copy
  updates". Bryan shared it as a screenshot; the Gmail message ID and any ADA
  Calendar item were not looked up.
- Authorization: Bryan said "Make the edits", then "Yes, deploy" on December
  17. No Calendar update was made and no message was drafted or sent.
- Change (commit `c25e56a`): on `/concerns/weight-gain/`, "physician-guided"
  became "medical provider-guided" in the diet FAQ, the "Is it safe?" answer
  now matches the live Men's weight-loss answer word for word (Willian's pasted
  text differed slightly; Bryan accepted using the live one), and the
  "Natural-Looking Results" card is removed. On Weight Gain and both
  weight-loss pages the first card's heading is "Medical Provider-Led Care"
  via a new `titles` prop on `WhyChoose816.astro`; the sentence under it
  (naming Dr. Lucaci) is unchanged.
- Not changed: every other page keeps "Physician-Led Care" and the
  "Natural-Looking Results" card. "Peptide Therapy" is left as is; Willian
  said that one is still open. No medication names are on the site.
- Checks: `npm run astro check` and `npm run build` passed (107 pages). Local
  browser check of Weight Gain at 1280 wide and the Women's page at 375 wide.
- Publication: pushed to `main`; Cloudflare Pages deployment `6bd191a9` on
  December 17, 2026. Rollback point: commit `e762741`, deployment `ccfafce4`.
- Live verification passed December 17 by fetching the HTML three times per
  page: the three pages return 200 with the new wording; Hair Loss, checked as
  an unchanged page, still has the original cards.
- This settles follow-up task `6edba341-264c-46dd-abd1-3aa1a576e18e` (the
  Weight Gain card); its Calendar booking was not touched.
- Still open: Willian asked to be told when it is live (no reply drafted yet),
  the "Peptide Therapy" listing, and the medication and peptide list.
- Portability: this folder is not registered in the shared workflow library, so
  no shared begin/checkpoint was recorded.
- Status: complete, deployed and live-verified.
- Previous assignment, December 11 (ADA item
  `a3249366-d4c1-4d71-ab61-717574c7347e`, Gmail thread `1a2513aac02629a0`):
  nurse practitioner Sydney's wording applied to the two weight-loss pages
  (intro, nine benefits, step 2, FAQs); commit `cad32aa`, deployment
  `ccfafce4`, live-verified. Willian's confirmation as project manager is
  enough for these edits; Kyle and Dr. Lucaci do not need to review.
- Previous assignment, December 9 (ADA item
  `9b3e6f2a-1d4c-4e87-a5b0-3c7f9e2d8a16`): "Natural-Looking Results" card
  removed from the two weight-loss pages via the `omit` prop on
  `WhyChoose816.astro`; commit `df4f661`, deployment `c2b80531`,
  live-verified; reply sent December 9 (message `1a25b87c5903b49e`).
- Previous assignment, December 7 (ADA item
  `a3249366-d4c1-4d71-ab61-717574c7347e`): outcome wording removed from the
  Women's, Men's and Weight Gain pages; commit `3d514ed`, deployment
  `81c8aa70`, live-verified; the before-and-after email was sent December 7
  (message `1a25104419dca9a0`).
- Earlier assignments, all complete, deployed and live-verified: real 404s for
  unknown URLs (ADA item `ecd949ad-6c67-4dd0-a6bc-ec64504540d4`, December 4,
  commits `d303247` and `f7a937e`; unknown URLs now return 404 and the
  repository has no redirect map for the previous website's URLs); mobile Book
  and tap-to-call bar (`a4a471c5-b17e-4866-97b0-d41ff2d90504`, commits
  `cd0631a` and `a044248`); Allee team update (`5626e4f` and `2cf99e6`).

## What this is

Marketing website for **816 Med Spa** (aesthetic med spa, Kansas City). Static Astro site deployed to Cloudflare Pages. Requires Node >= 22.12.0.

## Commands

```sh
npm run dev              # dev server at localhost:4321
npm run build            # production build to ./dist/
npm run preview          # preview the build locally
npm run astro check      # type-check .astro files (uses @astrojs/check)
npm run deploy          # build and publish main to the existing Cloudflare Pages project
```

There is no test suite or linter configured. `astro check` is the closest thing to a verification step.

The repository moved to `alphadogagency/816-Med-Spa`, but Cloudflare's old Git connection no longer triggers builds. After committing and pushing an authorized production update to `main`, run `npm run deploy` and verify the changed live URL. This uses the existing Wrangler login; no credentials belong in the repository. See `docs/deployment.md`.

## Architecture

- **Astro 6 + Tailwind CSS v4 + MDX**, built as static marketing pages in `dist` and uploaded to Cloudflare Pages.
- **Pages** are file-based routes in `src/pages/` (`index.astro`, `contact-us.astro`, `about-us/meet-the-doctor.astro`).
- **`BaseLayout.astro`** wraps every page: sets all SEO/OG/Twitter meta from `title`/`description`/`canonical` props, loads Google Fonts, imports global CSS, and contains the global **scroll-reveal** IntersectionObserver script.
- **Page composition pattern**: a page imports `SiteHeader`, a series of `*Section.astro` components, `SiteFooter`, and `QuizTab`, then arranges them inside `BaseLayout`. Each section is self-contained — its content data (e.g. the services/conditions array, testimonials) is defined as a local const in the component's frontmatter, not fetched or centralized.

## Conventions that matter

- **Tailwind v4 theme tokens are defined in two places that MUST stay in sync**: `src/styles/global.css` (`@theme` block — the source consumed at build time) and `src/lib/theme.config.ts` (a TS mirror). Both files carry comments saying "keep in lockstep." `global.css` is authoritative — it's what actually renders. When changing colors/fonts/radius, update `global.css` first, then mirror the change into `theme.config.ts`. The active fonts are **Cormorant Garamond** (display) and **Montserrat** (body).
- **Custom color tokens** (use these, not raw hex): `sage`, `lavender`, `cream`, `bone`, `parchment`, `ink`, `espresso`, `gold`. **Font utility classes**: `font-display`, `font-body`, `font-serif-italic`, `font-sans-wide`, `font-dm-sans`, `font-script`. Headings get the display serif (italic, weight 300) automatically via the base layer.
- **Scroll-reveal animations**: add `data-reveal` (or `data-reveal="fade-left"` / `"fade-right"`) to any element to fade/slide it in on scroll. Stagger with inline `style="--reveal-delay: 120ms"`. The observer logic lives in `BaseLayout.astro` and respects `prefers-reduced-motion`.
- **Interactive components** (e.g. `SiteHeader`) put behavior in an Astro `<script>` tag using `data-*` attributes as hooks (`data-site-header`, `data-mobile-menu`, etc.), not framework state. The header is scroll-aware: transparent/light over the hero, switches to a solid white/dark state on scroll via `setHeaderAtTop()` toggling classes.
- **Mobile action bar**: `MobileActionBar.astro` is rendered once in `BaseLayout.astro` and shows a fixed Call / Book Appointment bar below 768px. It reserves bottom padding on `body` at that width; keep that padding in step with the bar's height if either changes.
- **External booking link**: appointments go to `https://816medspa.janeapp.com/` (JaneApp). It appears as the "Request An Appointment" CTA in the header (and elsewhere) — reuse this URL rather than inventing one.
- **Images**: local assets in `public/images/` (condition SVG icons under `public/images/conditions/`); some section imagery is pulled from Unsplash via a small `unsplash(id)` helper in the component frontmatter.

## Section navigation

The single-page homepage uses anchor IDs (`#about`, `#services`, `#conditions`, `#treatments`, `#gallery`) referenced by the header nav. Note `#conditions` is labeled "Concerns" in the nav. Some nav targets (Services/Treatments/Gallery) are placeholders without corresponding sections yet.
