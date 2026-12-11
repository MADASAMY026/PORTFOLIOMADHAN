export type ServiceDiagramKind = 'fullstack' | 'java' | 'responsive' | 'database';

export interface ServiceCapability {
  index: string;
  tag: string;
  title: string;
  description: string;
  badges: string[];
  diagram: ServiceDiagramKind;
  image?: string;
}

export const SERVICES_HEADER = {
  sectionIndex: '05',
  kicker: '05 / SERVICES',
  heading: 'HOW I CAN HELP.',
  subtitle:
    'Turning ideas into functional, scalable, and user-focused digital experiences.',
} as const;

export const SERVICES_LIST: ServiceCapability[] = [
  {
    index: '01',
    tag: 'ARCHITECTURE · END-TO-END',
    title: 'FULL-STACK WEB DEVELOPMENT',
    description:
      'Building complete web applications from responsive frontend interfaces to structured backend services, API integrations, authentication systems, and reliable data management.',
    badges: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'Angular',
      'Node.js',
      'Express.js',
      'REST APIs',
    ],
    diagram: 'fullstack',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20full-stack%20web%20development%20poster%2C%20colorful%20code%20windows%20and%20API%20connections%2C%20servers%20and%20database%2C%20bright%20crimson%20and%20blue%20accents%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
  },
  {
    index: '02',
    tag: 'CORE ENGINEERING · LOGIC',
    title: 'JAVA & BACKEND LOGIC',
    description:
      'Developing structured programming solutions using object-oriented principles, data structures, algorithms, and logical problem-solving techniques.',
    badges: [
      'Java',
      'OOP',
      'DSA',
      'Problem Solving',
      'Algorithms',
      'Backend Logic',
    ],
    diagram: 'java',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20Java%20backend%20programming%20poster%2C%20colorful%20code%20braces%20and%20algorithm%20nodes%2C%20object-oriented%20class%20diagrams%2C%20bright%20crimson%20accent%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
  },
  {
    index: '03',
    tag: 'INTERFACE · ADAPTIVE UI',
    title: 'RESPONSIVE UI ENGINEERING',
    description:
      'Creating clean, modern, accessible, and mobile-friendly interfaces with thoughtful layouts, consistent typography, and smooth user interactions.',
    badges: [
      'HTML',
      'CSS',
      'JavaScript',
      'Angular',
      'Responsive Design',
      'UI Development',
    ],
    diagram: 'responsive',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20responsive%20UI%20design%20poster%2C%20colorful%20desktop%20tablet%20and%20mobile%20mockups%2C%20clean%20typography%20grids%2C%20bright%20crimson%20accent%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
  },
  {
    index: '04',
    tag: 'PERSISTENCE · DATA FLOW',
    title: 'DATABASE DESIGN & QUERIES',
    description:
      'Organizing application data using database structures, CRUD operations, efficient queries, and reliable database integration for web applications.',
    badges: [
      'MongoDB',
      'Firebase',
      'Firestore',
      'DBMS',
      'CRUD Operations',
      'Data Management',
    ],
    diagram: 'database',
    image:
      'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=vibrant%20digital%20painting%20database%20design%20poster%2C%20colorful%20database%20cylinder%20with%20data%20flow%20lines%20and%20query%20nodes%2C%20bright%20crimson%20accent%2C%20rich%20colors%2C%20bright%20cinematic%20lighting%2C%20high%20detail&image_size=portrait_4_3',
  },
];
