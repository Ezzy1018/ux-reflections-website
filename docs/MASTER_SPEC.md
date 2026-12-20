# UX Reflections® — Master Specification & Implementation Brief

Single source of truth for the brand, experience, engineering, SEO, conversion, and growth upgrade of **UX Reflections®**. Built to preserve the existing monochrome obsidian × 3D frosted-glass visual direction and Swiss neo-grotesque typography (`Archivo`, `Inter`, `IBM Plex Mono`).

---

## 1. Existing Website Audit (Baseline)

**Architecture:** Zero-build static HTML/CSS/JS site (`index.html`, `styles.css`, `app.js`, `robots.txt`, `sitemap.xml`). Deployable directly to Vercel, Netlify, or GitHub Pages.

### Strengths preserved
- Distinctive monochrome obsidian canvas (`#020203`), smoked glass cards, hairline translucent strokes, and crisp Swiss neo-grotesque type (`Archivo` display, `Inter` body/UI, `IBM Plex Mono` metadata).
- Zero-dependency interactive 3D WebGL frosted-glass oval raymarcher with 2D fallback and `visibilitychange` pause.
- Honest attribution policy (no invented testimonials, client logos, metrics, or team claims).
- Region-detected pricing (INR / EUR / USD) and clear scope ledger.
- Clean static architecture requiring zero bundler overhead.

### Issues identified & addressed in this upgrade
| Area | Baseline issue | Resolution |
| --- | --- | --- |
| Brand positioning | Hero & studio copy referenced "One pair of senior hands" and "The person who listens on day one pushes the final pixel" (individual freelancer tone). | Reframed to an independent digital experience studio: senior-led direct collaboration, zero account layers, no junior handoffs. |
| Information architecture | Single-page site only; no dedicated case-study, service, studio, insights, contact, legal, or 404 pages. | Added clean multi-page static architecture while preserving the full homepage experience and quick-inspect drawer. |
| Services & commercial | Pricing covered 3 scopes; roadmap defines 4 commercial categories (Product design, Website experiences, UX audits, Design engineering). | Added 4 dedicated service landing pages and updated homepage scope & capabilities architecture cleanly. |
| Lead capture | Contact dialog was `mailto:`-only with no validation, backend endpoint, budget/timeline capture, spam trap, or confirmation state. | Upgraded contact dialog + added `/contact.html`, validation, honeypot, configurable endpoint (`config.js`), optional WhatsApp/scheduling hooks, and optional Vercel serverless API (`api/enquiry.js`). |
| Accessibility | `prefers-reduced-motion` cleared `translate` instead of `transform` (leaving `.reveal` shifted 22px); Escape key left `body.is-locked` on mobile menu; mobile menu button lacked `aria-expanded`/`aria-controls`; drawer lacked `aria-labelledby`; `.mm-foot` selector missed mobile CTA; `--ivory-faint` contrast slightly tight on `#111115`. | Fixed all six defects and added `inert` handling, breadcrumb semantics, `aria-current="page"`, and improved keyboard focus rings. |
| Performance / WebGL | WebGL ran at full continuous loop even on small/low-core devices; lacked `webglcontextlost` fallback; `maxScroll` only refreshed on window resize. | Added mobile/low-core scaling & static frosted option, `webglcontextlost` 2D fallback, `ResizeObserver` for `maxScroll`, and clean caching headers in `vercel.json`. |
| SEO & social assets | Inline data-URI favicon only; no `og:image`, `twitter:image`, manifest, or `Organization`/`Service`/`BreadcrumbList` JSON-LD; single-URL `sitemap.xml`. | Generated `assets/favicon.svg`, `assets/logo-*.svg`, `assets/og-image.png`, `assets/apple-touch-icon.png`, `assets/social-avatar.png`, `site.webmanifest`, complete `sitemap.xml`, and rich JSON-LD across pages. |
| Responsive mobile | `compare-stage` padding (`58px` sides) squeezed narrow 320px screens; `footer-word` sizing near overflow edge. | Tightened mobile breakpoints from 320px to ultrawide desktop. |

---

## 2. Brand Positioning & Voice

**Positioning Statement:**
> UX Reflections is an independent digital experience studio shaping thoughtful products, intuitive interfaces, and distinctive digital experiences for ambitious businesses.

**Differentiation from generic agencies:**
- Senior product-UX judgment applied directly to every screen, flow, and line of code.
- Small, deliberate engagement model — no account layers, no junior handoffs, no committee bloat.
- Commercial clarity: outcome-led scopes, indicative pricing upfront, fixed proposals before work begins.
- Calm craft over gratuitous effects: every interaction serves storytelling, navigation, or feedback.

**Voice Principles:**
- Senior, thoughtful, confident, internationally accessible.
- Short, concrete sentences. Specific UX reasoning over generic studio adjectives.
- Honest attribution always — never fabricate team size, awards, metrics, or client endorsements.
- Studio pronoun consistency ("we", "the studio", "UX Reflections") rather than solo-freelancer phrasing.

---

## 3. Sitemap & Conversion Architecture

```text
/                                        Homepage (overview, work plates, clarity lab, capabilities, studio, scope, FAQ, finale)
/work/vayana-loan-origination.html       Case study — B2B lending UX & flow simplification (illustrative artifact)
/work/tata-motors-fleetverse.html        Case study — Enterprise fleet operations hierarchy (illustrative artifact)
/work/rediff-experience-review.html      Case study — Content discovery UX audit (illustrative artifact)
/services/product-design.html            Service — Product design for startups & product teams
/services/website-experiences.html       Service — Website experiences for founders & businesses
/services/ux-audits.html                 Service — UX audits for existing products & sites
/services/design-engineering.html        Service — Design engineering for digital product teams
/studio.html                             Studio ethos, approach, collaboration model, honesty policy
/insights/index.html                     Resources & insights hub
/insights/simplifying-multi-step-b2b-forms.html   Original UX breakdown article
/insights/ux-audit-checklist.html        Interactive UX audit checklist (lead magnet)
/contact.html                            Dedicated qualified enquiry page
/privacy.html                            Privacy policy
/terms.html                              Terms of service & engagement boundaries
/404.html                                Custom monochrome 404 page
```

**Planned future slot (awaiting user-supplied context):**
- `/work/e-dukaan-b2b-commerce.html` — Not created yet to avoid fabricating product details not present in the repository. Add once approved screenshots, context, and contribution notes are supplied.

**Conversion Journey:**
`Discovery (SEO / LinkedIn / Referral)` → `Relevant Service or Case Study` → `Qualified Enquiry (Dialog or /contact.html)` → `Email/API Delivery + Confirmation` → `Discovery Call → Proposal & SOW → Paid Project`

---

## 4. Design System (Preserved)

Style and typography are **locked** to the incumbent design system:
- **Canvas:** `#020203` (`--bg`), `#060608` (`--bg-2`)
- **Surfaces:** `#0a0a0d` (`--surface`), `#111115` (`--surface-2`), translucent smoked glass with hairline strokes
- **Ink:** `#f6f6f7` (`--ivory`), `rgba(240, 240, 244, 0.72)` (`--ivory-soft`), `rgba(226, 226, 232, 0.62)` (`--ivory-faint`, nudged for guaranteed AA contrast over glass)
- **Signal:** `#f4f4f6` (`--lime` alabaster primary pill)
- **Typography:** `Archivo` (`500`/`600`, ALL-CAPS display), `Inter` (`400`/`500`/`600`, body & UI), `IBM Plex Mono` (`400`/`500`, metadata & tabular figures)
- **Brand Assets:** `assets/favicon.svg`, `assets/logo-mark.svg`, `assets/logo-wordmark.svg`, `assets/logo-wordmark-dark.svg`, `assets/apple-touch-icon.png`, `assets/social-avatar.png`, `assets/og-image.png`

---

## 5. SEO Strategy & Launch Targets

| Intent | Target term | Mapped page |
| --- | --- | --- |
| Service | Product design studio | `/services/product-design.html` |
| Service | Website design studio | `/services/website-experiences.html` |
| Service | UX audit services | `/services/ux-audits.html` |
| Service | Design engineering studio | `/services/design-engineering.html` |
| Brand + Local | UX design agency India / UI UX design studio India | `/`, `/studio.html` |
| Industry | Fintech UX design / B2B lending UX | `/work/vayana-loan-origination.html` |
| Industry | Enterprise product design / fleet UX | `/work/tata-motors-fleetverse.html` |
| Educational | Multi-step B2B form UX | `/insights/simplifying-multi-step-b2b-forms.html` |
| Lead magnet | UX audit checklist | `/insights/ux-audit-checklist.html` |

**Core Web Vitals targets (p75 mobile & desktop):** LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1.
**Lighthouse targets:** Performance 90+ · Accessibility 95+ · SEO 95+ · Best Practices 95+.

---

## 6. Growth & Marketing Routine (Off-Site Actions)

These require external accounts and founder execution outside the codebase:
1. Purchase & connect primary branded domain (e.g., `uxreflections.studio`), then replace `https://ankit-digital-experience-studio.vercel.app` across HTML canonical/OG tags, `sitemap.xml`, `robots.txt`, and `config.js`.
2. Activate `hello@uxreflections.studio` inbox and configure `RESEND_API_KEY` + `CONTACT_TO_EMAIL` on Vercel (or plug a Formspree endpoint into `config.js`).
3. Add optional `whatsappNumber`, `schedulingUrl`, and `gaMeasurementId` in `config.js`.
4. Verify domain in Google Search Console and submit `sitemap.xml`.
5. Launch LinkedIn studio page with `assets/social-avatar.png` and publish 1 breakdown/teardown weekly drawn from the case studies and `/insights/`.
6. Build a focused list of 30–50 relevant startups/founders in India, UK, EU, Dubai, and US for thoughtful outbound notes referencing specific UX opportunities.
7. Gather real, permitted client screenshots/outcomes, testimonials, and `e-Dukaan` project details before replacing any illustrative artifact.

---

## 7. Master Checklist Status

### Done in codebase
- Studio positioning & voice (removed freelancer-centric phrasing)
- Brand assets, SVG logo variations, favicon, manifest, social avatar, and 1200×630 OG image
- Refined hero value proposition, navigation, mobile menu, responsive spacing, and accessibility fixes
- 3 full dedicated case-study pages (`Vayana`, `Fleetverse`, `Rediff`) with honest attribution & personal vs. team context
- 4 dedicated commercial service landing pages (`Product design`, `Website experiences`, `UX audits`, `Design engineering`)
- Dedicated `/studio.html`, `/contact.html`, `/insights/` hub + 2 original resources, `/privacy.html`, `/terms.html`, and `/404.html`
- Qualified enquiry form with validation, honeypot, confirmation/error states, region-aware budget ranges, `config.js`, and ready-to-enable `api/enquiry.js` Vercel function
- WebGL mobile optimization, `webglcontextlost` fallback, `ResizeObserver`, `reduced-motion` fix, `vercel.json` headers & clean URLs
- Complete multi-page `sitemap.xml`, `robots.txt`, canonical/OG/Twitter metadata, and JSON-LD structured data

### Requires user / external action
- Purchase & connect branded domain and swap preview URL in metadata/sitemap/robots/`config.js`
- Activate business email inbox (`hello@uxreflections.studio`) and set `RESEND_API_KEY` / `formEndpoint`
- Optionally set WhatsApp number, scheduling URL, and GA4 measurement ID in `config.js`
- Configure Google Search Console & submit sitemap
- Supply approved screenshots, verified metrics, testimonials (with permission), and `e-Dukaan` context
- Set up LinkedIn studio page, outbound prospecting list, capabilities deck, and monthly marketing review
