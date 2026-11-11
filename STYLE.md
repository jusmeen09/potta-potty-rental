# Star Portable Restrooms Style Guide

This file is the source of truth for visual and typographic consistency across the homepage, About, Blog, Contact, location directory, and all generated state pages.

## Brand direction

- Call-first, practical, trustworthy, and local-service focused.
- Use strong contrast, generous spacing, obvious phone CTAs, and restrained blue/red accents.
- Avoid oversized marketing typography, cramped first folds, ornamental UI, and low-contrast text.

## Typography

Typography is role-based. The same content role must use the same family, size, weight, and line height on every page.

| Role | Font | Size token | Desktop | Mobile (≤600px) | Purpose |
| --- | --- | --- | --- | --- | --- |
| First-fold H1 | Manrope | `--heading-1-size` | `clamp(2.25rem, 3.4vw, 3.15rem)` | `clamp(1.85rem, 7.6vw, 2.25rem)` | Homepage and every internal-page hero |
| Section H2 | Manrope | `--heading-2-size` | `clamp(1.75rem, 2.5vw, 2.35rem)` | `clamp(1.4rem, 5.6vw, 1.75rem)` | Primary section headings |
| Content H3 | Manrope | `--heading-3-size` | `clamp(1.15rem, 1.4vw, 1.35rem)` | `1.1rem` | Cards, article subsections |
| Lead text | DM Sans | `--text-lead-size` | `1.08rem` | `1rem` | Hero and section-introduction copy |
| Body text | DM Sans | `--text-body-size` | `1rem` | `0.9375rem` | Paragraphs and general content |

**H1 must render larger than H2 at every breakpoint.** This was broken once: mobile tokens set H1 to `7.2vw` against H2 at `8vw`, so H2 rendered larger than H1 at every mobile width (30px vs 27px at 375px), and the short-desktop block had the same inversion. Any change to these tokens must be checked at 375px, 1440px, and at a short desktop viewport (≥861px wide, ≤850px tall), which has its own override block.

- Heading line height: `1.15`.
- Body line height: `1.65`.
- Headings use Manrope; paragraphs and interface copy use DM Sans.
- Do not add page-specific H1 or primary paragraph sizes. Update the shared CSS tokens instead.
- Labels, buttons, captions, metadata, and legal text may use smaller sizes because they have different semantic roles.

### Responsive typography

- Short desktop screens use a compact shared H1 token so the CTA remains visible.
- Mobile uses the same role hierarchy at a smaller responsive scale.
- Responsive changes must be made at the token level and apply to every page type.

## Spacing

- Use the shared `.container`, `.section`, and `.section-sm` spacing primitives.
- Keep consistent space between heading, supporting copy, and CTA. On catalogue pages: no uppercase labels above headings, no checkmark proof strips, no decorative number badges. The homepage, location and service pages are the exception (see below).
- First-fold content must remain readable without colliding with the header or the next section.
- Overlapping cards must feel anchored to both sections and must not obscure CTAs.

## Calls to action

- Primary conversion: phone call.
- Display: `+1 (833) 920-1299`.
- Link and schema value: `+18339201299`.
- Use red for primary call buttons and preserve clear button labels plus the visible phone number.

## Homepage layout (November 2026)

The homepage follows the layout that ranking local porta potty operators use, because the catalogue version read as complicated. It lives in `index.html` under `main.home`, styled by the `.home-*` block at the end of `styles.css`, and does not use the catalogue scroll engine, ScrollCraft or the call sheet.

Section order: photo hero (pill, H1, one-line lead, red call button plus "See units and prices", three ticks) → four unit cards with photo, tag, one sentence and a published price range → three numbered steps with a call button → four use tiles → photo and "what to ask" checklist → FAQ → states → red closing call band.

- The hero H1 has its own larger size (`.home .home-hero__title`), deliberately outside the shared H1 token, so it reads like the competitors' photo heroes. It still stays larger than H2 at every width.
- Ticks, uppercase card tags and numbered step circles are allowed here. Every tick must be literally true (hours, toll-free, rental length); no claims about owning trucks, local offices or reviews.
- Photos come from `assets/homepage/`. `ada-restroom.webp` does not show an accessible unit, so the ADA card uses the plan drawing.
- Card prices must match `scripts/lib/price-data.mjs` and the footnote must name the sources.

### Location pages use the same layout

The state pages and the `/location/` hub put `class="home home--state"` (or `home--hub`) on `<main>`, so they reuse every `.home-*` rule; the extra rules they need (breadcrumb in the hero, chips, price table, panel, related-state tiles, hub search) sit in the block after it in `styles.css`. The template is `scripts/generate-location-pages.mjs`.

State page order: photo hero with breadcrumb and "Call for {State} availability" → four unit cards → metro areas (only states listed in `metroAreas`) → three steps with a call button → planning photo split with the cities as chips → use tiles → prices table beside a permits panel → construction sanitation rules → FAQ → related states → red closing call band. Bands alternate white and tinted automatically (`bands()`), so a state without metro areas still alternates.

- Keep the SEO copy and headings (H1 "Porta Potty Rental in {State}", the prices-and-permits H2, the OSHA section, the FAQ) when restyling; Kansas, Tennessee and Iowa rank on page two with this text.
- The unit cards here are a copy of the homepage cards. Change both together.
- `validate-location-pages.mjs` requires at least seven tel links per state page: header, mobile menu, footer and sticky bar give four, and the hero, steps and closing band give three more.

### Service pages use the same layout

The four service pages and the `/service/` hub (`scripts/generate-service-pages.mjs`) put `class="home home--service"` (or `home--service-hub`) on `<main>`. The hero, unit cards, call buttons, breadcrumb, bands, tables, FAQ and closing band come from `scripts/lib/home-layout.mjs`, which the location generator uses too, so change those pieces there once.

Service page order: product hero (copy on the left, the unit photo on the right; the ADA page shows the plan drawing) → when it makes sense, with a features panel → use cards → price table (trailer only) → before delivery, photo with checklist → specification questions table → three steps with a call button → guides → FAQ → the other three unit cards → red closing call band. The hub is a photo hero → all four unit cards → steps → guides → closing band.

- Keep the titles, H1s, meta descriptions, FAQ answers and schema; only the layout changed.
- The hero image gets a matching preload: `prepare-assets.mjs` reads the sizes from the `home-hero__photo` or `home-hero__picture` image.

## Implementation rules

- Global typography tokens live in `:root` in `styles.css`.
- Fonts are self-hosted WOFF2 files in `assets/fonts/`, with `font-display: swap` in the shared CSS. Keep their license files. Avoid external font stylesheets and CSS `@import`.
- Headings must never skip a level. Footer headings use `<h2 class="footer-heading">`, not `<h4>`, so no page jumps h2 → h4.
- Shared header, footer, nav, icon, and font partials live in `scripts/lib/site.mjs`. Change chrome there, not in individual templates.
- Location pages are generated by `scripts/generate-location-pages.mjs`; do not edit generated state HTML manually.
- Blog guides are generated by `scripts/generate-blog-pages.mjs`; edit the `scripts/lib/blog-posts*.mjs` sources or `editorial-improvements.mjs`. Related guides are explicitly selected by topic.
- Every `<img>` gets intrinsic `width`/`height` from `scripts/add-image-dimensions.mjs` during generation. Do not hand-write dimensions.
- Service detail pages are generated by `scripts/generate-service-pages.mjs`; update the service data or template instead of editing generated service HTML manually.
- The +/− unit pickers no longer appear on any page. The call sheet survives only on the blog guides, and the sticky call-sheet chip falls back to `/blog/portable-toilet-rental-checklist/#call-sheet`.
- Every page except the homepage, the location pages and the service pages uses the catalogue system: a light page head (`pageHead` in `scripts/lib/catalogue.mjs`), hairline sections instead of card grids, one 4px radius, red reserved for calls, and the closing call sheet (`callSheet`). Unit labels and prices come from `scripts/lib/catalogue.mjs` and `scripts/lib/price-data.mjs`; the homepage copy in `index.html` must match them.
- The shared header and footer live in `scripts/lib/site.mjs`. The header phone button carries the live desk status; do not add a tagline strip above it.
- The call sheet is client-side only. It never sends data; keep it that way unless a real, disclosed intake process exists.
- Validate changes with `npm run validate` and `npm run build`.
- Check homepage, internal content pages, the location hub, and at least one state page at desktop and mobile widths.
