export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Email service is not configured.' });
  }

  const { service, date, time, name, phone, email } = req.body || {};
  if (!service || !date || !time || !name || !phone) {
    return res.status(400).json({ error: 'Please provide all required booking details.' });
  }

  const normalizedEmail = typeof email === 'string' && email.includes('@') ? email.trim() : null;
  const text = [
    'New booking request from the Blossoms Massage Spa website',
    '',
    `Service: ${service}`,
    `Date: ${date}`,
    `Time: ${time}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Customer email: ${normalizedEmail || 'Not provided'}`
  ].join('\n');

  const payload = {
    from: 'Blossoms Massage Spa <hello@blossomsmassagespa.co.ke>',
    to: ['Blossomsmassagespakenya@gmail.com'],
    subject: `Booking Request - ${service} - ${date}`,
    text
  };
  if (normalizedEmail) payload.reply_to = normalizedEmail;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      return res.status(response.status).json({ error: data.message || 'Resend rejected the email.' });
    }
    return res.status(200).json({ ok: true, id: data.id });
  } catch (error) {
    console.error('Resend error:', error);
    return res.status(500).json({ error: 'Email service is temporarily unavailable.' });
  }
}
