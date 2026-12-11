import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  LEARNING_EPISODES,
  LEARNING_JOURNEY_HERO,
  SEASON_FILTERS,
  type BuilderProjectEntry,
  type JourneySeason,
  type LearningEpisode,
} from '../data/learningJourney';
import './LearningJourneySection.css';

type ModalSelection =
  | { kind: 'episode'; episode: LearningEpisode }
  | { kind: 'project'; episode: LearningEpisode; project: BuilderProjectEntry };

export function LearningJourneySection() {
  const [season, setSeason] = useState<JourneySeason>('all');
  const [modalSelection, setModalSelection] = useState<ModalSelection | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const visibleEpisodes =
    season === 'all'
      ? LEARNING_EPISODES
      : LEARNING_EPISODES.filter((ep) => ep.season === season);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
    if (progressRef.current) {
      progressRef.current.style.width = '18%';
    }
  }, [season]);

  useEffect(() => {
    if (!modalSelection) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setModalSelection(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalSelection]);

  function handleTrackScroll() {
    const track = trackRef.current;
    const bar = progressRef.current;
    if (!track || !bar) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 0;
    bar.style.width = `${Math.max(16, ratio * 100)}%`;
  }

  function scrollTrackBy(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(430, track.clientWidth * 0.85);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  function stepEpisode(delta: -1 | 1) {
    if (!modalSelection) return;
    const idx = LEARNING_EPISODES.findIndex((e) => e.id === modalSelection.episode.id);
    if (idx < 0) return;
    const nextIdx = (idx + delta + LEARNING_EPISODES.length) % LEARNING_EPISODES.length;
    setModalSelection({ kind: 'episode', episode: LEARNING_EPISODES[nextIdx] });
  }

  return (
    <section id="education" className="section-block lj-section">
      <div className="container">
        <div className="section-header-row reveal">
          <span className="section-kicker">{LEARNING_JOURNEY_HERO.kicker}</span>
          <span className="section-index" aria-hidden="true">
            {LEARNING_JOURNEY_HERO.sectionIndex}
          </span>
        </div>

        <header className="lj-hero reveal">
          <div className="lj-hero__title-wrap">
            <h2 className="lj-hero__title">{LEARNING_JOURNEY_HERO.title}</h2>
            <div className="lj-hero__underline" aria-hidden="true" />
          </div>
          <p className="lj-hero__subtitle">“{LEARNING_JOURNEY_HERO.subtitle}”</p>

          <div className="lj-controls-row">
            <div className="lj-season-bar" role="tablist" aria-label="Filter episodes by season">
              {SEASON_FILTERS.map((item) => {
                const active = season === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`lj-season-pill${active ? ' is-active' : ''}`}
                    onClick={() => setSeason(item.id)}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="lj-track-nav">
              <span className="lj-track-hint">SCROLL HORIZONTALLY →</span>
              <div className="lj-track-arrows">
                <button
                  type="button"
                  className="lj-arrow-btn"
                  onClick={() => scrollTrackBy(-1)}
                  aria-label="Scroll episodes left"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="lj-arrow-btn"
                  onClick={() => scrollTrackBy(1)}
                  aria-label="Scroll episodes right"
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Compact Uniform Episode Cards Carousel */}
        <div className="lj-episodes-track-wrap reveal">
          <div
            ref={trackRef}
            className="lj-episodes-track"
            onScroll={handleTrackScroll}
          >
            {visibleEpisodes.map((episode, index) => (
              <article
                key={episode.id}
                className="ep-card"
                style={
                  {
                    '--stagger-index': index,
                    ...(episode.image
                      ? {
                          backgroundImage: `linear-gradient(180deg, rgba(5, 5, 5, 0.42) 0%, rgba(5, 5, 5, 0.68) 50%, rgba(5, 5, 5, 0.9) 100%), url(${episode.image})`,
                          backgroundSize: 'cover',
                          backgroundPosition: 'center',
                          backgroundRepeat: 'no-repeat',
                          backgroundOrigin: 'border-box',
                          backgroundClip: 'border-box',
                        }
                      : {}),
                  } as CSSProperties
                }
              >
                <span className="ep-card__wm" aria-hidden="true">
                  {episode.number}
                </span>

                {/* Top Header Row */}
                <div className="ep-card__top">
                  <span className="ep-card__pill">
                    <span className="ep-card__dot" aria-hidden="true" />
                    <span>{episode.episodeCode}</span>
                    <span className="ep-card__period">{episode.periodOrTag}</span>
                  </span>

                  <button
                    type="button"
                    className="ep-card__view-btn"
                    onClick={() => setModalSelection({ kind: 'episode', episode })}
                    aria-label={`View Episode ${episode.number}: ${episode.title}`}
                  >
                    VIEW
                  </button>
                </div>

                {/* Title & Quote Block */}
                <div className="ep-card__head">
                  <span className="ep-card__eyebrow">{episode.subtitle}</span>
                  <h3 className="ep-card__title">{episode.title}</h3>
                  <p className="ep-card__quote">“{episode.description}”</p>
                </div>

                {/* Middle Structured Micro-Grid */}
                <div className="ep-card__middle">
                  {episode.kind === 'academic' && (
                    <div className="ep-inset-grid">
                      <div className="ep-inset-box">
                        <span className="ep-inset-box__label">INSTITUTION</span>
                        <span className="ep-inset-box__val">{episode.institution}</span>
                      </div>
                      <div className="ep-inset-box">
                        <span className="ep-inset-box__label">{episode.metricLabel}</span>
                        <span className="ep-inset-box__accent">{episode.metricValue}</span>
                      </div>
                    </div>
                  )}

                  {episode.kind === 'foundations' && (
                    <div className="ep-pill-matrix" aria-label="Technical foundations">
                      {episode.technologies.map((tech) => (
                        <span key={tech} className="ep-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {episode.kind === 'exposure' && (
                    <div className="ep-inset-grid">
                      {episode.internships.map((intern) => (
                        <div key={intern.id} className="ep-inset-box">
                          <span className="ep-inset-box__label">{intern.code}</span>
                          <span className="ep-inset-box__val">{intern.company}</span>
                          <span className="ep-inset-box__sub">{intern.duration}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {episode.kind === 'builder' && (
                    <div className="ep-inset-grid">
                      {episode.projects.map((proj) => (
                        <button
                          key={proj.id}
                          type="button"
                          className="ep-inset-box ep-inset-box--btn"
                          onClick={() =>
                            setModalSelection({
                              kind: 'project',
                              episode,
                              project: proj,
                            })
                          }
                        >
                          <span className="ep-inset-box__label">{proj.code} ↗</span>
                          <span className="ep-inset-box__val">{proj.title}</span>
                          <span className="ep-inset-box__sub">
                            {proj.technologies.slice(0, 2).join(' · ')}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}

                  {episode.kind === 'achiever' && (
                    <div className="ep-stack-list">
                      {episode.achievements.map((ach) => (
                        <div key={ach.id} className="ep-stack-item">
                          <span className="ep-stack-item__title">{ach.title}</span>
                          <span className="ep-stack-item__badge">{ach.badge}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer Divider & 3 Pills */}
                <div className="ep-card__footer">
                  {episode.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="ep-card__footer-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="lj-progress-row reveal">
          <span className="lj-progress-label">EPISODES · 01 — 07</span>
          <div className="lj-progress-track">
            <div ref={progressRef} className="lj-progress-fill" style={{ width: '18%' }} />
          </div>
        </div>
      </div>

      {/* Episode / Project Detail Modal */}
      {modalSelection && (
        <div
          className="lj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lj-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalSelection(null);
          }}
        >
          <div className="lj-modal">
            <div className="lj-modal__header">
              <div>
                <span className="ep-card__pill">
                  <span className="ep-card__dot" aria-hidden="true" />
                  <span>
                    {modalSelection.kind === 'project'
                      ? `${modalSelection.episode.episodeCode} · ${modalSelection.project.code}`
                      : `${modalSelection.episode.episodeCode} · ${modalSelection.episode.periodOrTag}`}
                  </span>
                </span>
                <h3 id="lj-modal-title" className="lj-modal__title">
                  {modalSelection.kind === 'project'
                    ? modalSelection.project.title
                    : modalSelection.episode.title}
                </h3>
                <p className="lj-modal__subtitle">
                  {modalSelection.kind === 'project'
                    ? 'Featured Builder Production'
                    : modalSelection.episode.subtitle}
                </p>
              </div>
              <button
                type="button"
                className="lj-modal__close"
                onClick={() => setModalSelection(null)}
              >
                ESC / CLOSE
              </button>
            </div>

            {modalSelection.kind === 'project' ? (
              <div className="lj-modal__body">
                <p className="lead-copy">“{modalSelection.project.description}”</p>
                <div className="lj-modal__box">
                  <span className="ep-inset-box__label">KEY CAPABILITIES &amp; ARCHITECTURE</span>
                  <ul className="lj-subcard__list">
                    {modalSelection.project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
                <div className="lj-modal__section">
                  <span className="ep-inset-box__label">TECHNOLOGIES</span>
                  <div className="ep-pill-matrix">
                    {modalSelection.project.technologies.map((tech) => (
                      <span key={tech} className="ep-tech-pill">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="lj-modal__body">
                <p className="lead-copy">“{modalSelection.episode.description}”</p>

                {modalSelection.episode.kind === 'academic' && (
                  <>
                    <div className="ep-inset-grid">
                      <div className="ep-inset-box">
                        <span className="ep-inset-box__label">INSTITUTION</span>
                        <span className="ep-inset-box__val">
                          {modalSelection.episode.institution}
                        </span>
                      </div>
                      <div className="ep-inset-box">
                        <span className="ep-inset-box__label">
                          {modalSelection.episode.metricLabel}
                        </span>
                        <span className="ep-inset-box__accent">
                          {modalSelection.episode.metricValue}
                        </span>
                      </div>
                    </div>
                    <div className="lj-modal__box">
                      <span className="ep-inset-box__label">EPISODE SUMMARY</span>
                      <ul className="lj-subcard__list">
                        {modalSelection.episode.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {modalSelection.episode.kind === 'foundations' && (
                  <>
                    <div className="lj-modal__box">
                      <span className="ep-inset-box__label">CORE TRACKS</span>
                      <ul className="lj-subcard__list">
                        {modalSelection.episode.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="lj-modal__section">
                      <span className="ep-inset-box__label">ALL 15 TECHNOLOGIES</span>
                      <div className="ep-pill-matrix">
                        {modalSelection.episode.technologies.map((tech) => (
                          <span key={tech} className="ep-tech-pill">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {modalSelection.episode.kind === 'exposure' && (
                  <div className="lj-modal__stack">
                    {modalSelection.episode.internships.map((intern) => (
                      <div key={intern.id} className="lj-modal__box">
                        <div className="lj-modal__box-head">
                          <span className="ep-inset-box__label">{intern.code}</span>
                          <span className="ep-inset-box__sub">{intern.duration}</span>
                        </div>
                        <div className="ep-inset-box__val">{intern.company}</div>
                        <span className="ep-inset-box__sub">{intern.location}</span>
                        <ul className="lj-subcard__list">
                          {intern.learnings.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {modalSelection.episode.kind === 'builder' && (
                  <div className="lj-modal__stack">
                    {modalSelection.episode.projects.map((proj) => (
                      <div key={proj.id} className="lj-modal__box">
                        <span className="ep-inset-box__label">{proj.code}</span>
                        <div className="ep-inset-box__val">{proj.title}</div>
                        <p className="ep-card__quote">“{proj.description}”</p>
                        <div className="ep-pill-matrix">
                          {proj.technologies.map((tech) => (
                            <span key={tech} className="ep-tech-pill">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {modalSelection.episode.kind === 'achiever' && (
                  <div className="lj-modal__stack">
                    {modalSelection.episode.achievements.map((ach) => (
                      <div key={ach.id} className="lj-modal__box">
                        <div className="lj-modal__box-head">
                          <span className="ep-inset-box__label">{ach.code}</span>
                          <span className="ep-stack-item__badge">{ach.badge}</span>
                        </div>
                        <div className="ep-inset-box__val">{ach.title}</div>
                        <ul className="lj-subcard__list">
                          {ach.details.map((d) => (
                            <li key={d}>{d}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="lj-modal__footer">
              <div className="lj-modal__nav">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => stepEpisode(-1)}
                >
                  ← PREV EPISODE
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => stepEpisode(1)}
                >
                  NEXT EPISODE →
                </button>
              </div>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setModalSelection(null)}
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
