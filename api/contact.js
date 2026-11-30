export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end();
  }
  if (!['https://www.therestplace.com', 'https://therestplace.com', 'https://therestplace-react.vercel.app'].includes(req.headers.origin)) return res.status(403).end();
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  const fields = ['First', 'Last', 'Email', 'Comment or Message'];
  const [first, last, email, message] = fields.map(key => typeof req.body?.[key] === 'string' ? req.body[key].trim() : '');
  if (!first || !last || first.length > 100 || last.length > 100 || /[\r\n]/.test(first + last) ||
      email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) || message.length > 10000) return res.status(400).end();
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.the_rest_place_resend, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'The Rest Place <website@therestplace.com>',
        to: ['info@derruheblatzmotel.com'],
        bcc: ['ricardo@sepub.com'],
        reply_to: email,
        subject: 'Website contact – ' + first + ' ' + last,
        text: 'Name: ' + first + ' ' + last + '\nEmail: ' + email + '\n\n' + message
      })
    });
    const result = await response.json();
    if (!response.ok || !result.id) {
      console.error('Contact notification rejected', response.status, result.name);
      return res.status(502).end();
    }
    console.info('Contact notification accepted', result.id);
    return res.status(200).json({ sent: true });
  } catch {
    return res.status(502).end();
  }
}
