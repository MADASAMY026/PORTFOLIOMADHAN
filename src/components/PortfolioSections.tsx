import { useEffect, useRef, useState } from 'react';
import {
  PROJECTS_COPY,
  SKILLS_COPY,
  type ProjectItem,
} from '../data/portfolio';
import { AboutSection } from './AboutSection';
import { ContactSection } from './ContactSection';
import { LearningJourneySection } from './LearningJourneySection';
import { ServicesSection } from './ServicesSection';
import './PortfolioSections.css';

interface PortfolioSectionsProps {
  onOpenContact: () => void;
}

export function PortfolioSections({ onOpenContact }: PortfolioSectionsProps) {
  const [activeGenreId, setActiveGenreId] = useState<string>(SKILLS_COPY.genres[0].id);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const activeGenre =
    SKILLS_COPY.genres.find((g) => g.id === activeGenreId) ?? SKILLS_COPY.genres[0];

  useEffect(() => {
    if (!activeProject) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setActiveProject(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  function handleTrackScroll() {
    const track = trackRef.current;
    const bar = progressBarRef.current;
    if (!track || !bar) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 0;
    bar.style.width = `${Math.max(18, ratio * 100)}%`;
  }

  function scrollTrackBy(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const step = Math.min(460, track.clientWidth * 0.85);
    track.scrollBy({ left: direction * step, behavior: 'smooth' });
  }

  return (
    <>
      {/* 01 — ABOUT ME */}
      <AboutSection />

      {/* 02 — MY LEARNING JOURNEY (CINEMATIC EPISODES) */}
      <LearningJourneySection />

      {/* 03 — MY SKILLS (GENRES UNIVERSE) */}
      <section id="skills" className="section-block">
        <div className="container">
          <div className="section-header-row reveal">
            <span className="section-kicker">{SKILLS_COPY.kicker}</span>
            <span className="section-index" aria-hidden="true">
              {SKILLS_COPY.sectionIndex}
            </span>
          </div>

          <div className="reveal">
            <h2 className="skills-universe-title">{SKILLS_COPY.heading}</h2>
          </div>

          <div className="editorial-grid skills-universe-grid reveal">
            <div
              className="col-left-5 skill-genres-nav"
              role="tablist"
              aria-label="Skill categories"
            >
              {SKILLS_COPY.genres.map((genre) => {
                const isActive = genre.id === activeGenre.id;
                return (
                  <button
                    key={genre.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`skill-genre-item${isActive ? ' is-active' : ''}`}
                    style={
                      isActive
                        ? ({ '--genre-accent': genre.accentColor } as React.CSSProperties)
                        : undefined
                    }
                    onClick={() => setActiveGenreId(genre.id)}
                  >
                    <span className="skill-genre-item__bar" aria-hidden="true" />
                    <span className="skill-genre-item__text">
                      <span className="skill-genre-item__title">{genre.title}</span>
                      <span className="skill-genre-item__sub">{genre.subtitle}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div
              className="col-right-7 skill-universe-panel"
              role="tabpanel"
              aria-label={activeGenre.title}
              style={{ '--genre-accent': activeGenre.accentColor } as React.CSSProperties}
            >
              <div className="skill-universe-panel__header">
                <div>
                  <span className="skill-universe-panel__eyebrow">
                    {activeGenre.index} / 0{SKILLS_COPY.genres.length} · SELECTED GENRE
                  </span>
                  <h3 className="skill-universe-panel__title">{activeGenre.title}</h3>
                </div>
                <span className="skill-universe-panel__count">
                  {activeGenre.skills.length} SKILLS
                </span>
              </div>

              <div className="skill-universe-cards">
                {activeGenre.skills.map((skill) => (
                  <div key={skill.name} className="skill-card">
                    <div className="skill-card__top">
                      <h4 className="skill-card__name">{skill.name}</h4>
                      <span className="skill-card__pct">{skill.level}%</span>
                    </div>

                    <p className="skill-card__desc">{skill.description}</p>

                    <div className="skill-card__bar-track" aria-hidden="true">
                      <div
                        className="skill-card__bar-fill"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — SELECTED WORK (ORIGINALS CAROUSEL) */}
      <section id="projects" className="section-block originals-section">
        <div className="container">
          <div className="section-header-row reveal">
            <span className="section-kicker">{PROJECTS_COPY.kicker}</span>
            <span className="section-index" aria-hidden="true">
              {PROJECTS_COPY.sectionIndex}
            </span>
          </div>

          <div className="originals-layout reveal">
            <div className="originals-intro">
              <span className="originals-eyebrow">{PROJECTS_COPY.eyebrow}</span>
              <h2 className="originals-heading">{PROJECTS_COPY.heading}</h2>
              <p className="originals-tagline">{PROJECTS_COPY.tagline}</p>
              <p className="muted-copy originals-subtitle">
                {PROJECTS_COPY.subtitle}
              </p>

              <div className="originals-controls">
                <span className="originals-browse-hint">
                  {PROJECTS_COPY.browseHint}
                </span>
                <div className="originals-arrows">
                  <button
                    type="button"
                    className="originals-arrow-btn"
                    onClick={() => scrollTrackBy(-1)}
                    aria-label="Scroll projects left"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="originals-arrow-btn"
                    onClick={() => scrollTrackBy(1)}
                    aria-label="Scroll projects right"
                  >
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="originals-track-wrap">
              <div
                ref={trackRef}
                className="originals-track"
                onScroll={handleTrackScroll}
              >
                {PROJECTS_COPY.items.map((project) => (
                  <article
                    key={project.index}
                    className="ep-card ep-card--build"
                    style={
                      project.image
                        ? {
                            backgroundImage: `linear-gradient(180deg, rgba(5, 5, 5, 0.42) 0%, rgba(5, 5, 5, 0.68) 50%, rgba(5, 5, 5, 0.9) 100%), url(${project.image})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            backgroundRepeat: 'no-repeat',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'border-box',
                          }
                        : undefined
                    }
                  >
                    <span className="ep-card__wm" aria-hidden="true">
                      {project.index}
                    </span>

                    <div className="ep-card__top">
                      <span className="ep-card__pill">
                        <span className="ep-card__dot" aria-hidden="true" />
                        <span>PRJ · {project.index}</span>
                        <span className="ep-card__period">{project.year}</span>
                      </span>

                      <div className="ep-card__actions">
                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ep-card__gh-btn"
                          >
                            OPEN ↗
                          </a>
                        )}
                        <button
                          type="button"
                          className="ep-card__view-btn"
                          onClick={() => setActiveProject(project)}
                          aria-label={`View ${project.title}`}
                        >
                          VIEW
                        </button>
                      </div>
                    </div>

                    <div className="ep-card__head">
                      <span className="ep-card__eyebrow">{project.category}</span>
                      <h3 className="ep-card__title">{project.shortTitle}</h3>
                      <p className="ep-card__quote">“{project.description}”</p>
                    </div>

                    <div className="ep-card__middle">
                      <div className="ep-inset-box ep-inset-box--single">
                        <span className="ep-inset-box__label">KEY CAPABILITY</span>
                        <span className="ep-inset-box__val">
                          {project.highlights[0]}
                        </span>
                      </div>

                      <div className="ep-pill-matrix" aria-label="Project stack">
                        {project.tech.map((t) => (
                          <span key={t} className="ep-tech-pill">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="ep-card__footer">
                      {project.tech.slice(0, 3).map((t) => (
                        <span key={t} className="ep-card__footer-pill">
                          {t}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="originals-progress-row reveal">
            <span className="originals-progress-label">
              {PROJECTS_COPY.progressLabel}
            </span>
            <div className="originals-progress-track">
              <div
                ref={progressBarRef}
                className="originals-progress-fill"
                style={{ width: '25%' }}
              />
            </div>
          </div>
        </div>
      </section>

      {activeProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveProject(null);
          }}
        >
          <div className="project-modal">
            <div className="project-modal__header">
              <div>
                <span className="original-card__category">
                  {activeProject.category} · {activeProject.year}
                </span>
                <h3 id="project-modal-title" className="project-modal__title">
                  {activeProject.title}
                </h3>
              </div>
              <button
                type="button"
                className="project-modal__close"
                onClick={() => setActiveProject(null)}
              >
                ESC / CLOSE
              </button>
            </div>

            <p className="lead-copy">{activeProject.description}</p>

            <div className="project-modal__highlights">
              <span className="work-row__details-label">
                ARCHITECTURE &amp; KEY HIGHLIGHTS
              </span>
              <ul className="work-row__highlights">
                {activeProject.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="original-card__tech">
              {activeProject.tech.map((t) => (
                <span key={t} className="original-card__pill">
                  {t}
                </span>
              ))}
            </div>

            <div className="contact-actions">
              {activeProject.url && (
                <a
                  href={activeProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  OPEN PROJECT ↗
                </a>
              )}
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setActiveProject(null)}
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 05 — SERVICES */}
      <ServicesSection onOpenContact={onOpenContact} />

      {/* 06 — CONTACT / CTA & FOOTER */}
      <ContactSection onOpenContact={onOpenContact} />
    </>
  );
}
