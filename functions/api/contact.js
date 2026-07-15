// Cloudflare Pages Function for contact form handling
// TODO: Replace email sending with actual Resend API or email service

export async function onRequest(context) {
  if (context.request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }

  try {
    const formData = await context.request.formData();
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      business: formData.get('business'),
      phone: formData.get('phone'),
      biggestTimewaster: formData.get('biggest-timewaster'),
      timestamp: new Date().toISOString()
    };

    // Validate required fields
    if (!data.name || !data.email || !data.biggestTimewaster) {
      return new Response('Missing required fields', { status: 400 });
    }

    // TODO: Replace this stub with actual email service
    console.log('Contact form submission received:', data);

    // For now, we're stubbing email delivery
    // In production, integrate with:
    // - Resend API
    // - SendGrid
    // - AWS SES
    // - Or your preferred email service

    // Mock success response
    await context.env.DB.prepare(
      'INSERT INTO contact_submissions (name, email, business, phone, message, submitted_at) VALUES (?, ?, ?, ?, ?, ?)'
    ).bind(data.name, data.email, data.business, data.phone, data.biggestTimewaster, data.timestamp).run();

    // Respond with success
    return new Response(JSON.stringify({
      success: true,
      message: 'Thank you for your submission. We will contact you within 2 business hours.'
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return new Response('An error occurred. Please try again.', { status: 500 });
  }
}
