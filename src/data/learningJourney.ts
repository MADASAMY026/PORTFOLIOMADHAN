export type JourneySeason = 'all' | 'S01' | 'S02' | 'S03';

export interface JourneyEpisodeBase {
  id: string;
  season: 'S01' | 'S02' | 'S03';
  episodeCode: string;
  number: string;
  title: string;
  periodOrTag: string;
  subtitle: string;
  description: string;
  tags: string[];
  accentHue: string;
  image?: string;
}

export interface AcademicEpisode extends JourneyEpisodeBase {
  kind: 'academic';
  institution: string;
  metricLabel: string;
  metricValue: string;
  highlights: string[];
}

export interface FoundationsEpisode extends JourneyEpisodeBase {
  kind: 'foundations';
  category: string;
  technologies: string[];
  highlights: string[];
}

export interface InternshipEntry {
  id: string;
  code: string;
  company: string;
  location: string;
  duration: string;
  learnings: string[];
}

export interface BuilderProjectEntry {
  id: string;
  code: string;
  title: string;
  description: string;
  technologies: string[];
  highlights: string[];
}

export interface AchievementEntry {
  id: string;
  code: string;
  title: string;
  badge: string;
  details: string[];
}

export interface ExposureEpisode extends JourneyEpisodeBase {
  kind: 'exposure';
  internships: InternshipEntry[];
}

export interface BuilderEpisode extends JourneyEpisodeBase {
  kind: 'builder';
  projects: BuilderProjectEntry[];
}

export interface AchieverEpisode extends JourneyEpisodeBase {
  kind: 'achiever';
  achievements: AchievementEntry[];
}

export type LearningEpisode =
  | AcademicEpisode
  | FoundationsEpisode
  | ExposureEpisode
  | BuilderEpisode
  | AchieverEpisode;

export const LEARNING_JOURNEY_HERO = {
  sectionIndex: '02',
  kicker: '02 — CAREER DOCUSERIES · 7 EPISODES',
  title: 'MY LEARNING JOURNEY',
  subtitle:
    'Every step, every challenge, and every project has shaped my journey as a developer.',
} as const;

export const SEASON_FILTERS: Array<{ id: JourneySeason; label: string }> = [
  { id: 'all', label: 'ALL EPISODES · 07' },
  { id: 'S01', label: 'S01 · ACADEMICS & CORE' },
  { id: 'S02', label: 'S02 · INDUSTRY & BUILDS' },
  { id: 'S03', label: 'S03 · ACHIEVEMENTS' },
];

export const LEARNING_EPISODES: LearningEpisode[] = [
  {
    id: 'ep-01',
    kind: 'academic',
    season: 'S01',
    episodeCode: 'S01 · E01',
    number: '01',
    title: 'THE ENGINEER',
    periodOrTag: '2024 – 2028',
    subtitle: 'B.E. Computer Science and Engineering',
    institution: 'Velammal Engineering College, Chennai.',
    metricLabel: 'CGPA',
    metricValue: '7.85 / 10',
    description:
      'Building my future through computer science, programming, problem-solving, and continuous learning.',
    tags: ['B.E. CSE', 'CGPA 7.85', 'Computer Science'],
    accentHue: 'rgba(229, 9, 32, 0.24)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20computer%20science%20engineering%20poster%2C%20sunny%20college%20campus%20with%20laptop%20and%20code%2C%20glowing%20circuits%20and%20books%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    highlights: [
      'Pursuing B.E. Computer Science and Engineering (2024 – 2028)',
      'Institution: Velammal Engineering College, Chennai',
      'Current Academic Standing: CGPA 7.85 / 10',
      'Focus on problem-solving, software engineering, and practical project building',
    ],
  },
  {
    id: 'ep-02',
    kind: 'foundations',
    season: 'S01',
    episodeCode: 'S01 · E02',
    number: '02',
    title: 'THE FOUNDATIONS',
    periodOrTag: 'TECHNICAL LEARNING',
    subtitle: 'Core Languages, Stacks & CS Concepts',
    category: 'Technical Learning',
    description:
      'Developing strong technical foundations through programming, data structures, algorithms, databases, and modern web technologies.',
    technologies: [
      'C',
      'C++',
      'Java',
      'JavaScript',
      'TypeScript',
      'HTML',
      'CSS',
      'Angular',
      'Node.js',
      'Express',
      'MongoDB',
      'Firebase',
      'Three.js',
      'DSA',
      'OOP',
    ],
    tags: ['15 Technologies', 'DSA & OOP', 'Full-Stack Web'],
    accentHue: 'rgba(185, 28, 28, 0.24)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20programming%20foundations%20poster%2C%20colorful%20floating%20code%20symbols%20of%20many%20programming%20languages%2C%20data%20structures%20and%20algorithms%20grid%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    highlights: [
      'Systems & Core Languages: C, C++, Java, JavaScript, TypeScript',
      'Frontend & 3D Web: HTML, CSS, Angular, Three.js',
      'Backend & Data Layers: Node.js, Express, MongoDB, Firebase',
      'Computer Science Fundamentals: Data Structures & Algorithms (DSA) and Object-Oriented Programming (OOP)',
    ],
  },
  {
    id: 'ep-03',
    kind: 'academic',
    season: 'S01',
    episodeCode: 'S01 · E03',
    number: '03',
    title: 'THE BEGINNING',
    periodOrTag: '2024',
    subtitle: 'Higher Secondary Certificate (12th)',
    institution: 'Ramaswamy Pillai Higher Secondary School.',
    metricLabel: 'PERCENTAGE',
    metricValue: '80%',
    description:
      'My interest in computers and technology continued to grow during my higher secondary education.',
    tags: ['HSC (12th)', '80%', '2024'],
    accentHue: 'rgba(229, 9, 32, 0.2)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20school%20computing%20poster%2C%20desktop%20computer%20on%20a%20study%20desk%20with%20colorful%20books%20and%20notebook%2C%20warm%20bright%20lighting%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    highlights: [
      'Qualification: Higher Secondary Certificate (12th)',
      'Institution: Ramaswamy Pillai Higher Secondary School',
      'Score Achieved: 80% (2024)',
      'Deepened early passion for computing and problem solving',
    ],
  },
  {
    id: 'ep-04',
    kind: 'academic',
    season: 'S01',
    episodeCode: 'S01 · E04',
    number: '04',
    title: 'THE FIRST STEP',
    periodOrTag: '2022',
    subtitle: 'Secondary School Leaving Certificate (10th)',
    institution: 'Ramaswamy Pillai Higher Secondary School.',
    metricLabel: 'PERCENTAGE',
    metricValue: '82%',
    description:
      'The beginning of my academic journey, where I developed the foundation for my future education.',
    tags: ['SSLC (10th)', '82%', '2022'],
    accentHue: 'rgba(153, 27, 27, 0.22)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20first%20step%20in%20education%20poster%2C%20school%20computer%20and%20colorful%20notebooks%20on%20a%20classroom%20desk%2C%20warm%20bright%20lighting%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    highlights: [
      'Qualification: Secondary School Leaving Certificate (10th)',
      'Institution: Ramaswamy Pillai Higher Secondary School',
      'Score Achieved: 82% (2022)',
      'Established the discipline and academic foundation for engineering studies',
    ],
  },
  {
    id: 'ep-05',
    kind: 'exposure',
    season: 'S02',
    episodeCode: 'S02 · E05',
    number: '05',
    title: 'INDUSTRY EXPOSURE',
    periodOrTag: 'INTERNSHIPS · 2025',
    subtitle: 'Applied Machine Learning, AI Core & Engineering Practices',
    description:
      'Hands-on industry internships applying machine learning workflows, data insights, and intelligent API concepts in real environments.',
    tags: ['Hacklab Solutions', 'Inspire Softtech', 'Nov – Dec 2025'],
    accentHue: 'rgba(229, 9, 32, 0.25)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20industry%20internship%20poster%2C%20bright%20modern%20tech%20office%20with%20colorful%20machine%20learning%20data%20charts%20and%20neural%20network%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    internships: [
      {
        id: 'intern-01',
        code: 'INTERNSHIP 01',
        company: 'Hacklab Solutions Private Limited',
        location: 'Bengaluru, Karnataka',
        duration: '24 November – 8 December 2025',
        learnings: [
          'Basic Machine Learning',
          'Dataset preprocessing',
          'Basic model-building workflows',
          'Software fundamentals',
          'Industry development practices',
        ],
      },
      {
        id: 'intern-02',
        code: 'INTERNSHIP 02',
        company: 'Inspire Softtech Solutions',
        location: 'Chennai, Tamil Nadu',
        duration: '1 – 12 December 2025',
        learnings: [
          'AI Core',
          'Data Insight',
          'Intelligent API Concepts',
        ],
      },
    ],
  },
  {
    id: 'ep-06',
    kind: 'builder',
    season: 'S02',
    episodeCode: 'S02 · E06',
    number: '06',
    title: 'THE BUILDER',
    periodOrTag: 'REAL PROJECTS · 04',
    subtitle: 'Interactive 3D Games, AI Platforms & Full-Stack Web Apps',
    description:
      'Shipping real-world applications spanning browser 3D gaming, Gemini AI complaint workflows, Angular booking interfaces, and streaming authentication.',
    tags: ['Cricket Pro 3D', 'Medical CMS', 'TicketGo', 'Streamflix'],
    accentHue: 'rgba(229, 9, 32, 0.26)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20software%20builder%20poster%2C%20colorful%20glowing%20app%20windows%20and%203D%20game%20scenes%2C%20code%20and%20gears%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    projects: [
      {
        id: 'proj-cricket',
        code: 'PROJECT 01',
        title: 'CRICKET PRO 3D',
        description:
          'Developed a browser-based 3D cricket game with interactive gameplay, AI opponents, multiplayer rooms, Firebase authentication, leaderboards, and live statistics.',
        technologies: ['JavaScript', 'Three.js', 'Firebase', 'Vite', 'Capacitor'],
        highlights: [
          'Real-time 3D cricket gameplay rendered in the browser via Three.js',
          'AI opponents alongside multiplayer room support',
          'Firebase authentication, persistent leaderboards, and live match statistics',
          'Bundled with Vite and packaged for cross-platform reach with Capacitor',
        ],
      },
      {
        id: 'proj-medical',
        code: 'PROJECT 02',
        title: 'MEDICAL COMPLAINT MANAGEMENT SYSTEM',
        description:
          'Built a complaint management platform with REST APIs, MongoDB integration, and Google Gemini AI-powered complaint analysis.',
        technologies: [
          'Node.js',
          'Express',
          'MongoDB',
          'Mongoose',
          'Google Gemini API',
        ],
        highlights: [
          'Structured RESTful API endpoints built with Node.js and Express',
          'MongoDB & Mongoose schema modeling for medical complaint records',
          'Automated AI-powered complaint analysis using Google Gemini API',
        ],
      },
      {
        id: 'proj-ticketgo',
        code: 'PROJECT 03',
        title: 'TICKETGO',
        description:
          'Created an Angular-based ticket booking application with search, filters, booking management, and responsive interfaces.',
        technologies: ['Angular', 'TypeScript', 'RxJS'],
        highlights: [
          'Reactive search and multi-criteria filtering powered by RxJS',
          'Type-safe component architecture built with Angular and TypeScript',
          'End-to-end booking management across responsive desktop and mobile views',
        ],
      },
      {
        id: 'proj-streamflix',
        code: 'PROJECT 04',
        title: 'STREAMFLIX',
        description:
          'Developed a streaming-style web application with authentication, email verification, password reset, and video playback.',
        technologies: ['Node.js', 'Express', 'Nodemailer', 'JavaScript'],
        highlights: [
          'Complete user authentication flow with secure session handling',
          'Automated email verification and password reset powered by Nodemailer',
          'Streaming-style media catalog and interactive video playback',
        ],
      },
    ],
  },
  {
    id: 'ep-07',
    kind: 'achiever',
    season: 'S03',
    episodeCode: 'S03 · E07',
    number: '07',
    title: 'THE ACHIEVER',
    periodOrTag: 'HONORS & CERTIFICATIONS',
    subtitle: 'Hackathon Podium, NPTEL Top 5% & AWS Educate Credentials',
    description:
      'Recognized across competitive hackathon innovation, national IoT certification, and foundational cloud & generative AI milestones.',
    tags: ['AI Dynamica 26', 'NPTEL Top 5%', 'AWS Educate'],
    accentHue: 'rgba(229, 9, 32, 0.24)',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20achievement%20awards%20poster%2C%20golden%20trophy%20and%20medals%20with%20certificates%2C%20spotlight%20and%20colorful%20confetti%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
    achievements: [
      {
        id: 'ach-01',
        code: 'ACHIEVEMENT 01',
        title: 'AI Dynamica 26 Hackathon',
        badge: '3rd Place',
        details: ['3rd Place – AI Dynamica 26 Hackathon.'],
      },
      {
        id: 'ach-02',
        code: 'ACHIEVEMENT 02',
        title: 'NPTEL – Introduction to Internet of Things (IoT)',
        badge: 'Silver Certificate · Top 5%',
        details: [
          'NPTEL – Introduction to Internet of Things (IoT).',
          'Silver Certificate – Top 5%.',
        ],
      },
      {
        id: 'ach-03',
        code: 'ACHIEVEMENT 03',
        title: 'AWS Educate',
        badge: '3 Cloud & AI Badges',
        details: [
          'Introduction to Cloud 101',
          'Introduction to Generative AI',
          'Machine Learning Foundations',
        ],
      },
    ],
  },
];
