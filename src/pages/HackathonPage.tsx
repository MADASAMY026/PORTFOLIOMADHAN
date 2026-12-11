import { Link } from 'react-router-dom';
import './HackathonPage.css';

const REPO_URL = 'https://github.com/prabakarank2006/SIH-Visual-Perception';

const META = [
  { label: 'Problem Statement ID', value: 'SIH26171' },
  { label: 'Theme', value: 'Smart Automation' },
  { label: 'PS Category', value: 'Software' },
  { label: 'Team Name', value: 'The Phantom Nexus' },
  { label: 'Team ID', value: 'TBA' },
  { label: 'Institution', value: 'Velammal Engineering College' },
];

const SOLUTION = [
  {
    title: 'Visual Understanding',
    body: 'Our browser agent understands the webpage by looking at its elements and layout instead of depending only on fixed selectors.',
  },
  {
    title: 'Privacy Protection',
    body: 'Sensitive details like passwords, OTPs, personal information and private images are detected and hidden on the user’s device.',
  },
  {
    title: 'Smart Automation',
    body: 'The cleaned webpage is sent to an NVIDIA Vision-Language Model, which decides actions like click, type and scroll.',
  },
  {
    title: 'Selective Redaction',
    body: 'Only sensitive content is hidden. Normal images, logos and other public webpage elements are kept visible.',
  },
];

const APPROACH = [
  'Local Browser',
  'Privacy Detection',
  'AI Reasoning',
  'Client–Server Communication',
  'Safe Execution',
  'Task Verification',
];

const FEASIBILITY = [
  {
    title: 'Browser Support',
    body: 'WebGPU and WebAssembly can be used for lightweight processing inside modern browsers.',
  },
  {
    title: 'Resource Limits',
    body: 'Using smaller and optimized models helps reduce memory and processing needs.',
  },
  {
    title: 'PII Detection',
    body: 'Using both webpage information and visual analysis helps find sensitive data.',
  },
  {
    title: 'Dynamic Webpages',
    body: 'The page can be checked again when its layout or elements change.',
  },
  {
    title: 'Safe Actions',
    body: 'Only predefined actions are accepted and checked before execution.',
  },
  {
    title: 'Latency',
    body: 'Reducing image size and optimizing model processing can make the response faster.',
  },
];

const IMPACT = [
  {
    title: 'Privacy',
    body: 'Sensitive information like passwords, OTPs and personal details is detected and protected before transmission.',
  },
  {
    title: 'Productivity',
    body: 'Saves time and reduces manual effort in multi-step web workflows.',
  },
  {
    title: 'Safe Execution',
    body: 'AI-generated actions are validated locally before execution, reducing the risk of incorrect or unsafe actions.',
  },
  {
    title: 'Automation',
    body: 'Handles repetitive browser tasks such as searching, form filling and navigation automatically.',
  },
  {
    title: 'Flexibility',
    body: 'Visual understanding helps the agent work with different and changing webpage layouts.',
  },
  {
    title: 'Wide Applicability',
    body: 'Useful for education, government, healthcare, enterprise systems and personal productivity.',
  },
];

const REFERENCES = [
  'SIH26171 Problem Statement — ISRO',
  'ONNX Runtime Web',
  'Transformers.js',
  'WebGPU / WebAssembly',
  'NVIDIA NIM / vLLM',
  'Set-of-Marks Prompting — Yang et al., 2023',
];

const PROTOTYPE = [
  {
    title: 'Set-of-Marks Injection · Live Webpage',
    image: `${import.meta.env.BASE_URL}hackathon/prototype-set-of-marks.jpeg`,
    caption:
      'Numbered interactive tags are injected over every clickable element of a live Amazon.in page, letting the vision-language model ground and reason about actions instead of relying on fixed selectors. Images and photographs are masked by default (Zero-Trust Rule).',
    specs: [
      ['Server', 'http://127.0.0.1:8000'],
      ['VLM Model', 'meta/llama-3.2-11b-vision-instruct'],
      ['NVIDIA API Key', 'Configured'],
      ['Ping Latency', '40 ms'],
      ['Vision Model', 'ISRO-TinyVision-v1'],
      ['Local Latency', '12.4 ms'],
    ],
  },
  {
    title: 'Privacy Masking · Login Page',
    image: `${import.meta.env.BASE_URL}hackathon/prototype-privacy-masking.jpeg`,
    caption:
      'Sensitive inputs and passwords are detected and masked on-device before any data leaves the browser, while Set-of-Marks tags drive the autonomous task engine. Actions only run after user confirmation.',
    specs: [
      ['Server', 'http://127.0.0.1:8001'],
      ['VLM Model', 'meta/llama-3.2-11b-vision-instruct'],
      ['NVIDIA API Key', 'Configured'],
      ['Ping Latency', '105 ms'],
      ['Masking', 'Privacy + SoM (on-device)'],
      ['Execution', 'Actions require confirmation'],
    ],
  },
];

export function HackathonPage() {
  return (
    <section className="hackathon">
      <div className="container hackathon__inner">
        <Link to="/" className="hackathon__back">
          <span aria-hidden="true">←</span> BACK TO PORTFOLIO
        </Link>

        <header className="hackathon__hero">
          <span className="hackathon__kicker">
            SMART INDIA HACKATHON 2026 · SIH26171
          </span>
          <h1 className="hackathon__title">VISUAL PERCEPTION</h1>
          <p className="hackathon__ps">
            On-Device Visual Perception for Light-weight Browser Agents
          </p>
          <p className="hackathon__tagline">
            A privacy-preserving browser agent that understands webpages by sight,
            protects sensitive data on-device, and automates multi-step tasks.
          </p>
          <p className="hackathon__motto">Automate · Protect · Empower</p>

          <div className="hackathon__actions">
            <a
              className="hackathon__btn"
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
            >
              VIEW REPOSITORY <span aria-hidden="true">↗</span>
            </a>
            <Link to="/#projects" className="hackathon__btn hackathon__btn--ghost">
              BACK TO PROJECTS
            </Link>
          </div>

          <dl className="hackathon__meta">
            {META.map((item) => (
              <div key={item.label} className="hackathon__meta-item">
                <dt className="hackathon__meta-label">{item.label}</dt>
                <dd className="hackathon__meta-value">{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Prototype · Working Demo</h2>
          <p className="hackathon__lede">
            The ISRO Visual Agent running in the browser — on-device visual
            perception, Set-of-Marks grounding and privacy masking, powered by an
            NVIDIA vision-language backend.
          </p>
          <div className="hackathon__demos">
            {PROTOTYPE.map((demo) => (
              <figure key={demo.title} className="hackathon__demo">
                <div className="hackathon__demo-shot">
                  <img src={demo.image} alt={demo.title} loading="lazy" />
                </div>
                <figcaption className="hackathon__demo-body">
                  <h3 className="hackathon__card-title">{demo.title}</h3>
                  <p className="hackathon__card-body">{demo.caption}</p>
                  <dl className="hackathon__specs">
                    {demo.specs.map(([label, value]) => (
                      <div key={label} className="hackathon__spec">
                        <dt>{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Proposed Solution</h2>
          <div className="hackathon__grid">
            {SOLUTION.map((item) => (
              <article key={item.title} className="hackathon__card">
                <h3 className="hackathon__card-title">{item.title}</h3>
                <p className="hackathon__card-body">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Technical Approach</h2>
          <ol className="hackathon__steps">
            {APPROACH.map((step, idx) => (
              <li key={step} className="hackathon__step">
                <span className="hackathon__step-index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="hackathon__step-label">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Feasibility & Viability</h2>
          <div className="hackathon__grid">
            {FEASIBILITY.map((item) => (
              <article key={item.title} className="hackathon__card">
                <h3 className="hackathon__card-title">{item.title}</h3>
                <p className="hackathon__card-body">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Impact & Benefits</h2>
          <div className="hackathon__grid">
            {IMPACT.map((item) => (
              <article key={item.title} className="hackathon__card">
                <h3 className="hackathon__card-title">{item.title}</h3>
                <p className="hackathon__card-body">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">The Team · The Phantom Nexus</h2>
          <div className="hackathon__team reveal">
            <figure className="hackathon__team-photo">
              <img
                src={`${import.meta.env.BASE_URL}hackathon/team-photo.jpeg`}
                alt="The Phantom Nexus team at Velammal Engineering College, Internal SIH 2026"
                loading="lazy"
              />
              <figcaption className="hackathon__team-cap">
                <span className="hackathon__team-cap-title">
                  Internal SIH 2026 · Velammal Engineering College
                </span>
                <span className="hackathon__team-cap-sub">
                  Chennai, Tamil Nadu · 19 September 2026
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="hackathon__section">
          <h2 className="hackathon__section-title">Research & References</h2>
          <ul className="hackathon__refs">
            {REFERENCES.map((ref) => (
              <li key={ref} className="hackathon__ref">
                {ref}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

export default HackathonPage;
