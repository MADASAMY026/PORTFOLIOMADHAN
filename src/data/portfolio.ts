export interface MetricItem {
  value: string;
  label: string;
}

export interface AboutBentoCard {
  index: string;
  label: string;
  title?: string;
  lines: string[];
  meta?: string;
}

export interface AboutAchievement {
  index: string;
  title: string;
  detail: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  description: string;
  tags: string[];
}

export interface SkillItem {
  name: string;
  description: string;
  level: number;
}

export interface SkillGenre {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accentColor: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  index: string;
  category: string;
  year: string;
  shortTitle: string;
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
  accentTheme: 'emerald' | 'blue' | 'crimson' | 'amber';
  iconKind: 'donor' | 'signal' | 'menu' | 'compass';
  url: string | null;
  image?: string;
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  deliverables: string[];
}

export const HERO_COPY = {
  statusTag: 'STUDENT & BUILDER · 01',
  introLabel: "HELLO, I'M",
  heading: 'MADASAMY',
  subtitle: 'JAVA DEVELOPER · FULL-STACK DEVELOPER',
  statement:
    'I build modern, responsive and user-focused digital experiences with clean code, creative problem solving and a passion for technology.',
  primaryCta: 'View My Work ↗',
  secondaryCta: 'Contact Me',
  scrollCue: 'SCROLL TO EXPLORE',
} as const;

export const KEY_METRICS: MetricItem[] = [
  { value: '4+', label: 'FULL-STACK BUILDS' },
  { value: '15+', label: 'TECH STACK' },
  { value: '7.85', label: 'B.E. CSE CGPA' },
  { value: '2', label: 'INDUSTRY TRAININGS' },
];

export const ABOUT_COPY = {
  sectionIndex: '01',
  kicker: '01 — ABOUT ME',
  heading: 'ABOUT ME',
  identityLine: 'MADASAMY S · COMPUTER SCIENCE STUDENT · ASPIRING FULL-STACK DEVELOPER',
  portraitSrc: `${import.meta.env.BASE_URL}frames/frame_0090.jpg`,
  portraitEyebrow: 'STARTING',
  portraitName: 'MADASAMY S',
  portraitTag: 'S01 · E01',
  quote:
    '“Passionate about building modern web applications, solving problems, and exploring new technologies. Focused on Java, Full-Stack Development, and creating meaningful digital experiences.”',
  attribution: '— Madasamy S',
  bentoCards: [
    {
      index: '01',
      label: 'EDUCATION',
      title: 'B.E. Computer Science',
      lines: ['Velammal Engineering College'],
      meta: '2024 – 2028 | CGPA 7.85',
    },
    {
      index: '02',
      label: 'TECH STACK',
      lines: [
        'Java · JavaScript · TypeScript',
        'Angular · Node.js · Express',
        'MongoDB · Firebase · Three.js',
      ],
    },
    {
      index: '03',
      label: 'EXPERIENCE',
      title: 'Industry Training & Internships',
      lines: ['Hacklab Solutions', 'Inspire Softtech Solutions'],
      meta: '2025',
    },
  ] as AboutBentoCard[],
  achievements: [
    {
      index: '01',
      title: 'AI Dynamica 26',
      detail: '3rd Place – Hackathon',
    },
    {
      index: '02',
      title: 'NPTEL',
      detail: 'IoT Silver Certificate – Top 5%',
    },
    {
      index: '03',
      title: 'AWS Educate',
      detail: '3 Certifications',
    },
  ] as AboutAchievement[],
  interests: [
    'Full-Stack Development',
    'Java & DSA',
    'Problem Solving',
  ],
} as const;

export const EDUCATION_COPY = {
  sectionIndex: '02',
  kicker: '02 — EDUCATION',
  heading: 'MY LEARNING JOURNEY',
  subtitle:
    'Education and continuous learning are the foundation of my development journey.',
  items: [
    {
      period: '2023 — PRESENT',
      degree: "Bachelor's Degree",
      institution: 'Velammal Engineering College',
      description:
        'Developing strong foundations in programming, computer science and software development.',
      tags: [
        'Programming',
        'DBMS',
        'DSA',
        'Web Development',
        'Full-Stack Web Development',
        'SQL',
      ],
    },
    {
      period: 'HIGHER SECONDARY',
      degree: 'Computer Science',
      institution: 'Ramaswamy Pillai Higher Secondary School',
      description:
        'Built my initial interest in computers, programming and technology.',
      tags: [],
    },
  ] as EducationItem[],
} as const;

export const SKILLS_COPY = {
  sectionIndex: '03',
  kicker: '03 — GENRES',
  heading: 'MY SKILL UNIVERSE.',
  genres: [
    {
      id: 'languages',
      index: '01',
      title: 'LANGUAGES',
      subtitle: '6 skills · From systems to the web',
      accentColor: '#E50920',
      skills: [
        {
          name: 'Java',
          description: 'Object-oriented programming and DSA',
          level: 80,
        },
        {
          name: 'JavaScript',
          description: 'Interactive and dynamic web applications',
          level: 85,
        },
        {
          name: 'TypeScript',
          description: 'Type-safe frontend and backend codebases',
          level: 80,
        },
        {
          name: 'Python',
          description: 'Backend development and automation',
          level: 75,
        },
        {
          name: 'HTML5',
          description: 'Semantic and accessible web structures',
          level: 90,
        },
        {
          name: 'CSS3',
          description: 'Responsive and modern UI design',
          level: 85,
        },
      ],
    },
    {
      id: 'frameworks',
      index: '02',
      title: 'FRAMEWORKS',
      subtitle: '4 skills · Frontend and backend',
      accentColor: '#3B82F6',
      skills: [
        {
          name: 'React',
          description: 'Component-driven UIs and state architecture',
          level: 80,
        },
        {
          name: 'Angular',
          description: 'Structured single-page TypeScript web apps',
          level: 75,
        },
        {
          name: 'Express',
          description: 'RESTful APIs, middleware and Node.js routing',
          level: 75,
        },
        {
          name: 'Flask',
          description: 'Lightweight Python web servers and live endpoints',
          level: 75,
        },
      ],
    },
    {
      id: 'databases',
      index: '03',
      title: 'DATABASES',
      subtitle: '3 skills · Relational and NoSQL',
      accentColor: '#10B981',
      skills: [
        {
          name: 'MongoDB',
          description: 'NoSQL database management and optimization',
          level: 75,
        },
        {
          name: 'SQL',
          description: 'Relational database design and queries',
          level: 75,
        },
        {
          name: 'SQLite',
          description: 'Lightweight embedded storage for web apps',
          level: 75,
        },
      ],
    },
    {
      id: 'tools',
      index: '04',
      title: 'TOOLS & WORKFLOW',
      subtitle: '3 skills · Versioning and UI craft',
      accentColor: '#F59E0B',
      skills: [
        {
          name: 'Git & GitHub',
          description: 'Version control and team collaboration',
          level: 70,
        },
        {
          name: 'REST APIs',
          description: 'Structured client-server integration',
          level: 75,
        },
        {
          name: 'UI Design',
          description: 'Clean, responsive editorial web interfaces',
          level: 80,
        },
      ],
    },
    {
      id: 'coursework',
      index: '05',
      title: 'COURSEWORK',
      subtitle: '5 skills · The foundations',
      accentColor: '#A855F7',
      skills: [
        {
          name: 'Data Structures & Algorithms',
          description: 'Core algorithmic problem solving and complexity',
          level: 80,
        },
        {
          name: 'DBMS',
          description: 'Relational modeling, indexing and normalization',
          level: 80,
        },
        {
          name: 'Object-Oriented Programming',
          description: 'Modular architecture and design principles in Java',
          level: 85,
        },
        {
          name: 'Full-Stack Web Development',
          description: 'End-to-end client, server and database delivery',
          level: 85,
        },
        {
          name: 'Software Engineering',
          description: 'Clean code, structured architecture and testing',
          level: 80,
        },
      ],
    },
  ] as SkillGenre[],
} as const;

export const PROJECTS_COPY = {
  sectionIndex: '04',
  kicker: '04 — SELECTED WORK',
  eyebrow: '6 PROJECTS · BUILT WITH PASSION',
  heading: 'MY BUILDS',
  tagline: 'Turning ideas into real-world digital experiences.',
  subtitle:
    'From full-stack web applications to interactive 3D experiences and AI-powered tools, I build projects that combine creativity, technology, and problem-solving. Explore my work, discover the technologies behind each project, and check out the source code on GitHub.',
  browseHint: 'SCROLL TO EXPLORE →',
  progressLabel: 'MY BUILDS',
  items: [
    {
      index: '01',
      category: '3D GAME · THREE.JS · FIREBASE',
      year: '2026',
      shortTitle: 'CRICKET PRO 3D',
      title: 'Cricket Pro 3D',
      description:
        'Browser-based 3D cricket game with interactive gameplay, AI opponents, multiplayer rooms, Firebase authentication, leaderboards, and live statistics.',
      tech: ['JavaScript', 'Three.js', 'Firebase', 'Vite', 'Capacitor'],
      highlights: [
        'Real-time 3D cricket gameplay rendered in the browser via Three.js',
        'AI opponents alongside multiplayer room support',
        'Firebase authentication, persistent leaderboards, and live match statistics',
      ],
      accentTheme: 'emerald',
      iconKind: 'compass',
      url: 'https://madasamy026.github.io/madhancricketgame',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20cricket%20poster%2C%20wooden%20cricket%20bat%20leaning%20beside%20three%20wooden%20stumps%20and%20a%20red%20leather%20cricket%20ball%20on%20a%20brown%20pitch%2C%20lush%20green%20stadium%20field%2C%20packed%20stadium%20crowd%2C%20bright%20blue%20sky%20with%20white%20clouds%20and%20palm%20trees%2C%20dramatic%20red%20and%20orange%20flags%20framing%20both%20sides%2C%20cinematic%20sports%20illustration%2C%20rich%20colors%2C%20high%20detail&image_size=portrait_4_3',
    },
    {
      index: '02',
      category: 'AI · FULL-STACK · MONGODB',
      year: '2026',
      shortTitle: 'MUNICIPAL COMPLAINT',
      title: 'Municipal Complaint Management Website',
      description:
        'Citizen-facing municipal complaint website for reporting civic issues, with real-time tracking and ward-level routing powered by REST APIs and MongoDB.',
      tech: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'Google Gemini API'],
      highlights: [
        'Real-time complaint status tracking for citizens and officials',
        'Ward-level routing and assignment of civic complaints',
        'Structured RESTful API endpoints built with Node.js and Express',
        'MongoDB & Mongoose schema modeling for complaint records with AI-assisted analysis',
      ],
      accentTheme: 'crimson',
      iconKind: 'donor',
      url: 'https://madasamy026.github.io/Medical-Compilant',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=3D%20render%20municipal%20smart%20city%20illustration%2C%20isometric%203D%20city%20map%20with%20buildings%20and%20ward%20zones%2C%20floating%203D%20complaint%20markers%20and%20dashboard%20panels%2C%20glossy%20claymorphism%20style%2C%20blue%20and%20teal%2C%20vibrant%20colors%2C%20bright%20studio%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    },
    {
      index: '03',
      category: 'BOOKING · ANGULAR · RXJS',
      year: '2026',
      shortTitle: 'TICKETGO',
      title: 'TicketGo',
      description:
        'Angular-based ticket booking application with search, filters, booking management, and responsive interfaces.',
      tech: ['Angular', 'TypeScript', 'RxJS'],
      highlights: [
        'Reactive search and multi-criteria filtering powered by RxJS',
        'Type-safe component architecture built with Angular and TypeScript',
        'End-to-end booking management across responsive desktop and mobile views',
      ],
      accentTheme: 'blue',
      iconKind: 'menu',
      url: 'https://madasamy026.github.io/ShenbagaDevi2.0-/',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20travel%20booking%20poster%2C%20airplane%20tickets%20and%20boarding%20passes%2C%20suitcase%2C%20bright%20blue%20sky%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    },
    {
      index: '04',
      category: 'STREAMING · NODE.JS · AUTH',
      year: '2026',
      shortTitle: 'STREAMFLIX',
      title: 'Streamflix',
      description:
        'Streaming-style web application with authentication, email verification, password reset, and video playback.',
      tech: ['Node.js', 'Express', 'Nodemailer', 'JavaScript'],
      highlights: [
        'Complete user authentication flow with secure session handling',
        'Automated email verification and password reset powered by Nodemailer',
        'Streaming-style media catalog and interactive video playback',
      ],
      accentTheme: 'amber',
      iconKind: 'signal',
      url: 'https://smartapp-weld.vercel.app',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20cinema%20streaming%20poster%2C%20large%20glowing%20movie%20screen%2C%20film%20reel%20and%20popcorn%2C%20warm%20red%20and%20amber%20lighting%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    },
    {
      index: '05',
      category: 'WEB · RESPONSIVE · UI',
      year: '2026',
      shortTitle: 'RESAURANT',
      title: 'Resaurant',
      description:
        'A modern restaurant website with a menu showcase, smooth navigation, and a fully responsive, mobile-first layout.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      highlights: [
        'Mobile-first restaurant landing experience',
        'Structured menu showcase with clean visual hierarchy',
        'Lightweight, dependency-free frontend for fast loads',
      ],
      accentTheme: 'emerald',
      iconKind: 'menu',
      url: 'https://madasamy026.github.io/Resaurant/',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20restaurant%20food%20poster%2C%20gourmet%20dishes%20on%20a%20table%20with%20fresh%20ingredients%2C%20warm%20golden%20ambience%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    },
    {
      index: '06',
      category: 'WEB · RESPONSIVE · UI',
      year: '2026',
      shortTitle: 'NEW DEVI RESTAURANT',
      title: 'New Devi Restaurant',
      description:
        'A restaurant web experience presenting the brand, dishes, and dining details through an elegant, fully responsive interface.',
      tech: ['HTML5', 'CSS3', 'JavaScript'],
      highlights: [
        'Elegant brand and dish presentation built for clarity',
        'Responsive layout across all screen sizes',
        'Fast, lightweight build with clean typography',
      ],
      accentTheme: 'blue',
      iconKind: 'compass',
      url: 'https://madasamy026.github.io/NEW-DEVI-RESTAURANT/',
      image:
        'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20Indian%20restaurant%20interior%20poster%2C%20warm%20colorful%20South%20Indian%20dining%20hall%20with%20brass%20lamps%2C%20wooden%20tables%2C%20kolam%20motifs%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    },
  ] as ProjectItem[],
} as const;

export const SERVICES_COPY = {
  sectionIndex: '05',
  kicker: '05 — SERVICES',
  heading: 'HOW I CAN HELP.',
  items: [
    {
      index: '01',
      title: 'FULL-STACK WEB DEVELOPMENT',
      description:
        'Building complete web applications from semantic, responsive frontend interfaces to structured backend routes and persistent data storage.',
      deliverables: ['TypeScript / React / Angular', 'Express / Node.js', 'HTML5 / CSS3'],
    },
    {
      index: '02',
      title: 'JAVA & BACKEND LOGIC',
      description:
        'Designing clean object-oriented architecture, algorithmic problem solving, and dependable server-side logic with strong DSA fundamentals.',
      deliverables: ['Java OOP', 'Data Structures', 'Clean Architecture'],
    },
    {
      index: '03',
      title: 'RESPONSIVE UI ENGINEERING',
      description:
        'Crafting modern, accessible, mobile-first web layouts with sharp typography, high contrast, and fast client-side interactions.',
      deliverables: ['UI Design', 'Responsive Grids', 'Cross-Browser QA'],
    },
    {
      index: '04',
      title: 'DATABASE DESIGN & QUERIES',
      description:
        'Structuring relational and NoSQL schemas, writing efficient queries, and managing application data cleanly across SQL and MongoDB.',
      deliverables: ['SQL / SQLite', 'MongoDB', 'DBMS Modeling'],
    },
  ] as ServiceItem[],
} as const;

export const CONTACT_COPY = {
  sectionIndex: '06',
  kicker: '06 — CONTACT',
  headingLines: ["LET'S BUILD", 'SOMETHING GREAT.'],
  description:
    'Looking for a motivated Java & Full-Stack Developer for internships, freelance web builds, or collaborative software projects? Let’s connect.',
  primaryCta: "Let's Talk ↗",
  emailLabel: 'DIRECT EMAIL',
  locationLabel: 'LOCATION',
  footerTagline: 'MADASAMY — JAVA DEVELOPER · FULL-STACK DEVELOPER',
  copyright: '© 2026 Madasamy',
} as const;
