import { useRef, type CSSProperties, type MouseEvent } from 'react';
import {
  SERVICES_HEADER,
  SERVICES_LIST,
  type ServiceDiagramKind,
} from '../data/services';
import './ServicesSection.css';

interface ServicesSectionProps {
  onOpenContact: () => void;
}

function handleMagneticMove(e: MouseEvent<HTMLElement>) {
  if (
    typeof window === 'undefined' ||
    !window.matchMedia('(hover: hover) and (pointer: fine)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return;
  }

  const card = e.currentTarget;
  const rect = card.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const normX = (x / rect.width - 0.5) * 2;
  const normY = (y / rect.height - 0.5) * 2;

  card.style.setProperty('--mx', `${x.toFixed(1)}px`);
  card.style.setProperty('--my', `${y.toFixed(1)}px`);
  card.style.setProperty('--mag-x', `${(normX * 2.5).toFixed(2)}px`);
  card.style.setProperty('--mag-y', `${(normY * 2.5).toFixed(2)}px`);
}

function handleMagneticLeave(e: MouseEvent<HTMLElement>) {
  const card = e.currentTarget;
  card.style.setProperty('--mag-x', '0px');
  card.style.setProperty('--mag-y', '0px');
}

function ServiceDiagram({ kind }: { kind: ServiceDiagramKind }) {
  if (kind === 'fullstack') {
    return (
      <svg
        className="srv-svg srv-svg--fullstack"
        viewBox="0 0 180 84"
        fill="none"
        aria-hidden="true"
      >
        {/* Frontend Code Window */}
        <rect
          x="6"
          y="10"
          width="68"
          height="64"
          rx="3"
          className="srv-stroke-muted"
        />
        <line x1="6" y1="22" x2="74" y2="22" className="srv-stroke-muted" />
        <circle cx="14" cy="16" r="1.5" className="srv-fill-accent" />
        <circle cx="21" cy="16" r="1.5" className="srv-fill-muted" />
        <line x1="14" y1="32" x2="46" y2="32" className="srv-stroke-bright" />
        <line x1="14" y1="42" x2="58" y2="42" className="srv-stroke-muted" />
        <line x1="14" y1="52" x2="38" y2="52" className="srv-stroke-accent" />
        <line x1="14" y1="62" x2="52" y2="62" className="srv-stroke-muted" />

        {/* Frontend <-> Backend Connection Lines */}
        <path
          d="M74 30 H110"
          className="srv-flow-line srv-flow-line--a"
        />
        <path
          d="M110 54 H74"
          className="srv-flow-line srv-flow-line--b"
        />
        <circle cx="92" cy="30" r="2.2" className="srv-node srv-node--1" />
        <circle cx="92" cy="54" r="2.2" className="srv-node srv-node--2" />

        {/* Backend Service Stack */}
        <rect
          x="110"
          y="14"
          width="64"
          height="24"
          rx="3"
          className="srv-stroke-bright"
        />
        <rect
          x="110"
          y="46"
          width="64"
          height="24"
          rx="3"
          className="srv-stroke-muted"
        />
        <line x1="120" y1="26" x2="150" y2="26" className="srv-stroke-accent" />
        <line x1="120" y1="58" x2="156" y2="58" className="srv-stroke-muted" />
        <circle cx="164" cy="26" r="2" className="srv-fill-accent" />
        <circle cx="164" cy="58" r="2" className="srv-fill-muted" />
      </svg>
    );
  }

  if (kind === 'java') {
    return (
      <svg
        className="srv-svg srv-svg--java"
        viewBox="0 0 180 84"
        fill="none"
        aria-hidden="true"
      >
        {/* Code Brackets */}
        <path
          d="M28 14 C18 14 18 20 18 28 V36 C18 40 13 42 10 42 C13 42 18 44 18 48 V56 C18 64 18 70 28 70"
          className="srv-bracket srv-bracket--left"
        />
        <path
          d="M152 14 C162 14 162 20 162 28 V36 C162 40 167 42 170 42 C167 42 162 44 162 48 V56 C162 64 162 70 152 70"
          className="srv-bracket srv-bracket--right"
        />

        {/* Algorithm Graph Nodes & Edges */}
        <path d="M52 42 L84 22 L126 30 L96 62 Z" className="srv-flow-line srv-flow-line--a" />
        <line x1="52" y1="42" x2="126" y2="30" className="srv-stroke-muted" />
        <line x1="84" y1="22" x2="96" y2="62" className="srv-stroke-muted" />

        <circle cx="52" cy="42" r="5" className="srv-algo-node srv-algo-node--1" />
        <circle cx="84" cy="22" r="5" className="srv-algo-node srv-algo-node--2" />
        <circle cx="126" cy="30" r="5" className="srv-algo-node srv-algo-node--3" />
        <circle cx="96" cy="62" r="5" className="srv-algo-node srv-algo-node--4" />
      </svg>
    );
  }

  if (kind === 'responsive') {
    return (
      <svg
        className="srv-svg srv-svg--responsive"
        viewBox="0 0 180 84"
        fill="none"
        aria-hidden="true"
      >
        {/* Desktop Frame */}
        <g className="srv-device srv-device--desktop">
          <rect x="10" y="10" width="96" height="58" rx="3" className="srv-stroke-muted" />
          <line x1="10" y1="21" x2="106" y2="21" className="srv-stroke-muted" />
          <rect x="18" y="28" width="38" height="12" rx="1.5" className="srv-stroke-accent" />
          <rect x="62" y="28" width="36" height="32" rx="1.5" className="srv-stroke-muted" />
          <line x1="18" y1="48" x2="54" y2="48" className="srv-stroke-bright" />
          <line x1="18" y1="56" x2="46" y2="56" className="srv-stroke-muted" />
          <line x1="42" y1="68" x2="74" y2="68" className="srv-stroke-muted" />
          <line x1="48" y1="74" x2="68" y2="74" className="srv-stroke-muted" />
        </g>

        {/* Tablet Frame */}
        <g className="srv-device srv-device--tablet">
          <rect
            x="92"
            y="22"
            width="44"
            height="52"
            rx="3"
            fill="#0D0D0D"
            className="srv-stroke-bright"
          />
          <rect x="98" y="29" width="32" height="10" rx="1" className="srv-stroke-accent" />
          <line x1="98" y1="46" x2="128" y2="46" className="srv-stroke-muted" />
          <line x1="98" y1="53" x2="122" y2="53" className="srv-stroke-muted" />
          <circle cx="114" cy="68" r="1.5" className="srv-fill-muted" />
        </g>

        {/* Mobile Frame */}
        <g className="srv-device srv-device--mobile">
          <rect
            x="144"
            y="32"
            width="28"
            height="44"
            rx="3"
            fill="#0D0D0D"
            className="srv-stroke-accent"
          />
          <line x1="154" y1="36" x2="162" y2="36" className="srv-stroke-muted" />
          <rect x="149" y="42" width="18" height="10" rx="1" className="srv-stroke-bright" />
          <line x1="149" y1="58" x2="167" y2="58" className="srv-stroke-muted" />
          <line x1="149" y1="64" x2="162" y2="64" className="srv-stroke-muted" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      className="srv-svg srv-svg--database"
      viewBox="0 0 180 84"
      fill="none"
      aria-hidden="true"
    >
      {/* Database Cylinder */}
      <ellipse cx="44" cy="22" rx="28" ry="8" className="srv-stroke-bright" />
      <path d="M16 22 V62 C16 66.4 28.5 70 44 70 C59.5 70 72 66.4 72 62 V22" className="srv-stroke-bright" />
      <path d="M16 35 C16 39.4 28.5 43 44 43 C59.5 43 72 39.4 72 35" className="srv-stroke-muted" />
      <path d="M16 49 C16 53.4 28.5 57 44 57 C59.5 57 72 53.4 72 49" className="srv-stroke-accent" />

      {/* Data Flow Lines */}
      <path d="M72 24 H114 L132 18" className="srv-flow-line srv-flow-line--a" />
      <path d="M72 42 H132" className="srv-flow-line srv-flow-line--b" />
      <path d="M72 60 H114 L132 66" className="srv-flow-line srv-flow-line--a" />

      {/* Connected Query / Document Nodes */}
      <rect x="132" y="10" width="38" height="16" rx="2" className="srv-stroke-muted" />
      <rect x="132" y="34" width="38" height="16" rx="2" className="srv-stroke-accent" />
      <rect x="132" y="58" width="38" height="16" rx="2" className="srv-stroke-muted" />
      <circle cx="140" cy="18" r="2" className="srv-node srv-node--1" />
      <circle cx="140" cy="42" r="2" className="srv-node srv-node--2" />
      <circle cx="140" cy="66" r="2" className="srv-node srv-node--1" />
    </svg>
  );
}

export function ServicesSection({ onOpenContact }: ServicesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollTrackBy(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(360, track.clientWidth * 0.8);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  return (
    <section id="services" className="section-block srv-section" aria-labelledby="services-heading">
      <div className="srv-grid-texture" aria-hidden="true" />

      <div className="container srv-container">
        {/* Oversized low-opacity background index in upper-right */}
        <span className="srv-bg-index" aria-hidden="true">
          {SERVICES_HEADER.sectionIndex}
        </span>

        {/* Section Header */}
        <header className="srv-header reveal">
          <div className="srv-kicker-row">
            <span className="srv-kicker-line" aria-hidden="true" />
            <span className="srv-kicker">{SERVICES_HEADER.kicker}</span>
          </div>

          <div className="srv-header-row">
            <div>
              <h2 id="services-heading" className="srv-heading">
                {SERVICES_HEADER.heading}
              </h2>
              <p className="srv-subtitle">“{SERVICES_HEADER.subtitle}”</p>
            </div>

            <div className="srv-track-arrows" aria-label="Scroll services">
              <button
                type="button"
                className="srv-arrow-btn"
                onClick={() => scrollTrackBy(-1)}
                aria-label="Scroll services left"
              >
                ←
              </button>
              <button
                type="button"
                className="srv-arrow-btn"
                onClick={() => scrollTrackBy(1)}
                aria-label="Scroll services right"
              >
                →
              </button>
            </div>
          </div>
        </header>

        {/* Straight Single-Row Horizontal Capability Strip */}
        <div ref={trackRef} className="srv-grid">
          {SERVICES_LIST.map((service, idx) => (
            <article
              key={service.index}
              className="srv-card reveal"
              style={
                {
                  '--stagger-index': idx,
                  ...(service.image
                    ? {
                        backgroundImage: `linear-gradient(180deg, rgba(5, 5, 5, 0.42) 0%, rgba(5, 5, 5, 0.68) 50%, rgba(5, 5, 5, 0.9) 100%), url(${service.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        backgroundRepeat: 'no-repeat',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'border-box',
                      }
                    : {}),
                } as CSSProperties
              }
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
            >
              <div className="srv-card__glow" aria-hidden="true" />
              <span className="srv-card__wm-num" aria-hidden="true">
                {service.index}
              </span>

              <div className="srv-card__top">
                <div className="srv-card__meta">
                  <span className="srv-card__num">{service.index} /</span>
                  <span className="srv-card__tag">{service.tag}</span>
                </div>

                <div className="srv-card__diagram">
                  <ServiceDiagram kind={service.diagram} />
                </div>
              </div>

              <div className="srv-card__body">
                <h3 className="srv-card__title">
                  <span>{service.title}</span>
                  <span className="srv-card__underline" aria-hidden="true" />
                </h3>
                <p className="srv-card__desc">{service.description}</p>
              </div>

              <div className="srv-card__badges" aria-label={`${service.title} technologies`}>
                {service.badges.map((badge) => (
                  <span key={badge} className="srv-badge">
                    {badge}
                  </span>
                ))}
              </div>

              <div className="srv-card__footer">
                <button
                  type="button"
                  className="srv-explore-btn"
                  onClick={onOpenContact}
                >
                  <span>DISCUSS CAPABILITY</span>
                  <span className="srv-explore-arrow" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
