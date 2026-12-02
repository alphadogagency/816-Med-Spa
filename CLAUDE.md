# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current assignment — December 2, 2026

- Assignment: ADA Calendar work item `a4a471c5-b17e-4866-97b0-d41ff2d90504`,
  "816: mobile Book and tap-to-call buttons", booked December 2, 11:00–11:30 AM
  Eastern, due end of day.
- Source: Kyle O'Connor's November 30 reply (item 6) and Willian Dos Santos's
  follow-up in the Gmail thread `1a22d6704fc69cd6`, both read directly on
  December 2. Kyle: add a sticky Book and tap-to-call on mobile. Willian wants it
  live by end of day December 2 and a reply when it is live.
- Authorized result: Bryan asked for the build, reviewed the summary, then said
  "Yes, deploy it" on December 2. No reply to Willian was sent by this chat.
- Excluded: weight-loss page work, the soft-404 repair, booking-system changes,
  new service claims, Calendar changes and stakeholder messages.
- Implementation checkpoint: new `src/components/MobileActionBar.astro`, rendered
  once from `BaseLayout.astro` after the page slot, so all 106 built pages carry
  it. Below 768px it is a fixed bottom bar with Call (`tel:8165512322`,
  accessible name "Call 816 Med Spa at 816-551-2322") and Book Appointment
  (`https://816medspa.janeapp.com/`, new tab, same as the header). It is hidden
  at 768px and wider, in print, and while the mobile menu is open (the menu has
  its own Book button). The body gets matching bottom padding below 768px so the
  footer is never covered. No JavaScript was added; existing values were reused.
- Checks: `npm run astro check` passed (47 files, no errors/warnings/hints),
  `npm run build` passed (106 pages), `git diff --check` passed, and the booking
  destination returned HTTP 200 (nothing was submitted).
- Built-in-browser review of the local build passed at 375×812 and 320×640:
  both buttons are 48px tall with no clipped text, no horizontal overflow, the
  footer's Privacy Policy and Accessibility Statement links sit above the bar at
  full scroll, the bar hides when the menu opens and returns when it closes,
  keyboard Tab reaches Call then Book with a visible 2px focus outline, and there
  were no console errors. The bar is present at 767px and absent at 768px.
- Publication: website commit `cd0631a` pushed to `main`; `npm run deploy`
  published Cloudflare Pages deployment `0724d8f5` at
  `https://0724d8f5.816-med-spa.pages.dev` on December 2, 2026.
- Live verification passed at `https://www.816medspa.com/`: seven production
  pages return HTTP 200 with the bar in their HTML. Built-in-browser check of
  `/services/` at 375×812: both buttons 48px tall with the correct `tel:` and
  JaneApp destinations, no horizontal overflow, bar hidden while the menu is
  open, footer legal links clear of the bar at full scroll, no other fixed
  overlays or iframes present, and no console errors.
- Not checked: a physical phone. The site has no form fields, so no
  keyboard-overlap rule exists. This is a scoped check, not a launch audit.
- Portability: `ada-context resolve` still returns no match for this folder; the
  project is not registered in the shared workflow, so no shared begin/checkpoint
  was recorded. The deploy script requires a clean checkout, so the temporary
  local preview config was removed rather than committed.
- Status: complete, deployed and live-verified. No Calendar change or
  stakeholder message was made by this chat. Any later documentation-only commit
  does not change deployed assets.
- Previous assignment (`2026-11-17/816-medspa/allee-team-update`) is complete,
  deployed and live-verified; see commits `5626e4f` and `2cf99e6`.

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
