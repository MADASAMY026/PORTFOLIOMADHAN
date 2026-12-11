import { useRef, useState, type FormEvent } from 'react';
import { SITE_CONFIG } from '../config/site';
import { CONTACT_COPY } from '../data/portfolio';
import { sendContactEmail } from '../utils/sendEmail';
import './ContactSection.css';

interface ContactSectionProps {
  onOpenContact: () => void;
}

const PROJECT_TYPES = [
  'Java/Backend',
  'Full-Stack Web',
  'Freelance',
  'Internship',
  'Collaboration',
] as const;

const TECH_TAGS = [
  'Java',
  'TypeScript',
  'React',
  'Angular',
  'Node.js',
  'Express',
  'SQL',
  'MongoDB',
  'Full-Stack',
];

const WAVEFORM_HEIGHTS = [
  14, 22, 34, 20, 44, 28, 56, 38, 66, 48, 82, 54, 94, 64, 100, 72, 92, 58, 78, 46,
  64, 36, 52, 28, 40, 22, 32, 18, 24, 14,
];

export function ContactSection({ onOpenContact }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string>('Java/Backend');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `[${projectType}] Portfolio Inquiry from ${name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name || '-'}\nEmail: ${email || '-'}\nProject Type: ${projectType}\n\n${message}`
  )}`;

  function handleCopyEmail() {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(SITE_CONFIG.email).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setFeedback('');

    try {
      const result = await sendContactEmail({
        name: name.trim(),
        email: email.trim(),
        projectType,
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

  function handleBookCall() {
    setProjectType('Collaboration');
    if (nameInputRef.current) {
      nameInputRef.current.focus();
    } else {
      onOpenContact();
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <section id="contact" className="section-block ct-section" aria-labelledby="contact-heading">
        {/* Subtle technical grid & crosshair background */}
        <div className="ct-grid-bg" aria-hidden="true" />

        {/* Subtle crimson curved corner signal graphics */}
        <svg
          className="ct-curve ct-curve--tr"
          viewBox="0 0 220 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10 110 C 70 110, 95 30, 180 28"
            stroke="url(#ctCurveGrad1)"
            strokeWidth="1.5"
          />
          <circle cx="180" cy="28" r="3.5" fill="#e50920" />
          <defs>
            <linearGradient id="ctCurveGrad1" x1="10" y1="110" x2="180" y2="28">
              <stop offset="0%" stopColor="rgba(229,9,32,0)" />
              <stop offset="100%" stopColor="rgba(229,9,32,0.85)" />
            </linearGradient>
          </defs>
        </svg>

        <svg
          className="ct-curve ct-curve--bl"
          viewBox="0 0 220 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M36 22 C 42 78, 120 96, 200 105"
            stroke="url(#ctCurveGrad2)"
            strokeWidth="1.5"
          />
          <circle cx="36" cy="22" r="3.5" fill="#e50920" />
          <defs>
            <linearGradient id="ctCurveGrad2" x1="36" y1="22" x2="200" y2="105">
              <stop offset="0%" stopColor="rgba(229,9,32,0.85)" />
              <stop offset="100%" stopColor="rgba(229,9,32,0)" />
            </linearGradient>
          </defs>
        </svg>

        <div className="container ct-container">
          {/* Top Center Location Pill */}
          <div className="ct-top-pill-wrap reveal">
            <div className="ct-top-pill">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"
                  stroke="#e50920"
                  strokeWidth="2"
                />
                <circle cx="12" cy="11" r="2" fill="#e50920" />
              </svg>
              <span>CURRENTLY BASED IN CHENNAI, TAMIL NADU, INDIA · UTC+5:30</span>
            </div>
          </div>

          {/* Header Row */}
          <div className="ct-header-meta reveal">
            <div className="ct-kicker-group">
              <div className="ct-kicker-row">
                <span className="ct-kicker-line" aria-hidden="true" />
                <span className="ct-kicker">06 / CONTACT</span>
              </div>
              <span className="ct-avail-pill">
                <span className="ct-avail-dot" aria-hidden="true" />
                AVAILABLE FOR NEW OPPORTUNITIES
              </span>
            </div>

            <div className="ct-index-group" aria-hidden="true">
              <div className="ct-index-frame">
                <span>06</span>
              </div>
              <span className="ct-scroll-tag">SCROLL DOWN ↓</span>
            </div>
          </div>

          {/* Massive Dual-Tone Headline */}
          <div className="ct-headline-wrap reveal">
            <h2 id="contact-heading" className="ct-headline">
              <span className="ct-headline__white">LET&apos;S BUILD</span>
              <span className="ct-headline__crimson">SOMETHING GREAT.</span>
            </h2>
          </div>

          {/* 3-Column Interactive Grid */}
          <div className="ct-main-grid reveal">
            {/* Column 1: Waveform, Bio, Stack, Socials & Status Badges */}
            <div className="ct-left-col">
              <div className="ct-waveform" aria-hidden="true">
                {WAVEFORM_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    className="ct-wave-bar"
                    style={{
                      height: `${Math.max(18, h * 0.36)}px`,
                      opacity: 0.35 + (h / 100) * 0.65,
                    }}
                  />
                ))}
              </div>

              <p className="ct-bio">{CONTACT_COPY.description}</p>

              <div className="ct-tech-tags" aria-label="Core stack">
                {TECH_TAGS.map((tag) => (
                  <span key={tag} className="ct-tech-pill">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="ct-social-row" aria-label="Social and resume links">
                {SITE_CONFIG.socials.map((item) =>
                  item.url ? (
                    <a
                      key={item.label}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ct-social-btn"
                    >
                      {item.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : null
                )}
                <a href="#education" className="ct-social-btn">
                  RESUME <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="ct-status-row">
                <span className="ct-status-pill">⚡ Response Time: &lt; 2 Hours</span>
                <span className="ct-status-pill">📅 Open to Internships</span>
                <span className="ct-status-pill">✈ Open to Relocation</span>
              </div>
            </div>

            {/* Column 2: Direct Inquiry Card */}
            <form className="ct-inquiry-card" onSubmit={handleSubmit}>
              <h3 className="ct-card-heading">DIRECT INQUIRY</h3>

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

              <div className="ct-form-row">
                <label className="ct-field">
                  <span className="ct-field__label">Your Name</span>
                  <input
                    ref={nameInputRef}
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Alex Johnson"
                    className="ct-field__input"
                  />
                </label>

                <label className="ct-field">
                  <span className="ct-field__label">Your Email</span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. alex@example.com"
                    className="ct-field__input"
                  />
                </label>
              </div>

              <div className="ct-type-block">
                <span className="ct-field__label">Project Type:</span>
                <div className="ct-type-pills" role="group" aria-label="Project type">
                  {PROJECT_TYPES.map((type) => {
                    const active = projectType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        className={`ct-type-pill${active ? ' is-active' : ''}`}
                        onClick={() => setProjectType(type)}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="ct-field">
                <span className="ct-field__label">Your Message</span>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or role..."
                  className="ct-field__input ct-field__textarea"
                />
              </label>

              <div className="ct-form-actions">
                <button
                  type="submit"
                  className="ct-submit-btn"
                  disabled={status === 'sending'}
                >
                  {status === 'sending' ? (
                    'SENDING...'
                  ) : (
                    <>
                      LET&apos;S TALK <span aria-hidden="true">↗</span>
                    </>
                  )}
                </button>

                <div className="ct-direct-email-btn">
                  <a href={mailtoHref} className="ct-direct-email-link">
                    <span className="ct-direct-email-title">EMAIL DIRECTLY</span>
                    <span className="ct-direct-email-addr">{SITE_CONFIG.email}</span>
                  </a>
                  <button
                    type="button"
                    className="ct-copy-icon-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title={copied ? 'Copied!' : 'Copy email'}
                  >
                    {copied ? '✓' : '❐'}
                  </button>
                </div>
              </div>

              {status !== 'idle' && status !== 'sending' && feedback && (
                <p
                  className={`ct-sent-note ct-sent-note--${status}`}
                  role="status"
                >
                  {feedback}{' '}
                  {status === 'error' && (
                    <a href={mailtoHref} className="ct-sent-fallback-link">
                      Open Email App ↗
                    </a>
                  )}
                </p>
              )}
            </form>

            {/* Column 3: Quick Contact & Links */}
            <div className="ct-quick-card">
              <h3 className="ct-card-heading">QUICK CONTACT &amp; LINKS</h3>

              <div className="ct-quick-box ct-quick-box--row">
                <div className="ct-quick-box__text">
                  <span className="ct-quick-label">EMAIL ADDRESS</span>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="ct-quick-val ct-quick-val--link">
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="ct-copy-icon-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  title={copied ? 'Copied!' : 'Copy email'}
                >
                  {copied ? '✓' : '❐'}
                </button>
              </div>

              <div className="ct-quick-box ct-quick-box--map">
                <div className="ct-quick-box__text">
                  <span className="ct-quick-label">LOCATION</span>
                  <span className="ct-quick-val">{SITE_CONFIG.location}</span>
                </div>
                <div className="ct-map-pin-card" aria-hidden="true">
                  <div className="ct-map-grid" />
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 22s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 15.8 12 22 12 22Z"
                      fill="#e50920"
                    />
                    <circle cx="12" cy="10.5" r="2.6" fill="#0b0b0d" />
                  </svg>
                </div>
              </div>

              <div className="ct-quick-box">
                <span className="ct-quick-label">SCHEDULE A CALL</span>
                <button
                  type="button"
                  className="ct-call-btn"
                  onClick={handleBookCall}
                >
                  <span aria-hidden="true">📅</span>
                  <span>Book a 15-min Discovery Call</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="ct-footer" role="contentinfo">
        <div className="container ct-footer__inner">
          <span className="ct-footer__brand">
            MADASAMY · JAVA DEVELOPER · FULL-STACK DEVELOPER
          </span>
          <button type="button" className="ct-back-top" onClick={scrollToTop}>
            <span className="crimson-text" aria-hidden="true">▲</span> BACK TO TOP
          </button>
          <span className="ct-footer__copy">
            © 2026 MADASAMY · ALL RIGHTS RESERVED
          </span>
        </div>
      </footer>
    </>
  );
}
