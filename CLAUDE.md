# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current assignment — December 4, 2026

- Assignment: ADA Calendar work item `ecd949ad-6c67-4dd0-a6bc-ec64504540d4`,
  "816: return real 404s for unknown URLs", booked December 4, 3:30–4:30 PM
  Eastern.
- Source: Willian Dos Santos's November 30 email, item 6 (Gmail message
  `1a22d39140917f2b`, thread `1a209c6a1323140c`): any made-up URL on
  816medspa.com returns the homepage with a 200; he wants real 404s. No newer
  reply on that thread; his December 3 follow-up in thread `1a22d6704fc69cd6`
  does not mention it. Both checked December 4.
- Authorization: Bryan asked on December 4 to review the task and execute it if
  straightforward, reviewed the summary, then said "Yes, deploy it" the same
  day. No Calendar update or message to Willian was made by this chat.
- Excluded: redirecting unknown URLs to the homepage, a legacy-URL redirect map,
  automatic-deployment repair, weight-loss page work, Calendar changes and
  stakeholder messages.
- Cause, confirmed on the live site December 4: the build had no `404.html`, so
  Cloudflare Pages treated the site as a single-page app and served
  `index.html` with HTTP 200 for every unmatched path (`/this-page-does-not-exist-xyz`,
  `/services/not-a-real-service/`, `/a/b/c/d`, `/nope.png` all returned the
  homepage). There is no `_redirects` file. Apex and `http://` already 301 to
  `https://www.816medspa.com/` with the path kept.
- Implementation checkpoint: new `src/pages/404.astro` (builds to
  `dist/404.html`) using the existing header, footer, espresso page-title band
  and tokens: "Page Not Found", Back to Home, Book Appointment (JaneApp, new
  tab), six links to key sections and the phone number. `BaseLayout.astro` gained
  an optional `noindex` prop that emits `<meta name="robots" content="noindex">`
  and omits the canonical and `og:url`; only the 404 page uses it. The page is
  not in the sitemap.
- Checks: `npm run astro check` passed (48 files, no errors/warnings/hints) and
  `npm run build` passed (107 pages: the previous 106 plus the 404 page).
- Local verification with `wrangler pages dev dist` (Cloudflare's Pages
  emulator): four made-up paths returned HTTP 404 with the new page; all 106
  sitemap URLs, `/sitemap.xml`, `/robots.txt` and `/logo.png` returned 200;
  `/contact-us` still 308s to `/contact-us/`; all 92 internal links on the 404
  page resolve. Built-in-browser review at 1440, 768, 375 and 320 wide: no
  horizontal overflow, one `h1`, buttons at least 48px tall, the mobile action
  bar present below 768px with the footer legal links clear of it, and no
  console errors other than the expected 404 for the page request itself.
- Publication: website commit `d303247` pushed to `main`; `npm run deploy`
  published Cloudflare Pages deployment `aae272d7` at
  `https://aae272d7.816-med-spa.pages.dev` on December 4, 2026. Rollback point:
  commit `a044248` and deployment `0724d8f5`.
- Live verification passed at `https://www.816medspa.com/` on December 4:
  `/this-page-does-not-exist-xyz`, `/services/not-a-real-service/`, `/a/b/c/d`
  and `/nope.png` return HTTP 404 with the "Page Not Found" page (before the
  change each returned the homepage with 200). All 106 sitemap URLs,
  `/sitemap.xml`, `/robots.txt` and `/logo.png` return 200; `/contact-us` still
  308s to `/contact-us/`; the apex still 301s to `www` with the path kept, so
  `https://816medspa.com/made-up-url` ends at a 404. The live 404 page carries
  `noindex`, no canonical, and the existing GTM container. Built-in-browser
  check at 375×812 and 1440×900: no horizontal overflow, footer legal links
  clear of the mobile action bar, Book Appointment points to JaneApp, and no
  console errors.
- Not checked: a physical phone, and Search Console (no recrawl or indexing
  request was made). This is a scoped check, not a launch audit.
- Out-of-scope note for Bryan: now that this is live, any old address that only "worked"
  because of the homepage fallback will return 404. The repository has no
  redirect map for the previous website's URLs.
- Portability: `ada-context resolve --folder` returns no match for this folder;
  the project is not registered in the shared workflow, so no shared
  begin/checkpoint was recorded. The deploy script requires a clean checkout, so
  the temporary local preview config was removed.
- Status: complete, deployed and live-verified. Any later documentation-only
  commit does not change deployed assets.
- Previous assignment (ADA item `a4a471c5-b17e-4866-97b0-d41ff2d90504`, mobile
  Book and tap-to-call bar, December 2) is complete, deployed and live-verified;
  see commits `cd0631a` and `a044248`. The one before it
  (`2026-11-17/816-medspa/allee-team-update`) is also complete; see `5626e4f`
  and `2cf99e6`.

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
