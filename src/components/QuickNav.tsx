import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './QuickNav.css';

interface QuickItem {
  key: string;
  label: string;
  hash?: string;
  to?: string;
}

const ITEMS: QuickItem[] = [
  { key: 'hero', label: 'Home', hash: '#hero' },
  { key: 'about', label: 'About', hash: '#about' },
  { key: 'education', label: 'Education', hash: '#education' },
  { key: 'skills', label: 'Skills', hash: '#skills' },
  { key: 'projects', label: 'Projects', hash: '#projects' },
  { key: 'services', label: 'Services', hash: '#services' },
  { key: 'contact', label: 'Contact', hash: '#contact' },
  { key: 'hackathon', label: 'Hackathon', to: '/hackathon' },
  { key: 'certification', label: 'Certifications', to: '/certification' },
];

/** Compact, persistent mobile bar for jumping between sections and pages. */
export function QuickNav() {
  const [active, setActive] = useState('hero');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname === '/hackathon') setActive('hackathon');
    else if (location.pathname === '/certification') setActive('certification');
    else setActive('hero');
  }, [location.pathname]);

  function scrollToHash(hash: string) {
    const el = document.getElementById(hash.replace('#', ''));
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Offset by the fixed chrome (navbar + quick-nav) so the section heading
    // never lands underneath the sticky bars.
    const styles = getComputedStyle(document.documentElement);
    const navH = parseFloat(styles.getPropertyValue('--nav-h')) || 64;
    const quickH = parseFloat(styles.getPropertyValue('--quicknav-h')) || 48;
    const top = el.getBoundingClientRect().top + window.scrollY - (navH + quickH + 8);
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }

  function handleHash(key: string, hash: string) {
    setActive(key);
    if (location.pathname === '/') {
      scrollToHash(hash);
    } else {
      navigate('/');
      window.setTimeout(() => scrollToHash(hash), 140);
    }
  }

  return (
    <nav className="quick-nav" aria-label="Quick navigation">
      <div className="quick-nav__track">
        {ITEMS.map((item) => (
          <button
            key={item.key}
            type="button"
            className={`quick-nav__pill${active === item.key ? ' is-active' : ''}`}
            aria-current={active === item.key ? 'true' : undefined}
            onClick={() => {
              if (item.to) {
                navigate(item.to);
              } else if (item.hash) {
                handleHash(item.key, item.hash);
              }
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
