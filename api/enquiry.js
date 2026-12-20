/* ==========================================================================
   Optional Vercel Serverless Function: POST /api/enquiry
   Activate by setting RESEND_API_KEY and CONTACT_TO_EMAIL in Vercel env vars,
   then setting formEndpoint: '/api/enquiry' in config.js.
   Optional: CONTACT_FROM_EMAIL (defaults to 'UX Reflections <hello@uxreflections.studio>').
   ========================================================================== */

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: 'Invalid JSON payload' });
    }
  }
  body = body || {};

  // Honeypot spam trap
  if (String(body.website || '').trim()) {
    return res.status(200).json({ ok: true });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 180);
  const company = String(body.company || '').trim().slice(0, 200);
  const plan = String(body.plan || 'General enquiry').trim().slice(0, 100);
  const budget = String(body.budget || 'Not specified').trim().slice(0, 80);
  const timeline = String(body.timeline || 'Not specified').trim().slice(0, 80);
  const currency = String(body.currency || 'USD').trim().slice(0, 10);
  const message = String(body.message || '').trim().slice(0, 4000);
  const page = String(body.page || '').trim().slice(0, 300);

  if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return res.status(400).json({ error: 'Name, valid email, and brief context are required.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || 'hello@uxreflections.studio';
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'UX Reflections <hello@uxreflections.studio>';

  if (!apiKey) {
    return res.status(503).json({
      error: 'Email provider not configured. Set RESEND_API_KEY and CONTACT_TO_EMAIL in environment variables.'
    });
  }

  const text = [
    `New project enquiry — ${plan}`,
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    company ? `Company / URL: ${company}` : null,
    `Service / scope: ${plan}`,
    `Budget (${currency}): ${budget}`,
    `Timeline: ${timeline}`,
    page ? `Submitted from: ${page}` : null,
    '',
    'Context:',
    message
  ].filter((line) => line !== null).join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `UX Reflections enquiry — ${plan} (${name})`,
        text
      })
    });

    if (!response.ok) {
      return res.status(502).json({ error: 'Upstream email delivery failed.' });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Unable to send email right now.' });
  }
};
