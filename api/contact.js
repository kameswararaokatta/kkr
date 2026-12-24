import {
  checkRateLimit,
  sendContactEmails,
  validateContactPayload,
} from '../lib/contactMailer.js';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const ip =
    typeof forwarded === 'string' && forwarded.length > 0
      ? forwarded.split(',')[0].trim()
      : req.socket?.remoteAddress || 'unknown';

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return res.status(429).json({
      ok: false,
      error: `Too many messages sent. Please wait ${rate.retryAfterSec} seconds before trying again.`,
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON request body.' });
    }
  }

  const validation = validateContactPayload(body);
  if (!validation.ok) {
    return res.status(validation.status).json({ ok: false, error: validation.error });
  }

  try {
    const result = await sendContactEmails(validation.data);
    return res.status(200).json({
      ok: true,
      autoReplySent: result.autoReplySent,
      message: result.autoReplySent
        ? 'Message sent! A confirmation thank-you email has been sent to your inbox.'
        : 'Message sent! I received your note, though the automatic reply could not be delivered.',
    });
  } catch (err) {
    console.error('[api/contact-error]', err instanceof Error ? err.message : err);
    return res.status(502).json({
      ok: false,
      error:
        'Unable to send email right now. Please try again shortly or email kameswararaokatta@gmail.com directly.',
    });
  }
}
