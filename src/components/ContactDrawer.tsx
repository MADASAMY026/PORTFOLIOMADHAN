import { useEffect, useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '../config/site';
import { sendContactEmail } from '../utils/sendEmail';
import './ContactDrawer.css';

interface ContactDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactDrawer({ isOpen, onClose }: ContactDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('Full-Stack Web Application');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `[Portfolio Inquiry] ${scope} — ${name || 'New Contact'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nFocus: ${scope}\n\n${message}`
  )}`;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setFeedback('');

    try {
      const result = await sendContactEmail({
        name: name.trim(),
        email: email.trim(),
        projectType: scope,
        message: message.trim(),
        website,
      });

      setStatus('sent');
      setFeedback(result.message);
      setName('');
      setEmail('');
      setMessage('');
      setWebsite('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error && err.message
          ? err.message
          : 'Unable to send your message. Please try again later.'
      );
    }
  }

  function handleReset() {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setFeedback('');
    onClose();
  }

  return (
    <div
      className="contact-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="contact-drawer">
        <div className="contact-drawer__header">
          <div>
            <span className="section-kicker">INQUIRY</span>
            <h2 id="contact-drawer-title" className="contact-drawer__title">
              LET&apos;S TALK
            </h2>
          </div>
          <button
            type="button"
            className="contact-drawer__close"
            onClick={onClose}
            aria-label="Close contact dialog"
          >
            ESC / CLOSE
          </button>
        </div>

        {status === 'sent' ? (
          <div className="contact-drawer__success">
            <p className="lead-copy">
              Sent to <span className="crimson-text">{SITE_CONFIG.ownerName}</span>.
            </p>
            <p className="muted-copy">{feedback}</p>
            <div className="contact-drawer__summary">
              <div>
                <span>TO:</span> {SITE_CONFIG.email}
              </div>
              <div>
                <span>FOCUS:</span> {scope}
              </div>
            </div>
            <div className="contact-actions">
              <button type="button" className="btn-primary" onClick={handleReset}>
                DONE
              </button>
            </div>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="ct-honeypot"
            />
            <label className="contact-field">
              <span className="contact-field__label">NAME</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="contact-field__input"
              />
            </label>

            <label className="contact-field">
              <span className="contact-field__label">EMAIL</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="contact-field__input"
              />
            </label>

            <label className="contact-field">
              <span className="contact-field__label">FOCUS</span>
              <select
                value={scope}
                onChange={(e) => setScope(e.target.value)}
                className="contact-field__input"
              >
                <option value="Full-Stack Web Application">
                  Full-Stack Web Application
                </option>
                <option value="Java & Backend Development">
                  Java &amp; Backend Development
                </option>
                <option value="Responsive Frontend UI">
                  Responsive Frontend UI
                </option>
                <option value="Internship / Collaboration">
                  Internship / Collaboration
                </option>
              </select>
            </label>

            <label className="contact-field">
              <span className="contact-field__label">MESSAGE</span>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share your project idea, internship opportunity, or question..."
                className="contact-field__input contact-field__textarea"
              />
            </label>

            {status === 'error' && feedback && (
              <p className="ct-sent-note ct-sent-note--error" role="status">
                {feedback}{' '}
                <a href={mailtoHref} className="ct-sent-fallback-link">
                  Open Email Client ↗
                </a>
              </p>
            )}

            <div className="contact-form__footer">
              <button
                type="submit"
                className="btn-primary"
                disabled={status === 'sending'}
              >
                {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE ↗'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
