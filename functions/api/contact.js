// Cloudflare Pages Function for contact form handling
// Uses Resend for email delivery, Turnstile for CAPTCHA, KV for backup logging

export async function onRequest(context) {
  if (context.request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  try {
    const formData = await context.request.formData();

    // Extract form data
    const name = formData.get('name')?.trim();
    const email = formData.get('email')?.trim();
    const business = formData.get('business')?.trim();
    const phone = formData.get('phone')?.trim();
    const biggestTimewaster = formData.get('biggest-timewaster')?.trim();
    const honeypot = formData.get('website')?.trim(); // Honeypot field
    const turnstileToken = formData.get('cf-turnstile-response');

    // Timestamp
    const timestamp = new Date().toISOString();
    const submissionId = crypto.randomUUID();

    // 1. Server-side validation
    if (!name || !email || !biggestTimewaster) {
      return new Response(JSON.stringify({
        error: 'Missing required fields',
        code: 'VALIDATION_ERROR'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // Basic email validation
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      return new Response(JSON.stringify({
        error: 'Invalid email address',
        code: 'INVALID_EMAIL'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 2. Honeypot check (if filled, it's a bot)
    if (honeypot) {
      console.warn('Honeypot triggered for submission', submissionId);
      // Return success to the bot to discourage retry, but don't process
      return new Response(JSON.stringify({
        success: true,
        message: 'Thank you for your submission. We will contact you within 2 business hours.'
      }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 3. Turnstile verification
    if (!turnstileToken) {
      return new Response(JSON.stringify({
        error: 'CAPTCHA validation failed',
        code: 'TURNSTILE_MISSING'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const turnstileVerification = await verifyTurnstile(turnstileToken, context.env);
    if (!turnstileVerification.success) {
      console.warn('Turnstile verification failed:', turnstileVerification);
      return new Response(JSON.stringify({
        error: 'CAPTCHA validation failed. Please try again.',
        code: 'TURNSTILE_FAILED'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 4. Prepare submission data
    const submissionData = {
      id: submissionId,
      name,
      email,
      business: business || 'Not provided',
      phone: phone || 'Not provided',
      message: biggestTimewaster,
      timestamp,
      userAgent: context.request.headers.get('user-agent'),
      ipCountry: context.request.cf?.country || 'Unknown'
    };

    // 5. Save to KV (backup, never lost)
    try {
      await context.env.SUBMISSIONS_KV.put(
        `submission:${submissionId}`,
        JSON.stringify(submissionData),
        { expirationTtl: 7776000 } // 90 days
      );
    } catch (kvError) {
      console.error('KV backup failed:', kvError);
      // Continue anyway - email is primary, KV is backup
    }

    // 6. Send email via Resend
    const emailSent = await sendEmailViaResend(submissionData, context.env);

    if (!emailSent) {
      console.error('Email delivery failed for submission', submissionId);
      // Email failed, but we have KV backup - still return success and log for manual follow-up
      return new Response(JSON.stringify({
        success: false,
        message: 'We received your submission but had a temporary email issue. We will contact you shortly.',
        id: submissionId
      }), {
        status: 202, // Accepted but not fully processed
        headers: { 'Content-Type': 'application/json' }
      });
    }

    // 7. Success response
    return new Response(JSON.stringify({
      success: true,
      message: 'Thank you for your submission. We will contact you within 2 business hours.',
      id: submissionId
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return new Response(JSON.stringify({
      error: 'An error occurred. Please try again.',
      code: 'SERVER_ERROR'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}

// Verify Turnstile token with Cloudflare
async function verifyTurnstile(token, env) {
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        secret: env.TURNSTILE_SECRET_KEY,
        response: token
      })
    });

    const data = await response.json();
    return { success: data.success };
  } catch (error) {
    console.error('Turnstile verification error:', error);
    return { success: false };
  }
}

// Send email via Resend API
async function sendEmailViaResend(submissionData, env) {
  if (!env.RESEND_API_KEY) {
    console.warn('RESEND_API_KEY not configured');
    return false;
  }

  const notifyEmail = env.NOTIFY_EMAIL;
  if (!notifyEmail) {
    console.warn('NOTIFY_EMAIL not configured');
    return false;
  }
  const bccEmail = env.NOTIFY_BCC_EMAIL; // Optional second address

  const emailBody = `
New AI Audit Request

Name: ${submissionData.name}
Email: ${submissionData.email}
Business: ${submissionData.business}
Phone: ${submissionData.phone}
Submission ID: ${submissionData.id}

Biggest Operational Challenge:
${submissionData.message}

---
Submitted: ${submissionData.timestamp}
Location: ${submissionData.ipCountry}
  `.trim();

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'leads@nanaimoai.com',
        to: notifyEmail,
        ...(bccEmail && { bcc: bccEmail }),
        subject: `New AI Audit Request from ${submissionData.name}`,
        text: emailBody,
        html: `<pre>${emailBody}</pre>`,
        headers: {
          'X-Submission-ID': submissionData.id
        }
      })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Resend API error:', error);
      return false;
    }

    console.log('Email sent successfully for submission', submissionData.id);
    return true;
  } catch (error) {
    console.error('Email send error:', error);
    return false;
  }
}
