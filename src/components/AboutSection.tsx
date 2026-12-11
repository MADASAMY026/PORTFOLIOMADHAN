import { type CSSProperties } from 'react';
import { ABOUT_COPY } from '../data/portfolio';
import './AboutSection.css';

export function AboutSection() {
  return (
    <section id="about" className="section-block about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-row reveal">
          <span className="section-kicker">{ABOUT_COPY.kicker}</span>
          <span className="section-index" aria-hidden="true">
            {ABOUT_COPY.sectionIndex}
          </span>
        </div>

        <div className="about-header-block reveal">
          <h2 id="about-heading" className="about-display-title">
            {ABOUT_COPY.heading}
          </h2>
          <p className="about-identity-line">{ABOUT_COPY.identityLine}</p>
        </div>

        <div className="about-grid">
          {/* Left Column (40%): Portrait Card */}
          <div className="about-portrait-col reveal">
            <div className="about-portrait-card">
              <img
                src={ABOUT_COPY.portraitSrc}
                alt="Madasamy S portrait"
                className="about-portrait-card__img"
              />
              <div className="about-portrait-card__scrim" aria-hidden="true" />
              <div className="about-portrait-card__footer">
                <div>
                  <span className="about-portrait-card__eyebrow">
                    {ABOUT_COPY.portraitEyebrow}
                  </span>
                  <div className="about-portrait-card__name">
                    {ABOUT_COPY.portraitName}
                  </div>
                </div>
                <span className="about-portrait-card__tag">
                  {ABOUT_COPY.portraitTag}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column (60%): Statement, 3 Info Cards, Achievements & Interests */}
          <div className="about-editorial-col">
            <div className="about-statement-wrap reveal">
              <blockquote className="about-serif-quote">
                {ABOUT_COPY.quote}
              </blockquote>
              <p className="about-attribution">{ABOUT_COPY.attribution}</p>
            </div>

            <div className="about-cards-grid">
              {ABOUT_COPY.bentoCards.map((card, index) => (
                <article
                  key={card.label}
                  className="about-info-card reveal"
                  style={{ '--stagger-index': index } as CSSProperties}
                >
                  <span className="about-info-card__accent" aria-hidden="true" />
                  <span className="about-info-card__label">
                    {card.index} / {card.label}
                  </span>
                  {card.title && (
                    <h3 className="about-info-card__title">{card.title}</h3>
                  )}
                  <div className="about-info-card__lines">
                    {card.lines.map((line) => (
                      <p key={line} className="about-info-card__line">
                        {line}
                      </p>
                    ))}
                  </div>
                  {card.meta && (
                    <p className="about-info-card__meta">{card.meta}</p>
                  )}
                </article>
              ))}
            </div>

            {/* Compact Horizontal Achievements */}
            <div className="about-achievements reveal" aria-label="Achievements">
              <span className="about-micro-label">ACHIEVEMENTS</span>
              <div className="about-achievements-grid">
                {ABOUT_COPY.achievements.map((ach) => (
                  <div key={ach.index} className="about-achievement-card">
                    <span className="about-achievement-card__title">
                      {ach.index} — {ach.title}
                    </span>
                    <span className="about-achievement-card__detail">
                      {ach.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Minimal 3-Pill Interests */}
            <div className="about-interests reveal" aria-label="Technical interests">
              <span className="about-micro-label">INTERESTS</span>
              <div className="about-interests__pills">
                {ABOUT_COPY.interests.map((interest) => (
                  <span key={interest} className="about-interest-pill">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
