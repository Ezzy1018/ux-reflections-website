# UX Reflections® website

A responsive, zero-build static HTML/CSS/JavaScript studio website with dedicated case studies, service landing pages, insights, legal pages, and an optional Vercel serverless enquiry endpoint.

## Run locally
Serve the folder locally (e.g. `python3 -m http.server 8000`) and open `http://localhost:8000`.

## Master specification
See [`docs/MASTER_SPEC.md`](docs/MASTER_SPEC.md) for the complete brand positioning, site architecture, SEO mapping, audit summary, and launch checklist.

## Launch activation checklist
1. **Domain & canonical URLs:** After connecting your custom domain (e.g. `uxreflections.studio`), update `https://ankit-digital-experience-studio.vercel.app` in all HTML canonical/OG tags, `sitemap.xml`, `robots.txt`, and `config.js`.
2. **Email & enquiry backend:** Confirm `hello@uxreflections.studio`. To enable direct form submission instead of the `mailto:` / Copy brief fallback:
   - On **Vercel**: add `RESEND_API_KEY` and `CONTACT_TO_EMAIL` (and optional `CONTACT_FROM_EMAIL`) environment variables, then set `formEndpoint: '/api/enquiry'` in `config.js`.
   - Or paste any Formspree/CRM POST endpoint into `config.js`.
3. **Optional channels & analytics:** Set `whatsappNumber`, `schedulingUrl`, and `gaMeasurementId` in `config.js` (empty strings hide optional links cleanly).
4. **Portfolio updates:** Replace illustrative artifacts with approved screenshots, verified metrics, testimonials, and `e-Dukaan` context once ready.
5. **Commercial review:** Confirm indicative pricing, turnaround ranges, privacy policy, and terms before publishing.
