import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';
import './Navbar.css';

interface NavbarProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenContact }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-nav" role="banner">
      <div className="container site-nav__inner">
        <a href="#hero" className="site-nav__brand">
          <span>{SITE_CONFIG.brandPrefix}</span>
          <span className="crimson-text">{SITE_CONFIG.brandAccent}</span>
          <span>{SITE_CONFIG.brandSuffix}</span>
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          {NAV_LINKS.map((item, idx) => (
            <span key={item.href} className="site-nav__item">
              {idx > 0 && (
                <span className="site-nav__sep" aria-hidden="true">
                  ·
                </span>
              )}
              <a href={item.href} className="site-nav__link">
                {item.label}
              </a>
            </span>
          ))}
          <span className="site-nav__item">
            <span className="site-nav__sep" aria-hidden="true">
              ·
            </span>
            <Link to="/hackathon" className="site-nav__link">
              Hackathon
            </Link>
          </span>
          <span className="site-nav__item">
            <span className="site-nav__sep" aria-hidden="true">
              ·
            </span>
            <Link to="/certification" className="site-nav__link">
              Certifications
            </Link>
          </span>
        </nav>

        <div className="site-nav__actions">
          <button
            type="button"
            className="site-nav__cta"
            onClick={onOpenContact}
          >
            Let&apos;s Talk <span aria-hidden="true">↗</span>
          </button>

          <button
            type="button"
            className="site-nav__menu-btn"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="site-nav__mobile" aria-label="Mobile navigation">
          <div className="container site-nav__mobile-inner">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="site-nav__mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/hackathon"
              className="site-nav__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              Hackathon
            </Link>
            <Link
              to="/certification"
              className="site-nav__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              Certifications
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
