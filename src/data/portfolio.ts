export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: 'Full-Stack' | 'Marketplace' | 'Frontend & UI';
  summary: string;
  repoUrl: string;
  liveUrl?: string;
  stack: string[];
  highlights: string[];
  architecture: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  period: string;
}

export const PROFILE = {
  name: 'Gurinder Singh',
  role: 'Full-Stack Developer',
  location: 'Chandigarh, India',
  email: 'gurinderjagga@gmail.com',
  github: 'https://github.com/gurinderjagga',
  linkedin: 'https://www.linkedin.com/in/gurinderjagga',
  summary:
    "I build full-stack web apps and enjoy the whole process—sketching a database schema, wiring up the backend, then getting the UI to feel right. React, Node/Express, and Flask are where I spend most of my time, usually with PostgreSQL underneath. I'd rather ship something smaller and well-tested than something big and shaky.",
  formspreeEndpoint: '',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#highlights' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stockflow',
    title: 'StockFlow',
    subtitle: 'Inventory & Invoicing Management',
    year: '2026',
    category: 'Full-Stack',
    summary:
      'Multi-company inventory and invoicing application where finalizing an invoice deducts stock atomically on a transactional PostgreSQL schema so numbers never drift.',
    repoUrl: 'https://github.com/gurinderjagga/inventory',
    stack: ['React', 'Express', 'PostgreSQL', 'JWT', 'PDFKit'],
    highlights: [
      'Multi-company architecture isolating inventory, invoices, and user sessions per organization.',
      'Atomic stock deduction on invoice finalization using transactional PostgreSQL schemas.',
      'JWT authentication stored in httpOnly cookies with live session checks and API rate limiting.',
      'Server-side invoice PDF generation via PDFKit.',
      '19+ integration test files running against real HTTP and PostgreSQL, including a concurrency test verifying FOR UPDATE row locks hold under load.',
    ],
    architecture:
      'React Client → Express REST API (rate limiting, httpOnly JWT + live session middleware) → PostgreSQL transactions (SELECT ... FOR UPDATE) → PDFKit stream output',
  },
  {
    id: 'phoenix',
    title: 'Phoenix',
    subtitle: 'Car Marketplace Platform',
    year: '2026',
    category: 'Marketplace',
    summary:
      'Full-stack marketplace for buying and selling cars with multi-criteria filtering, a reservation-to-order workflow, and a real-time admin dashboard.',
    repoUrl: 'https://github.com/gurinderjagga/phoenix',
    stack: ['React', 'Node.js', 'Express', 'Supabase', 'PostgreSQL'],
    highlights: [
      'Vehicle listings with granular filtering and an end-to-end reservation-to-order flow.',
      'Authentication handled via Supabase Auth with role-based access control (RBAC).',
      'Row Level Security (RLS) policies enforced directly at the PostgreSQL layer, not just in application code.',
      'Admin dashboard for managing inventory and orders from a single interface backed by a RESTful API.',
    ],
    architecture:
      'React Marketplace & Admin UI → Node.js / Express REST API → Supabase Auth + PostgreSQL with database-level RLS policies',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    subtitle: 'React 19 Frontend & Flask API',
    year: '2026',
    category: 'Frontend & UI',
    summary:
      'Component-based React 19 portfolio paired with a Flask REST API, subtle motion primitives, accessible project modals, and Formspree contact handling.',
    repoUrl: 'https://github.com/gurinderjagga/jagga_portfolio',
    liveUrl: '/',
    stack: ['React 19', 'Vite', 'Flask', 'Framer Motion', 'Formspree'],
    highlights: [
      'Modular React 19 frontend paired with a Flask REST API backend.',
      'Scroll-triggered transitions, accessible project modals, and responsive layouts built with Framer Motion.',
      'Serverless contact form delivery via Formspree with documented notes on performance and responsive design.',
    ],
    architecture:
      'React 19 + TypeScript + Vite → Flask REST API + Formspree serverless endpoint',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    items: ['JavaScript', 'C++', 'SQL', 'PHP'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    items: ['React.js', 'React 19', 'Vite', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: ['Node.js', 'Express.js', 'Flask', 'PHP', 'REST APIs'],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['PostgreSQL', 'Supabase', 'MySQL'],
  },
  {
    id: 'auth',
    title: 'Auth & Security',
    items: ['JWT', 'Supabase Auth', 'Role-Based Access Control', 'Row Level Security'],
  },
  {
    id: 'cloud',
    title: 'Cloud & DevOps',
    items: ['Vercel'],
  },
  {
    id: 'tools',
    title: 'Tools & Testing',
    items: ['Git', 'GitHub', 'PDFKit', 'Formspree', 'Integration Testing'],
  },
];

export const TECHNICAL_HIGHLIGHTS: string[] = [
  'Built and tested full-stack applications using React, Node.js, Express, Flask, PostgreSQL, and Supabase.',
  'Implemented JWT authentication, role-based access control, and Row Level Security down at the database level.',
  'Designed transactional PostgreSQL workflows and tested concurrency behavior with FOR UPDATE row-level locking rather than assuming correctness.',
  'Shipped REST APIs, admin dashboards, PDF invoice generation, serverless forms, and responsive interfaces across screen sizes.',
];

export const COURSEWORK: string[] = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Web Development',
  'Object-Oriented Programming',
  'Computer Networks',
  'Software Engineering',
];

export const EDUCATION: EducationItem[] = [
  {
    shortDegree: 'B.C.A.',
    degree: 'Bachelor of Computer Applications',
    institution: 'Panjab University',
    location: 'Chandigarh',
    period: '2023 – 2026',
  },
  {
    shortDegree: 'M.C.A.',
    degree: 'Master of Computer Applications',
    institution: 'Panjab University',
    location: 'Chandigarh',
    period: 'Expected 2028',
  },
];
