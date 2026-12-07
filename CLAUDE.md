# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current assignment — December 7, 2026

- Assignment: ADA Calendar work item `a3249366-d4c1-4d71-ab61-717574c7347e`,
  "816: weight-loss content draft for provider review", booked December 7,
  4–5 PM Eastern.
- Source: Gmail thread `1a23dc581c30bae4`, "816 weight loss pages: what we need
  to update". Kyle OConnor's December 4 replies (messages `1a241d41ed67a41d`
  and `1a2429d96fd9a2fa`) set the scope: pull wording that promises a result, a
  timeline or safety from the weight-loss pages by end of day December 7
  without waiting for Willian's replacement copy; keep Peptide Therapy listed
  by name everywhere; send Kyle and Willian a before and after of every changed
  line. No newer message on the thread as of December 7.
- Authorization: Bryan said "Yes, edit now", reviewed the before and after,
  then said "Yes, deploy" on December 7. No Calendar update and no message to
  Kyle or Willian was made by this chat.
- Changes (commit `3d514ed`, data files only):
  - `/services/weight-loss-women/`: removed the "Sustainable, lasting results"
    benefit; "We support sustainable results with personalized plans…" now
    starts "We offer personalized plans…"; the "Will I keep the weight off?"
    answer ends at "…sustainable habits and ongoing support."
  - `/services/weight-loss-men/`: "Physician-guided, effective program" is now
    "Physician-guided program"; removed the "Supports energy and strength"
    benefit; "A tailored plan with proven therapies" is now "A tailored plan";
    the description now reads "…pairs clinical oversight with modern
    therapies." and "…help you build lasting habits."; removed the "How quickly
    will I see results?" question; "Is it safe?" no longer starts with "Yes —".
  - `/concerns/weight-gain/`: the description now ends at "…and personalized
    support." (dropped "to help you reach and maintain a healthy weight").
- Left as is: "Physician-guided" and "medically supervised" (Kyle is confirming
  with the client), every Peptide Therapy listing, the membership perk and
  Sydney's bio. Gallery and testimonials needed no change. "We offer" and
  keeping "lasting habits" were this chat's wording choices, shown to Bryan
  before deploy.
- Checks: `npm run astro check` passed (48 files, no errors) and `npm run build`
  passed (107 pages); no removed phrase remains anywhere in `dist`. Local
  browser look at the men's page only, one desktop width.
- Publication: pushed to `main`; `npm run deploy` published Cloudflare Pages
  deployment `81c8aa70` at `https://81c8aa70.816-med-spa.pages.dev` on
  December 7, 2026. Rollback point: commit `f7a937e` and deployment `aae272d7`.
- Live verification passed at `https://www.816medspa.com/` on December 7: the
  three pages return 200, contain none of the removed phrases and show the new
  wording; `/`, `/services/` and `/gallery/` return 200 and a made-up URL still
  returns 404. Checked by fetching the HTML, not in a browser or on a phone.
- Still open: Willian's replacement copy, to go in once Kyle approves it; the
  before-and-after email to Kyle and Willian (not drafted or sent); medication
  names stay off until the client's provider gives a written yes. Similar
  outcome wording on other services ("Clinically proven for hyperhidrosis",
  "permanently reduce hair") is outside this task and unchanged.
- Portability: `ada-context resolve --folder` returns no match for this folder,
  so no shared begin/checkpoint was recorded.
- Status: December 7 portion deployed and live-verified; the task stays open
  for the replacement copy.
- Previous assignments, all complete, deployed and live-verified: real 404s for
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
