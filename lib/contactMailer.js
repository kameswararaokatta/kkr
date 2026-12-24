import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]{1,64}@[^\s@]{1,253}\.[^\s@]{2,63}$/;
const HEADER_CONTROL_REGEX = /[\r\n\0]/g;

const PORTFOLIO = {
  ownerName: 'Katta Lakshmi Kameswara Rao',
  title: 'IoT & Embedded Systems Developer | STM32 | ESP32 | Raspberry Pi | PCB Design | Arduino | Linux',
  location: 'Machilipatnam, India',
  email: 'kameswararaokatta@gmail.com',
  linkedin: 'https://www.linkedin.com/in/lakshmi-kameswara-rao-katta-2b780b2a0/',
  github: 'https://github.com/kameswararaokatta',
};

// Sliding-window in-memory IP rate limiter (5 submissions / 15 minutes per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map();

export function checkRateLimit(ip) {
  const key = ip || 'unknown';
  const now = Date.now();
  const timestamps = (rateBuckets.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - timestamps[0])) / 1000);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  rateBuckets.set(key, timestamps);

  // Periodic cleanup to keep memory bounded
  if (rateBuckets.size > 500) {
    for (const [k, vals] of rateBuckets.entries()) {
      const fresh = vals.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length === 0) rateBuckets.delete(k);
      else rateBuckets.set(k, fresh);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function cleanHeader(value, maxLen = 200) {
  return String(value ?? '')
    .replace(HEADER_CONTROL_REGEX, ' ')
    .trim()
    .slice(0, maxLen);
}

export function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { ok: false, status: 400, error: 'Invalid request payload.' };
  }

  // Honeypot spam trap — bots fill hidden fields; reject cleanly with 400-safe message
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { ok: false, status: 400, error: 'Spam check failed. Submission rejected.' };
  }

  // Subtle timing check (reject impossibly fast automated posts under 1.2s)
  if (body.formLoadedAt !== undefined && body.formLoadedAt !== null) {
    const loadedAt = Number(body.formLoadedAt);
    if (Number.isFinite(loadedAt) && loadedAt > 0) {
      const elapsed = Date.now() - loadedAt;
      if (elapsed >= 0 && elapsed < 1200) {
        return {
          ok: false,
          status: 429,
          error: 'Please take a moment to complete the form before submitting.',
        };
      }
    }
  }

  const name = cleanHeader(body.name, 100);
  const email = cleanHeader(body.email, 254).toLowerCase();
  const subject = cleanHeader(body.subject, 160);
  const message = String(body.message ?? '').replace(/\r\n/g, '\n').replace(/\0/g, '').trim();

  if (name.length < 2) {
    return { ok: false, status: 400, error: 'Please enter your name (at least 2 characters).' };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { ok: false, status: 400, error: 'Please enter a valid email address.' };
  }
  if (subject.length < 3) {
    return { ok: false, status: 400, error: 'Please enter a subject (at least 3 characters).' };
  }
  if (message.length < 10) {
    return {
      ok: false,
      status: 400,
      error: 'Please write a message (at least 10 characters).',
    };
  }
  if (message.length > 5000) {
    return { ok: false, status: 400, error: 'Message is too long (max 5,000 characters).' };
  }

  return {
    ok: true,
    data: { name, email, subject, message },
  };
}

function formatSubmissionTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      dateStyle: 'full',
      timeStyle: 'short',
      timeZone: 'Asia/Kolkata',
    }).format(date) + ' IST';
  } catch {
    return date.toUTCString();
  }
}

export function buildOwnerNotificationEmail({ name, email, subject, message, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');
  const safeTime = escapeHtml(submittedAt);
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
    `Re: ${subject}`
  )}`;

  const text = [
    `New portfolio contact submission`,
    `--------------------------------`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    `Submitted: ${submittedAt}`,
    ``,
    `Message:`,
    message,
    ``,
    `Reply directly to: ${email}`,
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Inquiry</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f2f8f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,Arial,sans-serif;color:#172b28;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f2f8f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #d9efe5;box-shadow:0 12px 32px -18px rgba(23,43,40,0.18);">
            <!-- Top Accent Bar -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#39c99a 0%,#148f68 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:32px 32px 20px 32px;border-bottom:1px solid #edf5f1;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td>
                      <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#e8f8f1;color:#0f7e5b;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
                        New Portfolio Inquiry
                      </span>
                      <h1 style="margin:14px 0 6px 0;font-size:22px;line-height:1.25;font-weight:700;color:#172b28;letter-spacing:-0.02em;">
                        ${safeSubject}
                      </h1>
                      <p style="margin:0;font-size:13px;color:#667a74;">
                        Received on ${safeTime}
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Visitor Info -->
            <tr>
              <td style="padding:24px 32px 8px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fcfa;border:1px solid #e1f2ea;border-radius:12px;">
                  <tr>
                    <td style="padding:16px 20px;border-bottom:1px solid #e1f2ea;">
                      <span style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6e837c;">Visitor Name</span>
                      <span style="display:block;margin-top:4px;font-size:15px;font-weight:600;color:#172b28;">${safeName}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:16px 20px;">
                      <span style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6e837c;">Visitor Email</span>
                      <a href="mailto:${safeEmail}" style="display:inline-block;margin-top:4px;font-size:15px;font-weight:600;color:#0f7e5b;text-decoration:none;">${safeEmail}</a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Message Body -->
            <tr>
              <td style="padding:20px 32px 12px 32px;">
                <span style="display:block;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6e837c;margin-bottom:10px;">
                  Full Message
                </span>
                <div style="padding:18px 20px;background-color:#ffffff;border:1px solid #e5efe9;border-left:3px solid #39c99a;border-radius:8px;font-size:15px;line-height:1.7;color:#243834;">
                  ${safeMessage}
                </div>
              </td>
            </tr>

            <!-- CTA Reply Button -->
            <tr>
              <td style="padding:20px 32px 32px 32px;">
                <a href="${replyHref}" style="display:inline-block;padding:13px 26px;border-radius:999px;background-color:#172b28;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;letter-spacing:0.01em;">
                  Reply to ${safeName} &rarr;
                </a>
                <p style="margin:14px 0 0 0;font-size:12px;color:#71817c;">
                  Or hit <strong>Reply</strong> directly in your inbox &mdash; <code>Reply-To</code> is set to ${safeEmail}.
                </p>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;background-color:#f8fcfa;border-top:1px solid #e8f2ec;font-size:12px;color:#71817c;">
                Sent automatically from the portfolio contact form of <strong style="color:#172b28;">${escapeHtml(PORTFOLIO.ownerName)}</strong>.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: `[Portfolio Inquiry] ${subject} — ${name}`,
    text,
    html,
  };
}

export function buildVisitorAutoReplyEmail({ name, subject, submittedAt }) {
  const safeName = escapeHtml(name);
  const safeSubject = escapeHtml(subject);
  const safeTime = escapeHtml(submittedAt);

  const text = [
    `Hi ${name},`,
    ``,
    `Thank you for reaching out through my portfolio website!`,
    `This email confirms that I have received your message regarding:`,
    `"${subject}"`,
    `Submitted: ${submittedAt}`,
    ``,
    `I review every inquiry personally and will get back to you as soon as possible.`,
    ``,
    `Best regards,`,
    `${PORTFOLIO.ownerName}`,
    `${PORTFOLIO.title}`,
    `${PORTFOLIO.location}`,
    `Email: ${PORTFOLIO.email}`,
    `LinkedIn: ${PORTFOLIO.linkedin}`,
    `GitHub: ${PORTFOLIO.github}`,
  ].join('\n');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank You for Reaching Out</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f2f8f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,Arial,sans-serif;color:#172b28;-webkit-font-smoothing:antialiased;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f2f8f5;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #d9efe5;box-shadow:0 12px 32px -18px rgba(23,43,40,0.18);">
            <!-- Top Accent Bar -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#39c99a 0%,#148f68 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td style="padding:32px 32px 20px 32px;">
                <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#e8f8f1;color:#0f7e5b;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;">
                  Message Received
                </span>
                <h1 style="margin:16px 0 10px 0;font-size:24px;line-height:1.25;font-weight:700;color:#172b28;letter-spacing:-0.02em;">
                  Thank you for reaching out, ${safeName}.
                </h1>
                <p style="margin:0;font-size:15px;line-height:1.7;color:#4a5d58;">
                  Your message has been safely delivered to my inbox. I appreciate you taking the time to connect and will get back to you personally as soon as possible.
                </p>
              </td>
            </tr>

            <!-- Confirmation Box -->
            <tr>
              <td style="padding:4px 32px 24px 32px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f8fcfa;border:1px solid #e1f2ea;border-radius:12px;">
                  <tr>
                    <td style="padding:18px 20px;border-bottom:1px solid #e1f2ea;">
                      <span style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6e837c;">Subject Received</span>
                      <span style="display:block;margin-top:4px;font-size:15px;font-weight:600;color:#172b28;">${safeSubject}</span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 20px;">
                      <span style="display:block;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#6e837c;">Submitted On</span>
                      <span style="display:block;margin-top:4px;font-size:13px;color:#4a5d58;">${safeTime}</span>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Signature / Branding -->
            <tr>
              <td style="padding:0 32px 32px 32px;">
                <p style="margin:0 0 18px 0;font-size:14px;line-height:1.65;color:#4a5d58;">
                  Warm regards,<br />
                  <strong style="color:#172b28;font-size:15px;">${escapeHtml(PORTFOLIO.ownerName)}</strong><br />
                  <span style="color:#0f7e5b;font-weight:600;">${escapeHtml(PORTFOLIO.title)}</span><br />
                  <span style="color:#71817c;font-size:13px;">${escapeHtml(PORTFOLIO.location)}</span>
                </p>

                <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="${PORTFOLIO.linkedin}" style="display:inline-block;padding:9px 16px;border-radius:999px;background-color:#e8f8f1;color:#0f7e5b;font-size:12px;font-weight:600;text-decoration:none;">
                        LinkedIn
                      </a>
                    </td>
                    <td style="padding-right:10px;">
                      <a href="${PORTFOLIO.github}" style="display:inline-block;padding:9px 16px;border-radius:999px;background-color:#e8f8f1;color:#0f7e5b;font-size:12px;font-weight:600;text-decoration:none;">
                        GitHub
                      </a>
                    </td>
                    <td>
                      <a href="mailto:${PORTFOLIO.email}" style="display:inline-block;padding:9px 16px;border-radius:999px;background-color:#172b28;color:#ffffff;font-size:12px;font-weight:600;text-decoration:none;">
                        Email Me
                      </a>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 32px;background-color:#f8fcfa;border-top:1px solid #e8f2ec;font-size:12px;color:#71817c;">
                This is an automated confirmation reply from <strong style="color:#172b28;">${escapeHtml(PORTFOLIO.ownerName)}</strong>'s portfolio. Please do not share sensitive passwords by email.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: `Thank you for reaching out — ${subject}`,
    text,
    html,
  };
}

function getMailConfig() {
  const smtpHost = (process.env.BREVO_SMTP_HOST || 'smtp-relay.brevo.com').trim();
  const smtpPort = Number(process.env.BREVO_SMTP_PORT || 587);
  const smtpUser = (process.env.BREVO_SMTP_USER || '').trim();
  const smtpKey = (process.env.BREVO_SMTP_KEY || '').trim();
  const apiKey = (process.env.BREVO_API_KEY || '').trim();
  const senderEmail = (process.env.BREVO_SENDER_EMAIL || PORTFOLIO.email).trim();
  const senderName = (process.env.BREVO_SENDER_NAME || PORTFOLIO.ownerName).trim();
  const recipientEmail = (process.env.CONTACT_RECIPIENT_EMAIL || PORTFOLIO.email).trim();

  return {
    smtpHost,
    smtpPort,
    smtpUser,
    smtpKey,
    apiKey,
    senderEmail,
    senderName,
    recipientEmail,
  };
}

async function sendViaBrevoSmtp(config, { toEmail, toName, replyToEmail, replyToName, subject, html, text }) {
  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: config.smtpPort === 465,
    requireTLS: config.smtpPort === 587,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user: config.smtpUser,
      pass: config.smtpKey,
    },
  });

  const info = await transporter.sendMail({
    from: `"${config.senderName}" <${config.senderEmail}>`,
    to: toName ? `"${toName}" <${toEmail}>` : toEmail,
    replyTo: replyToName ? `"${replyToName}" <${replyToEmail}>` : replyToEmail,
    subject,
    text,
    html,
  });

  return { transport: 'brevo-smtp', messageId: info.messageId || null };
}

async function sendViaBrevoApi(config, { toEmail, toName, replyToEmail, replyToName, subject, html, text }) {
  const payload = {
    sender: {
      name: config.senderName,
      email: config.senderEmail,
    },
    to: [
      {
        email: toEmail,
        ...(toName ? { name: toName } : {}),
      },
    ],
    replyTo: {
      email: replyToEmail,
      ...(replyToName ? { name: replyToName } : {}),
    },
    subject,
    htmlContent: html,
    textContent: text,
  };

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    signal: AbortSignal.timeout(12000),
    headers: {
      accept: 'application/json',
      'content-type': 'application/json',
      'api-key': config.apiKey,
    },
    body: JSON.stringify(payload),
  });

  const bodyText = await res.text();
  if (!res.ok) {
    let parsedMessage = bodyText;
    try {
      const parsed = JSON.parse(bodyText);
      parsedMessage = parsed.message || bodyText;
    } catch {
      // keep raw text
    }
    throw new Error(`Brevo API rejected request (${res.status}): ${parsedMessage}`);
  }

  let messageId = null;
  try {
    messageId = JSON.parse(bodyText).messageId || null;
  } catch {
    // ignore parse issue
  }

  return { transport: 'brevo-api', messageId };
}

export async function sendContactEmails(validatedData) {
  const config = getMailConfig();
  const hasSmtp = config.smtpKey.length > 0;
  const hasApi = config.apiKey.length > 0;

  if (hasSmtp && config.smtpUser.length === 0) {
    throw new Error('BREVO_SMTP_USER is required when BREVO_SMTP_KEY is configured.');
  }

  if (!hasSmtp && !hasApi) {
    throw new Error(
      'Server email credentials are not configured. Set BREVO_SMTP_USER and BREVO_SMTP_KEY (or BREVO_API_KEY) in environment variables.'
    );
  }

  const send = hasSmtp
    ? (mail) => sendViaBrevoSmtp(config, mail)
    : (mail) => sendViaBrevoApi(config, mail);

  const submittedAt = formatSubmissionTime(new Date());
  const ownerMail = buildOwnerNotificationEmail({ ...validatedData, submittedAt });
  const replyMail = buildVisitorAutoReplyEmail({ ...validatedData, submittedAt });

  // Email 1: Owner Notification (MUST succeed)
  const ownerResult = await send({
    toEmail: config.recipientEmail,
    toName: PORTFOLIO.ownerName,
    replyToEmail: validatedData.email,
    replyToName: validatedData.name,
    subject: ownerMail.subject,
    html: ownerMail.html,
    text: ownerMail.text,
  });

  // Email 2: Visitor Auto-Reply Thank You
  let autoReplyResult = null;
  let autoReplyError = null;
  try {
    autoReplyResult = await send({
      toEmail: validatedData.email,
      toName: validatedData.name,
      replyToEmail: config.recipientEmail,
      replyToName: PORTFOLIO.ownerName,
      subject: replyMail.subject,
      html: replyMail.html,
      text: replyMail.text,
    });
  } catch (err) {
    autoReplyError = err instanceof Error ? err.message : 'Auto-reply failed';
  }

  return {
    transport: ownerResult.transport,
    ownerMessageId: ownerResult.messageId,
    autoReplySent: Boolean(autoReplyResult),
    autoReplyMessageId: autoReplyResult?.messageId || null,
    autoReplyError,
    submittedAt,
  };
}
