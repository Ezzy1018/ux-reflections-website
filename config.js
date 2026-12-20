/* ==========================================================================
   UX Reflections® — Launch Configuration
   Update these values once your custom domain, backend endpoint, WhatsApp
   number, scheduling URL, and GA4 measurement ID are ready. Empty strings
   keep optional channels cleanly hidden (never showing broken placeholders).
   ========================================================================== */

window.UXR_CONFIG = Object.freeze({
  studioName: 'UX Reflections',
  email: 'hello@uxreflections.studio',
  // Set to '/api/enquiry' when deploying with the included Vercel function
  // (requires RESEND_API_KEY and CONTACT_TO_EMAIL env vars) or a Formspree URL.
  formEndpoint: '',
  // Optional India-friendly WhatsApp number in international digits only (e.g. '9198XXXXXXXX').
  whatsappNumber: '',
  // Optional discovery-call booking URL (e.g. 'https://cal.com/uxreflections/discovery').
  schedulingUrl: '',
  // Optional Google Analytics 4 measurement ID (e.g. 'G-XXXXXXXXXX').
  gaMeasurementId: '',
  // Primary site URL (update canonical/OG tags + sitemap.xml + robots.txt when switching domain).
  siteUrl: 'https://ankit-digital-experience-studio.vercel.app'
});
