# Golden Reef Mining — Corporate Website

A multi-page, investor-grade corporate website for Golden Reef Mining (GRM), built with
Vite + React + TypeScript + React Router. All copy is transcribed (and lightly grammar-corrected)
from the client-supplied `.docx` files in [`docs/`](docs/) — no facts, figures, staff, or contact
details have been invented.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

Requires Node 18+.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/who-we-are` | Who We Are |
| `/operations` | Operations (What We Do) |
| `/sustainability` | Sustainability |
| `/community` | Corporate Social Responsibility |
| `/investors` | Investors |
| `/careers` | Careers |
| `/suppliers` | Our Suppliers |
| `/media` | Media & Insights |
| `/zimbabwe` | Zimbabwe Mining Sector |
| `/contact` | Contact |
| any other path | 404 Not Found |

This is a client-rendered single-page app using `react-router-dom`'s `BrowserRouter`, so refreshing
any of the above URLs directly must be served `index.html` by the host. The Vite dev server and
`vite preview` already do this. If you deploy the `dist/` output to a static host, make sure it
rewrites unknown paths to `index.html`:
- `npm run build` also copies `index.html` into a folder for every route (`dist/operations/index.html`,
  `dist/operations/ruia-mine-h1-2026/index.html`, …; routes are read from `src/App.tsx`). Every page URL
  is then a real file, so refreshes work even where the host can't rewrite URLs — e.g. Cloudways, where
  nginx serves the files directly. Upload the **whole** `dist/` contents, including these folders and
  the hidden `.htaccess`.
- `public/_redirects` (`/* /index.html 200`) is included for Netlify-style hosts.
- `public/.htaccess` is included for Apache-based hosts (e.g. Cloudways' PHP/Custom app stack) —
  it rewrites any path that isn't a real file or directory back to `index.html`.
- Vercel, S3/CloudFront, and plain Nginx hosts need their own equivalent SPA rewrite rule (Nginx:
  `try_files $uri /index.html;`).

## Navigation structure

Desktop nav: Who We Are · Operations · Sustainability · Investors · Careers · **More** (Community,
Suppliers, Media & Insights, Zimbabwe) · Contact button. The **More** menu is a keyboard-accessible
dropdown (click, Enter/Space to open, Escape to close, click-outside to close). On mobile it
flattens into one vertical list of all 9 links — no nested disclosure on small screens. The nav
data lives in one place: `src/data/navigation.ts` (`PRIMARY_NAV_ITEMS` / `MORE_NAV_ITEMS`), read by
the header, footer and mobile menu alike.

## Project structure

```
src/
  components/layout/   Header (More dropdown, logo chip), Footer, Layout (page shell + hash-scroll),
                        PageHero (internal-page hero band)
  components/ui/       Reveal (scroll animation), StatCounter, PlaceholderImage, SEO, TbaPanel,
                        MineralAccordion, SectionNav (anchor-link pills for long pages)
  data/                One typed content module per page, transcribed from docs/*.docx, plus
                        navigation.ts
  hooks/useReveal.ts    IntersectionObserver-based scroll reveal + prefers-reduced-motion
  pages/               One component per route, listed above
  styles/               tokens.css (design tokens) + globals.css (everything else)
docs/                  Source .docx files supplied by the client (reference only, not built)
public/                logo-full.png, logo-icon.png, favicon.png, _redirects
```

## Brand identity

The site was rebranded from an earlier red/triangular mark to the current gold-arc "G" mark (gold
arc, green tree, brown/black/gold geological strata) supplied as
`Golden-Reef-Mining-New-Logo.jpeg`. `public/logo-full.png` and `public/logo-icon.png` are direct
crops of that source file via `sips` — **no distortion, recoloring, or redrawing** — trimmed to
remove excess white margin. `public/favicon.png` is the icon crop, padded to a square and resized.

**Design tokens** (`src/styles/tokens.css`):

| Token | Value | Use |
| --- | --- | --- |
| `--brand-black` | `#090909` | Investment Case section, primary-button text |
| `--brand-charcoal` | `#171713` | Dark sections, body text |
| `--brand-gold` | `#D69A16` | Emphasis, active nav, primary CTAs, numbered facts |
| `--brand-gold-light` | `#F0BD42` | Hover states |
| `--brand-green` | `#39780D` | Decorative leaf-green accents |
| `--brand-green-dark` | `#1E5009` | Sustainability/community section backgrounds, link color |
| `--brand-earth` | `#4A250B` | Card eyebrows, footer column headers (restrained accent use) |
| `--brand-stone` | `#F3F0E8` | Footer background |
| `--brand-paper` | `#FBFAF7` | Page background, solid-header background |
| `--state-error` | `#B3261E` | **Scoped exception**: form validation errors only — the one place a red survives, since red-for-error is a near-universal usability convention with no safe equivalent in this palette |

Display serif: Cormorant Garamond · Body sans: Manrope (self-hosted via `@fontsource`, no external
font CDN).

**Header/logo contrast decision:** the logo's wordmark is solid black, which would be unreadable on
a dark or photographic background. Rather than redraw the logo, the header's pre-scroll state is a
translucent dark bar (not literally transparent) with the logo sitting inside a small light "paper"
chip — the artwork itself is never altered. Once scrolled, the header goes solid paper and the chip
drops away. The footer was changed from dark charcoal to a light "stone" section for the same
reason, which also serves the request that black sections not stack back-to-back down the page.

Animations (hero zoom, scroll reveals, hover zooms, gold nav underline, mobile menu, stat counters)
are plain CSS + one `IntersectionObserver` hook (`src/hooks/useReveal.ts`) — no animation library —
and all respect `prefers-reduced-motion`.

## Images — what to replace

**No real photography exists yet.** `public/images/` currently holds temporary, thematically-loose
stock photos (sourced from LoremFlickr, a free/CC placeholder-image service) purely so the layout
can be previewed with real photographic content instead of gradient boxes. **These are not final —
delete/replace every file in `public/images/` before launch.** If a file is missing (e.g. once you
delete the dummy set), `<PlaceholderImage>` automatically falls back to the on-brand gradient panel
with a dashed label showing the expected filename, so nothing ever renders broken.

To swap a dummy in for the real photo: drop it into `public/images/` using the exact filename
below (overwriting the dummy). No code changes needed — `<PlaceholderImage>` already points at
`/images/<filename>` for every slot.

| Expected filename | Used on | Subject |
| --- | --- | --- |
| `home-hero-open-pit.jpg` | Home | Wide aerial/open-pit hero shot |
| `who-we-are-hero.jpg` | Who We Are | Leadership/workforce on site |
| `operations-hero.jpg` | Operations | Engineers inspecting equipment |
| `operations-ruia-gold-prospect.jpg` | Operations, Home | Ruia Gold Prospect |
| `operations-shashi-mine.jpg` | Operations, Home | Shashi Mine |
| `operations-felixburg-welcome-mine.jpg` | Operations, Home | Felixburg / Welcome Mine |
| `operations-blacksands-resources.jpg` | Operations, Home | Blacksands Resources |
| `leadership-thomas-gono.jpg` | Operations | Portrait — Thomas Gono, CEO |
| `leadership-aubrey-kaseke.jpg` | Operations | Portrait — Aubrey Kaseke, Corporate Services Director |
| `sustainability-hero.jpg` | Sustainability | Rehabilitated land / tree planting |
| `investors-hero.jpg` | Investors | Investor/management review on site |
| `media-hero.jpg` | Media & Insights | Press or stakeholder briefing |
| `careers-hero.jpg` | Careers | Employees at work |
| `suppliers-hero.jpg` | Suppliers | Supplier delivery on site |
| `community-hero.jpg` | Community | Community CSR project |
| `community-guaranteeing-the-good-health-of-communities.jpg` | Community | Tsakare Clinic donation |
| `community-road-maintenance.jpg` | Community | Mt Darwin road maintenance |
| `community-rural-electrification.jpg` | Community | Rural electrification / transformer |
| `zimbabwe-hero.jpg` | Zimbabwe | Great Dyke / Zimbabwean landscape |
| `contact-hero.jpg` | Contact | Office or site reception |

## Content still to be confirmed by the client

These sections are explicitly marked `TBA` in the source `.docx` files and are rendered as honest
"Coming Soon" placeholders rather than invented content:

- **Media & Insights** — Gallery, Reports & Presentations, Metals & Mineral Price Index
- **Careers** — Meet Our People

The **Contact** page and the footer's contact links render "To be confirmed" for physical address,
phone and email, because none were supplied in the source documents — these must be added once the
client provides them.

### Content review note — Investors page

The US$50 million capital figure, 150kg/month gold output target, and Victoria Falls Stock Exchange
listing plans on `/investors` (and the Home page's Investment Case section) are presented as
**Golden Reef Mining's own stated ambitions from the supplied company material — not independently
verified or confirmed as current.** A visible note to this effect is shown directly under those
figures on both pages. Reconfirm with the company before quoting these numbers externally or
treating them as up to date.

## Contact form

The form on `/contact` (`src/pages/Contact.tsx`) is intentionally **front-end only**. It validates
name/email/message client-side and, on success, explicitly tells the user nothing was actually
sent (no misleading "your message has been delivered" language). The integration point is clearly
marked in code:

```ts
// TODO: wire this up to an email service, CRM or API once the client confirms
// which destination should receive enquiries.
```

Ask the client which destination (email address, CRM, or API endpoint) should receive enquiries
before wiring this up.

## Known limitation

This is a client-rendered SPA (no server-side rendering/prerendering). Per-route `<title>` and meta
description update correctly for users and most crawlers via `src/components/ui/SEO.tsx`, but
social-preview crawlers that don't execute JavaScript will only ever see the static Open Graph tags
in `index.html` (i.e. the homepage's, now using `logo-full.png`). If per-route social previews
become important, the fix is prerendering or SSR — out of scope for this build.

## Changelog — new-logo rebrand

- Replaced the red/triangular logo and red-led palette everywhere (header, footer, favicon, OG
  image, placeholder imagery) with the new gold-arc "G" mark and a black/gold/green/earth palette.
  Confirmed via full-project grep that no old hex values or old logo references remain.
- Restructured desktop navigation into 5 primary links + a "More" dropdown (Community, Suppliers,
  Media & Insights, Zimbabwe); mobile nav stays a flat list of all 9.
- Rebuilt the homepage into a 10-part flow (hero → company intro/pull-quote → numbered key facts →
  horizontal operations asset list → responsible mining → investment case → people & partnerships →
  media teaser → enquiry CTA grid → footer), deliberately varying layout per section.
- Added `SectionNav` anchor-link navigation to the longer internal pages (Who We Are,
  Sustainability, Careers) and cross-links between Sustainability ↔ Community ↔ Suppliers.
- Added the Investors content-review note and a grounded "Risks & Responsible-Development
  Commitments" section.
- Rewrote the Contact success message so it cannot be read as confirming delivery.
- Fixed two bugs caught during visual QA: a heading-color specificity bug that made the Investment
  Case headline invisible on its black background, and a `backdrop-filter`-on-fixed-header bug that
  collapsed the mobile menu to ~80px tall (removing `backdrop-filter` from the header's transition
  list, since animating it created a temporary CSS containing block for the fixed-position mobile
  nav, in Chromium and other browsers implementing the spec correctly).
