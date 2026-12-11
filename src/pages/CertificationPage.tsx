import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import './CertificationPage.css';

interface Certificate {
  id: string;
  title: string;
  issuer: string;
  meta: string;
  image: string;
}

const CERTIFICATES: Certificate[] = [
  {
    id: 'nptel-cloud-computing',
    title: 'Cloud Computing — NPTEL Elite',
    issuer: 'NPTEL · IIT Kharagpur',
    meta: '12-Week Course · Jul – Oct 2026 · Score 87%',
    image: `${import.meta.env.BASE_URL}certification/nptl.png`,
  },
  {
    id: 'nptel-iot',
    title: 'Introduction to Internet of Things — NPTEL Elite (Top 5%)',
    issuer: 'NPTEL · IIT Kharagpur',
    meta: '12-Week Course · Jan – Apr 2026 · Score 88%',
    image: `${import.meta.env.BASE_URL}certification/nptl2.png`,
  },
  {
    id: 'fullstack-masterclass',
    title: 'Full Stack Development MasterClass',
    issuer: 'NoviTech R&D Private Limited',
    meta: '4-Month MasterClass · Dec 2025 – Mar 2026',
    image: `${import.meta.env.BASE_URL}certification/novitech.png`,
  },
  {
    id: 'mern-internship',
    title: 'MERN Stack Development Internship',
    issuer: 'NoviTech R&D Private Limited',
    meta: '4-Month Internship · Dec 2025 – Mar 2026',
    image: `${import.meta.env.BASE_URL}certification/mern.png`,
  },
  {
    id: 'java-course',
    title: 'Java — Course Completion',
    issuer: 'Tech Vedhu',
    meta: 'Course · May 2026 – Jun 2026',
    image: `${import.meta.env.BASE_URL}certification/java.jpeg`,
  },
  {
    id: 'ai-core-internship',
    title: 'The AI Core: From Data Insight to Intelligent APIs',
    issuer: 'Inspire Softech Solutions · Velammal Engineering College',
    meta: '2-Week Internship · Dec 2025',
    image: `${import.meta.env.BASE_URL}certification/twointern.png`,
  },
  {
    id: 'ml-inplant-training',
    title: 'In-Plant Training — Machine Learning & Software Fundamentals',
    issuer: 'Hacklab Solutions Private Limited',
    meta: 'In-Plant Training · Nov – Dec 2025',
    image: `${import.meta.env.BASE_URL}certification/hacklab.jpeg`,
  },
];

export function CertificationPage() {
  return (
    <div className="cert">
      <div className="container cert__inner">
        <Link to="/" className="cert__back">
          ← Back to Portfolio
        </Link>

        <header className="cert__hero">
          <p className="cert__kicker">Credentials · Verified Learning</p>
          <h1 className="cert__title">Certifications</h1>
          <p className="cert__tagline">
            Internships, masterclasses and training programs I have completed — each
            credential presented in its own frame.
          </p>
        </header>

        <ul className="cert__grid">
          {CERTIFICATES.map((cert, index) => (
            <li
              key={cert.id}
              className="cert-card reveal"
              style={{ '--stagger-index': index } as CSSProperties}
            >
              <a
                className="cert-card__frame"
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open the full ${cert.title} certificate`}
              >
                <img
                  src={cert.image}
                  alt={`${cert.title} — issued by ${cert.issuer}`}
                  loading="lazy"
                />
              </a>
              <div className="cert-card__body">
                <p className="cert-card__issuer">{cert.issuer}</p>
                <h2 className="cert-card__title">{cert.title}</h2>
                <p className="cert-card__meta">{cert.meta}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
