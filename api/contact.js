// Vercel serverless function: POST /api/contact
//
// Ports the Brevo delivery + validation logic from backend/server.js so the
// contact form works same-origin on the Vercel deployment (which has no
// long-running Node server). GitHub Pages has no server at all, so the Vercel
// deployment is the live target for form submissions.
//
// Env vars expected in Vercel (Project Settings → Environment Variables):
//   BREVO_API_KEY, SENDER_EMAIL, SENDER_NAME, OWNER_EMAIL

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUCCESS_MESSAGE =
  "Your message has been sent successfully! I'll get back to you soon.";
const ERROR_MESSAGE = 'Unable to send your message. Please try again later.';

function stripHeaderControls(value) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim();
}

function sanitizeMultiline(value) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
}

function escapeHtml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function parseBody(body) {
  if (typeof body !== 'string') {
    return body;
  }
  try {
    return JSON.parse(body);
  } catch {
    return null;
  }
}

function validateContactPayload(body) {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request body.' };
  }

  // Honeypot spam trap: bots filling hidden `website` field get silently rejected
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { isSpam: true };
  }

  const name = stripHeaderControls(body.name);
  const email = stripHeaderControls(body.email);
  const projectType = stripHeaderControls(body.projectType) || 'General Inquiry';
  const message = sanitizeMultiline(body.message);

  if (!name || name.length < 2 || name.length > 80) {
    return { error: 'Please enter a valid name (2–80 characters).' };
  }

  if (!email || email.length > 120 || !EMAIL_REGEX.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (projectType.length > 60) {
    return { error: 'Invalid project type.' };
  }

  if (!message || message.length < 2 || message.length > 2500) {
    return { error: 'Please enter a message (2–2500 characters).' };
  }

  return { data: { name, email, projectType, message } };
}

function getMailConfig() {
  const apiKey = (process.env.BREVO_API_KEY || '').trim();
  const senderEmail = (process.env.SENDER_EMAIL || process.env.OWNER_EMAIL || '').trim();
  const senderName = (process.env.SENDER_NAME || 'MADHAN PORTFOLIO').trim();
  const ownerEmail = (process.env.OWNER_EMAIL || senderEmail).trim();

  const isPlaceholder = !apiKey || apiKey === 'your_brevo_api_key';

  if (isPlaceholder || !senderEmail || !ownerEmail) {
    return null;
  }

  return { apiKey, senderEmail, senderName, ownerEmail };
}

export default async function handler(req, res) {
  // Same-origin on Vercel; these headers also let a Vite dev server or the
  // GitHub Pages mirror call this endpoint directly if needed.
  res.setHeader('Access-Control-Allow-Origin', req.headers.origin || '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const validation = validateContactPayload(parseBody(req.body));

  if (validation.isSpam) {
    return res.status(200).json({ ok: true, message: SUCCESS_MESSAGE });
  }

  if (validation.error || !validation.data) {
    return res.status(400).json({
      ok: false,
      error: validation.error || 'Invalid form submission.',
    });
  }

  const mail = getMailConfig();
  if (!mail) {
    console.error('[contact] Brevo credentials are missing in the Vercel environment');
    return res.status(503).json({ ok: false, error: ERROR_MESSAGE });
  }

  const { name, email, projectType, message } = validation.data;
  const submissionDate = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'medium',
    timeZone: 'Asia/Kolkata',
  });

  const subject = `New Portfolio Inquiry - ${projectType}`;
  const textBody = [
    'New Portfolio Contact Inquiry',
    '',
    `Visitor Name: ${name}`,
    `Visitor Email: ${email}`,
    `Project Type: ${projectType}`,
    `Message: ${message}`,
    `Submission Date: ${submissionDate}`,
  ].join('\n');

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #111; max-width: 600px; line-height: 1.6;">
      <h2 style="margin: 0 0 16px; color: #e50920;">New Portfolio Contact Inquiry</h2>
      <p><strong>Visitor Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Visitor Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
      <p><strong>Message:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>
      <p style="margin-top: 16px; color: #555; font-size: 13px;">
        <strong>Submission Date:</strong> ${escapeHtml(submissionDate)}
      </p>
    </div>
  `;

  try {
    const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': mail.apiKey,
        'Content-Type': 'application/json',
        accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name: mail.senderName, email: mail.senderEmail },
        to: [{ email: mail.ownerEmail }],
        replyTo: { email, name },
        subject,
        textContent: textBody,
        htmlContent: htmlBody,
      }),
    });

    if (!brevoResponse.ok) {
      const detail = await brevoResponse.text();
      throw new Error(`Brevo API responded ${brevoResponse.status}: ${detail}`);
    }

    return res.status(200).json({ ok: true, message: SUCCESS_MESSAGE });
  } catch (err) {
    console.error('[contact] Brevo delivery error:', err instanceof Error ? err.message : err);
    return res.status(502).json({ ok: false, error: ERROR_MESSAGE });
  }
}
