// Cloudflare Pages Function for the contact form.
// Needs RESEND_API_KEY, NOTIFY_EMAIL and FROM_EMAIL (an address on a domain verified in Resend).
// Optional: NOTIFY_BCC_EMAIL, a SUBMISSIONS_KV binding for 90-day backups, and Turnstile
// (PUBLIC_TURNSTILE_SITE_KEY + TURNSTILE_SECRET_KEY, enforced only when both are set).

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

const THANKS = 'Thank you. We have your message and will reply by email, usually within two business days.';
const clip = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let form;
  try {
    form = await request.formData();
  } catch {
    return json({ error: 'We could not read that form. Please try again.' }, 400);
  }

  // Bots: a filled honeypot, or a form sent within 3 seconds of loading. Answer as if it worked.
  const startedAt = Number(form.get('form_ts'));
  if (clip(form.get('website'), 200) || (startedAt && Date.now() - startedAt < 3000)) {
    return json({ success: true, message: THANKS });
  }

  const lead = {
    id: crypto.randomUUID(),
    name: clip(form.get('name'), 200).replace(/[\r\n]+/g, ' '),
    email: clip(form.get('email'), 200),
    business: clip(form.get('business'), 200) || 'Not provided',
    phone: clip(form.get('phone'), 50) || 'Not provided',
    message: clip(form.get('biggest-timewaster'), 5000),
    timestamp: new Date().toISOString(),
    userAgent: request.headers.get('user-agent'),
    ipCountry: request.cf?.country || 'Unknown',
  };
  if (!lead.name || !lead.email || !lead.message) return json({ error: 'Please fill in your name, email and message.' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return json({ error: 'Please check your email address.' }, 400);

  if (env.PUBLIC_TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY) {
    const token = form.get('cf-turnstile-response');
    if (!token || !(await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY))) {
      return json({ error: 'The spam check did not pass. Please try again.' }, 400);
    }
  }

  let saved = false;
  if (env.SUBMISSIONS_KV) {
    try {
      await env.SUBMISSIONS_KV.put(`submission:${lead.id}`, JSON.stringify(lead), { expirationTtl: 7776000 });
      saved = true;
    } catch (err) {
      console.error('KV backup failed', err);
    }
  }

  const sent = await sendEmail(lead, env);
  // Only say thank you when the message actually reached us somewhere.
  if (!sent && !saved) return json({ error: 'Your message did not go through. Please try again in a few minutes.' }, 502);
  return json({ success: true, message: THANKS, id: lead.id });
}

async function verifyTurnstile(token, secret) {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
    });
    return (await res.json()).success === true;
  } catch (err) {
    console.error('Turnstile check failed', err);
    return false;
  }
}

async function sendEmail(lead, env) {
  const missing = ['RESEND_API_KEY', 'NOTIFY_EMAIL', 'FROM_EMAIL'].filter((k) => !env[k]);
  if (missing.length) {
    console.error('Contact email not configured, missing:', missing.join(', '));
    return false;
  }
  const text = [
    'New AI audit request from nanaimoai.com', '',
    `Name: ${lead.name}`, `Email: ${lead.email}`, `Business: ${lead.business}`, `Phone: ${lead.phone}`, '',
    'Biggest time-waster:', lead.message, '',
    `Sent: ${lead.timestamp}`, `Country: ${lead.ipCountry}`, `ID: ${lead.id}`,
  ].join('\n');
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: `NanaimoAI website <${env.FROM_EMAIL}>`,
        to: env.NOTIFY_EMAIL,
        ...(env.NOTIFY_BCC_EMAIL && { bcc: env.NOTIFY_BCC_EMAIL }),
        reply_to: lead.email,
        subject: `New AI audit request from ${lead.name}`,
        text,
        html: `<pre style="font:inherit;white-space:pre-wrap">${escapeHtml(text)}</pre>`,
      }),
    });
    if (!res.ok) console.error('Resend refused the email', res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error('Resend request failed', err);
    return false;
  }
}
