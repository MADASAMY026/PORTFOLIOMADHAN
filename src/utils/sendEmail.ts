export interface EmailPayload {
  name: string;
  email: string;
  projectType: string;
  message: string;
  website?: string;
}

export interface EmailSendResult {
  ok: boolean;
  message: string;
}

const DEFAULT_SUCCESS_MESSAGE =
  "Your message has been sent successfully! I'll get back to you soon.";
const DEFAULT_ERROR_MESSAGE =
  'Unable to send your message. Please try again later.';

/**
 * Sends a direct contact inquiry to the backend SMTP endpoint (`POST /api/contact`).
 */
export async function sendContactEmail(
  payload: EmailPayload
): Promise<EmailSendResult> {
  const apiBase = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
  const endpoint = `${apiBase}/api/contact`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  let data: { ok?: boolean; message?: string; error?: string } = {};
  try {
    data = (await response.json()) as typeof data;
  } catch {
    data = {};
  }

  if (response.ok && data.ok) {
    return {
      ok: true,
      message: data.message || DEFAULT_SUCCESS_MESSAGE,
    };
  }

  if (response.status >= 400 && response.status < 500 && data.error) {
    throw new Error(data.error);
  }

  throw new Error(DEFAULT_ERROR_MESSAGE);
}
