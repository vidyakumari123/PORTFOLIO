export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI & Next.js' | 'Enterprise & SAP' | 'Cloud & Backend';
  featured: boolean;
  period: string;
  role: string;
  summary: string;
  problem: string;
  solution: string;
  tech: string[];
  metrics: { label: string; value: string }[];
  highlights: string[];
  architecture: { step: string; label: string; detail: string }[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
  mockupType: 'prept' | 'vendor' | 'invoice' | 'nic';
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  role: string;
  organization: string;
  location: string;
  period: string;
  badge?: string;
  summary: string;
  highlights: string[];
  tech?: string[];
}

export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend & DB' | 'AI & MCP' | 'Cloud & Testing' | 'Languages';
  level: number; // 0-100
  note: string;
}

export const PROFILE = {
  name: 'Vidya Kumari',
  initials: 'VK',
  title: 'Software Development Engineer',
  roles: [
    'Software Development Engineer',
    'Frontend Architect (React / Next.js)',
    'Full-Stack TypeScript Builder',
    'AI-Native Workflow Engineer',
  ],
  location: 'Bengaluru, Karnataka, India',
  hometown: 'Patna, Bihar',
  availability: 'Immediate / 15 Days Notice',
  relocation: 'Bengaluru · Open to Relocate',
  experienceYears: '2.6+',
  experienceLabel: 'Nearly 3 Years',
  email: 'vidyakumari4me@gmail.com',
  altEmail: 'vidyasharmakumari2022@gmail.com',
  phone: '+91-8210715451',
  phoneRaw: '+918210715451',
  portrait: '/images/vidya-portrait.jpg',
  github: 'https://github.com/vidyakumari123',
  linkedin: 'https://www.linkedin.com/in/vidya-kumari-54620624a/',
  resumeDrive:
    'https://drive.google.com/file/d/1tBvRZsYM6z4yCjbkmBemQrCTSb9AvJNY/view?usp=sharing',
  tagline:
    'I engineer fast, accessible, production-grade web applications — combining sharp React & Next.js craftsmanship, resilient Node.js APIs, and AI-assisted delivery.',
  subTagline:
    'From optimizing Core Web Vitals for +35% organic growth to building real-time AI platforms and SAP-synced enterprise portals, I turn complex requirements into clean, reliable software.',
  bio: 'Full-stack Software Development Engineer at Grithika Labs with nearly 3 years of experience shipping end-to-end product modules. Obsessed with Core Web Vitals, clean component architecture, automated E2E quality, and modern AI workflows (Claude, Cursor, MCP). M.C.A. graduate from NIT Raipur (8.19 GPA).',
};

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  subtitle: string;
  date: string;
  credentialId: string;
  signedBy: string;
  summary: string;
  skills: string[];
  image: string;
  downloadUrl: string;
  downloadLabel: string;
  badge: string;
}

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'learntube-js-css',
    title: 'JavaScript and CSS',
    issuer: 'LearnTube.ai · P.E.A.K.S.',
    subtitle: 'Certificate of Completion — Assessed in Real Job Scenarios',
    date: '28 Dec 2026',
    credentialId: 'LT-G4G6-PXMH',
    signedBy: 'Shronit Ladhani & Gargi Ruparelia (Co-Founders)',
    summary:
      'Validated hands-on proficiency in modern JavaScript (ES6+), DOM engineering, asynchronous workflows, responsive CSS architecture, and real-world frontend problem solving.',
    skills: ['JavaScript (ES6+)', 'CSS3 & Layouts', 'Responsive UI', 'Problem Solving'],
    image: '/certificates/learntube-js-css.jpg',
    downloadUrl: '/certificates/learntube-js-css.jpg',
    downloadLabel: 'Download Image',
    badge: 'Skill Assessed',
  },
  {
    id: 'nic-patna',
    title: 'On-Job Training — Social Audit Society Portal',
    issuer: 'National Informatics Centre (NIC), Patna',
    subtitle: 'Digital Government Research Centre · Ministry of Electronics & IT',
    date: '20 Jun 2023',
    credentialId: 'NIC (BRSC)/DGRC/TRAIN/125/2023',
    signedBy: 'Mr. N.K. Tiwary (Director IT, Scientist-E, NIC Bihar)',
    summary:
      'Completed 6 months of intensive on-job engineering training (05 Jan 2023 – 20 Jun 2023) contributing to the Rural Development Department, Bihar Social Audit Society Portal using Visual Studio 2022 and PostgreSQL.',
    skills: ['C#', 'PostgreSQL', 'Visual Studio 2022', 'GovTech Systems'],
    image: '/certificates/nic-patna-certificate.jpg',
    downloadUrl: '/certificates/nic-patna-certificate.pdf',
    downloadLabel: 'Open Official PDF',
    badge: 'Govt. of India',
  },
];

export const ENGINEERING_STEPS = [
  {
    step: '01',
    title: 'Scope & Design First',
    desc: 'Break wireframes and product specs into clear component contracts, API schemas, and measurable performance goals before writing code.',
  },
  {
    step: '02',
    title: 'Build & AI-Accelerate',
    desc: 'Write clean TypeScript, reusable React hooks, and resilient Node.js APIs — using Claude, Cursor, and MCP workflows to move fast without cutting corners.',
  },
  {
    step: '03',
    title: 'Verify & Secure',
    desc: 'Cover critical user flows with Playwright E2E tests, strict JWT/RBAC permissions, schema validation, and Arcjet-style API rate limiting.',
  },
  {
    step: '04',
    title: 'Ship & Optimize CWV',
    desc: 'Automate releases via Docker & Azure CI/CD, monitor LCP/CLS/INP in production, and continuously trim bundles for speed and SEO growth.',
  },
];

export const EXPLORING_NEXT = [
  { label: 'Agentic AI & MCP Servers', tag: 'Active' },
  { label: 'Distributed System Design', tag: 'Deep Dive' },
  { label: 'Next.js Edge & Streaming RSC', tag: 'Hands-On' },
  { label: 'Web Accessibility (WCAG 2.2)', tag: 'Practice' },
];

export const IMPACT_METRICS = [
  {
    value: 35,
    prefix: '+',
    suffix: '%',
    label: 'Organic Traffic',
    sub: 'Via Core Web Vitals & SSR',
  },
  {
    value: 40,
    prefix: '+',
    suffix: '%',
    label: 'E2E Test Coverage',
    sub: 'Playwright automation suite',
  },
  {
    value: 15,
    prefix: '',
    suffix: '+',
    label: 'Reusable UI Modules',
    sub: 'Custom hooks & design patterns',
  },
  {
    value: 99,
    prefix: '~',
    suffix: '%',
    label: 'API Abuse Blocked',
    sub: 'Arcjet + Clerk RBAC on Prept',
  },
  {
    value: 5000,
    prefix: '',
    suffix: '+',
    label: 'Supplier Records',
    sub: 'Synced live with SAP ERP',
  },
  {
    value: 70,
    prefix: '~',
    suffix: '%',
    label: 'Faster Evaluations',
    sub: 'AI-driven interview feedback',
  },
];

export const CORE_WEB_VITALS = {
  before: {
    label: 'Before Optimization',
    lcp: { value: '3.9s', score: 48, status: 'Poor' },
    cls: { value: '0.24', score: 54, status: 'Needs Work' },
    inp: { value: '310ms', score: 52, status: 'Needs Work' },
    bundle: { value: '480 KB', pct: 100 },
    seo: 'Page 2 Rankings',
    lighthouse: 64,
    notes: [
      'Unoptimized monolithic client bundle slowing first paint',
      'Client-side only rendering delaying SEO crawlers',
      'Layout shifts on dynamic cards and media elements',
    ],
  },
  after: {
    label: 'After Optimization',
    lcp: { value: '1.6s', score: 96, status: 'Good' },
    cls: { value: '0.02', score: 99, status: 'Good' },
    inp: { value: '88ms', score: 95, status: 'Good' },
    bundle: { value: '288 KB', pct: 60 },
    seo: 'Top 5 Rankings (+35% traffic)',
    lighthouse: 97,
    notes: [
      'Route-level code splitting & tree-shaking cut bundle ~40%',
      'Server-side rendering & Next.js RSC accelerated TTFB & SEO',
      'Reserved aspect ratios & memoized components eliminated CLS',
    ],
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'prept',
    title: 'Prept',
    subtitle: 'AI Mock Interview Platform',
    category: 'AI & Next.js',
    featured: true,
    period: '2025 – 2026',
    role: 'Lead Architect & Full-Stack Developer',
    summary:
      'A real-time, AI-powered mock interview platform built with Next.js 16, React 19, Stream SDK, Prisma, PostgreSQL, Clerk, and Arcjet — delivering automated feedback, WCAG-compliant UI, and enterprise-grade API protection.',
    problem:
      'Job seekers struggle to get realistic, structured technical interview practice with instant actionable feedback, while public interview booking endpoints are frequent targets for bot abuse.',
    solution:
      'Architected a real-time video & audio room platform using Stream SDK with AI-generated role-specific questions and automated rubric feedback. Secured all booking flows with Clerk RBAC + Arcjet rate limiting and synced interviewer availability via webhooks.',
    tech: [
      'Next.js 16',
      'React 19',
      'Tailwind v4',
      'Shadcn UI',
      'Prisma',
      'PostgreSQL',
      'Clerk',
      'Stream SDK',
      'Arcjet',
    ],
    metrics: [
      { label: 'Evaluation Speed', value: '~70% faster' },
      { label: 'API Abuse Blocked', value: '~99%' },
      { label: 'Bundle Size Cut', value: '~40%' },
      { label: 'Accessibility', value: 'WCAG 2.1 AA' },
    ],
    highlights: [
      'Real-time interview rooms powered by Stream SDK with live AI question generation and structured scoring feedback.',
      'Clerk RBAC + Arcjet bot protection and sliding-window rate limiting blocking ~99% of automated API abuse.',
      'Webhook-driven database synchronization keeping interviewer calendars and booking slots strongly consistent.',
      'Next.js 16 Server Components + Shadcn UI reduced client JavaScript bundle size by ~40% with full keyboard accessibility.',
    ],
    architecture: [
      { step: '01', label: 'Edge Shield', detail: 'Arcjet WAF & Rate Limiter' },
      { step: '02', label: 'Auth & RBAC', detail: 'Clerk Sessions + Webhooks' },
      { step: '03', label: 'App Layer', detail: 'Next.js 16 RSC + React 19' },
      { step: '04', label: 'Realtime & AI', detail: 'Stream SDK + Feedback Engine' },
      { step: '05', label: 'Persistence', detail: 'Prisma ORM + PostgreSQL' },
    ],
    liveUrl: 'https://ai-interview-a7ke.vercel.app/',
    githubUrl: 'https://github.com/vidyakumari123/AI-Interview',
    accent: 'from-emerald-500/20 via-cyan-500/15 to-indigo-500/20',
    mockupType: 'prept',
  },
  {
    id: 'vendor-portal',
    title: 'Vendor Portal & SAP Integration',
    subtitle: 'Enterprise Supplier Onboarding & PO Sync',
    category: 'Enterprise & SAP',
    featured: true,
    period: 'Grithika Labs',
    role: 'Software Development Engineer',
    summary:
      'End-to-end supplier onboarding platform and real-time purchase order dashboard integrated directly with SAP ERP REST APIs, replacing manual spreadsheets across 5,000+ supplier records.',
    problem:
      'Manual spreadsheet-based vendor onboarding and PO reconciliation caused multi-day bottlenecks, inconsistent compliance documentation, and slow release cycles.',
    solution:
      'Built a modular React.js + TypeScript + Material UI portal backed by secured Node.js/Express.js REST APIs synced live with SAP ERP. Containerized with Docker and automated via Azure CI/CD.',
    tech: [
      'React.js',
      'TypeScript',
      'Material UI',
      'Node.js',
      'Express.js',
      'SAP ERP APIs',
      'JWT / RBAC',
      'Docker',
      'Azure CI/CD',
    ],
    metrics: [
      { label: 'Onboarding Turnaround', value: '~80% faster' },
      { label: 'Records Managed', value: '5,000+' },
      { label: 'Reconciliation Time', value: '~60% less' },
      { label: 'Service Uptime', value: '~99.9%' },
    ],
    highlights: [
      'Automated supplier onboarding and document verification workflows slashed turnaround time by ~80%.',
      'Real-time React.js / TypeScript purchase order dashboards synced bi-directionally with SAP ERP REST APIs.',
      'Granular JWT & RBAC security with schema validation achieving ~99.9% service uptime.',
      'Containerized services with Docker and automated Azure DevOps pipelines accelerating releases by ~30%.',
    ],
    architecture: [
      { step: '01', label: 'Supplier UI', detail: 'React + TS + Material UI' },
      { step: '02', label: 'API Gateway', detail: 'JWT / RBAC + Schema Val.' },
      { step: '03', label: 'Node Services', detail: 'Express.js Orchestrator' },
      { step: '04', label: 'ERP Sync', detail: 'SAP REST API Connectors' },
      { step: '05', label: 'CI/CD', detail: 'Docker + Azure DevOps' },
    ],
    accent: 'from-cyan-500/20 via-blue-500/15 to-indigo-500/20',
    mockupType: 'vendor',
  },
  {
    id: 'invoice-platform',
    title: 'AI Invoice Processing Platform',
    subtitle: 'Automated PDF Extraction & Multi-Step Approvals',
    category: 'Cloud & Backend',
    featured: true,
    period: 'Grithika Labs',
    role: 'Software Development Engineer',
    summary:
      'High-volume invoice automation platform combining Azure AI Document Intelligence, scheduled Azure Functions, React/TypeScript approval workflows, and optimized MongoDB indexing.',
    problem:
      'Finance teams spent hours manually keying data from high-volume PDF invoices, creating processing delays and sluggish dashboard queries under heavy concurrent loads.',
    solution:
      'Integrated Azure AI Document Intelligence inside scheduled Azure Functions to extract structured fields automatically. Built reusable React/TypeScript multi-step approval UIs and tuned MongoDB compound indexes.',
    tech: [
      'React.js',
      'TypeScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Azure Functions',
      'Azure AI Doc Intel',
      'REST APIs',
    ],
    metrics: [
      { label: 'Extraction Pipeline', value: 'Automated' },
      { label: 'Batch Scale', value: 'High-Volume' },
      { label: 'API Latency', value: 'Optimized' },
      { label: 'Workflow', value: 'Multi-Step' },
    ],
    highlights: [
      'Scheduled Azure Functions invoke Azure AI Document Intelligence for hands-free batch PDF invoice extraction.',
      'Reusable React.js / TypeScript components streamline upload, anomaly validation, and tiered approvals.',
      'Scalable Node.js / Express.js API layer with structured audit logging and exception handling.',
      'MongoDB compound indexing and aggregation optimization cut response latency under heavy invoice loads.',
    ],
    architecture: [
      { step: '01', label: 'Batch Upload', detail: 'React + TS Dropzone UI' },
      { step: '02', label: 'Trigger', detail: 'Scheduled Azure Functions' },
      { step: '03', label: 'Extraction', detail: 'Azure AI Doc Intelligence' },
      { step: '04', label: 'Approvals', detail: 'Node.js Multi-Step Engine' },
      { step: '05', label: 'Data Store', detail: 'Indexed MongoDB Cluster' },
    ],
    accent: 'from-violet-500/20 via-indigo-500/15 to-emerald-500/15',
    mockupType: 'invoice',
  },
  {
    id: 'nic-audit',
    title: 'Social Audit Gap Analysis Suite',
    subtitle: 'Public Governance Dashboards · NIC Patna',
    category: 'Cloud & Backend',
    featured: false,
    period: 'Jan 2023 – Jun 2023',
    role: 'Software Development Intern',
    summary:
      'Backend validation modules in C# & PostgreSQL 15 paired with interactive gap-analysis dashboards empowering 50+ government auditors across 3 rural development schemes.',
    problem:
      'Legacy reporting tools relied on error-prone manual verification when comparing planned rural development targets against actual ground implementation.',
    solution:
      'Engineered automated C# validation modules backed by PostgreSQL 15 and created intuitive HTML/CSS/JS dashboards highlighting scheme-level gaps in real time.',
    tech: ['C#', 'PostgreSQL 15', 'JavaScript', 'HTML5', 'CSS3', 'SQL Optimization'],
    metrics: [
      { label: 'Processing Time', value: '-35%' },
      { label: 'Active Auditors', value: '50+' },
      { label: 'Schemes Covered', value: '3 Programs' },
      { label: 'Audit Errors', value: 'Reduced' },
    ],
    highlights: [
      'Automated social audit validation for 3 rural development schemes using C# and PostgreSQL 15.',
      'Delivered interactive gap-analysis dashboards actively used by 50+ government auditors.',
      'Refactored legacy reporting pipelines with automated checks to improve public accountability.',
    ],
    architecture: [
      { step: '01', label: 'Field Data', detail: '3 Rural Scheme Feeds' },
      { step: '02', label: 'Validation', detail: 'C# Backend Rule Engine' },
      { step: '03', label: 'Database', detail: 'PostgreSQL 15 Store' },
      { step: '04', label: 'Dashboards', detail: 'Interactive Gap Visuals' },
    ],
    accent: 'from-amber-500/20 via-emerald-500/15 to-cyan-500/15',
    mockupType: 'nic',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'grithika',
    type: 'work',
    role: 'Software Development Engineer',
    organization: 'Grithika Labs India Private Limited',
    location: 'Bengaluru, India',
    period: 'Oct 2023 – Present',
    badge: '2.6+ Years · Current',
    summary:
      'Leading end-to-end feature architecture across React.js, Next.js, TypeScript, and Node.js modules — from wireframe to Azure CI/CD production deployment.',
    highlights: [
      'Optimized Core Web Vitals (LCP, CLS, INP) via bundle splitting, route-level lazy loading & SSR — lifting SEO from page 2 to top 5 and driving 35% higher organic monthly traffic.',
      'Built 15+ reusable React components and custom hooks (useDebounce, usePagination, useAuth) with Material UI & Redux Toolkit, accelerating cross-team sprint delivery.',
      'Implemented Playwright E2E testing suites, raising automated test coverage by 40% and slashing production regressions.',
      'Developed JWT authentication and Role-Based Access Control (Admin, Manager, Viewer) alongside Node.js, Express.js & MongoDB RESTful APIs integrated via Axios.',
      'Managed CI/CD pipelines via Azure DevOps, GitHub Actions & Docker; championed AI-assisted development workflows with Claude, Cursor & MCP.',
      'Collaborated in an Agile team of 5+ engineers across sprint planning, PR reviews, and architectural discussions.',
    ],
    tech: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'Material UI',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Playwright',
      'Azure CI/CD',
      'Docker',
      'Claude / MCP',
    ],
  },
  {
    id: 'nic',
    type: 'work',
    role: 'Software Development Intern',
    organization: 'National Informatics Centre (NIC)',
    location: 'Patna, Bihar',
    period: 'Jan 2023 – June 2023',
    badge: 'GovTech Internship',
    summary:
      'Built automated audit validation modules and public-sector analytics dashboards supporting rural development transparency.',
    highlights: [
      'Engineered C# backend modules with PostgreSQL 15 automating social audit validation across 3 rural development schemes (-35% manual processing time).',
      'Built interactive HTML/CSS/JavaScript gap-analysis dashboards comparing planned targets vs. actual delivery, used by 50+ government auditors.',
      'Refactored legacy reporting systems with automated validation checks, minimizing manual auditing errors across state-level programs.',
    ],
    tech: ['C#', 'PostgreSQL 15', 'JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'nit-raipur',
    type: 'education',
    role: 'Master of Computer Applications (MCA)',
    organization: 'National Institute of Technology, Raipur',
    location: 'Raipur, India',
    period: 'Aug 2020 – May 2023',
    badge: 'GPA: 8.19 / 10',
    summary:
      'Institute of National Importance. Focused on software engineering, data structures, database management systems, operating systems, and distributed computing.',
    highlights: [
      'Graduated with strong academic standing (GPA 8.19 / 10).',
      'Completed industrial internship at National Informatics Centre (NIC) during final semester.',
    ],
  },
  {
    id: 'pwc',
    type: 'education',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: "Patna Women's College, Patna",
    location: 'Patna, Bihar',
    period: 'Jul 2016 – June 2019',
    badge: 'GPA: 8.0 / 10',
    summary:
      'Strong foundation in programming fundamentals, relational databases, computer networks, and web technologies.',
    highlights: ['Graduated with GPA 8.0 / 10 and first-class distinction.'],
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  { name: 'React.js', category: 'Frontend', level: 95, note: 'Hooks, RSC, Perf' },
  { name: 'Next.js 16', category: 'Frontend', level: 92, note: 'SSR, App Router' },
  { name: 'TypeScript', category: 'Frontend', level: 90, note: 'Strict typing' },
  { name: 'Redux Toolkit', category: 'Frontend', level: 88, note: 'State & RTK Query' },
  { name: 'Zustand', category: 'Frontend', level: 82, note: 'Lightweight state' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 94, note: 'v4, Design tokens' },
  { name: 'Material UI', category: 'Frontend', level: 92, note: 'Enterprise UI' },
  { name: 'Shadcn UI', category: 'Frontend', level: 88, note: 'WCAG AA a11y' },
  { name: 'SASS / CSS3', category: 'Frontend', level: 88, note: 'Responsive layouts' },
  { name: 'Figma', category: 'Frontend', level: 78, note: 'Design-to-code' },

  // Backend & DB
  { name: 'Node.js', category: 'Backend & DB', level: 88, note: 'REST & Middleware' },
  { name: 'Express.js', category: 'Backend & DB', level: 88, note: 'API architecture' },
  { name: 'RESTful APIs', category: 'Backend & DB', level: 92, note: 'Axios, JWT, RBAC' },
  { name: 'MongoDB', category: 'Backend & DB', level: 86, note: 'Compound indexing' },
  { name: 'PostgreSQL', category: 'Backend & DB', level: 85, note: 'PG 15, tuning' },
  { name: 'Prisma ORM', category: 'Backend & DB', level: 84, note: 'Type-safe schema' },
  { name: 'Spring Boot', category: 'Backend & DB', level: 70, note: 'Java services' },
  { name: 'MySQL', category: 'Backend & DB', level: 80, note: 'Relational queries' },
  { name: 'Redis', category: 'Backend & DB', level: 72, note: 'Caching & queues' },

  // AI & MCP
  { name: 'Claude', category: 'AI & MCP', level: 94, note: 'Arch & code review' },
  { name: 'Cursor', category: 'AI & MCP', level: 93, note: 'Rapid refactoring' },
  { name: 'MCP (Model Context)', category: 'AI & MCP', level: 86, note: 'Tool workflows' },
  { name: 'Prompt Architecture', category: 'AI & MCP', level: 90, note: 'Spec-driven AI' },
  { name: 'Azure AI Doc Intel', category: 'AI & MCP', level: 82, note: 'PDF extraction' },

  // Cloud & Testing
  { name: 'Azure DevOps CI/CD', category: 'Cloud & Testing', level: 86, note: 'Auto pipelines' },
  { name: 'Playwright', category: 'Cloud & Testing', level: 88, note: 'E2E automation' },
  { name: 'Docker', category: 'Cloud & Testing', level: 84, note: 'Containerized ops' },
  { name: 'Git & GitHub Actions', category: 'Cloud & Testing', level: 92, note: 'PR workflows' },
  { name: 'AWS', category: 'Cloud & Testing', level: 72, note: 'Cloud basics' },
  { name: 'Kafka', category: 'Cloud & Testing', level: 68, note: 'Event streaming' },
  { name: 'Clerk & Arcjet', category: 'Cloud & Testing', level: 85, note: 'RBAC & WAF' },
  { name: 'Linux', category: 'Cloud & Testing', level: 78, note: 'CLI & deploys' },

  // Languages
  { name: 'JavaScript (ES6+)', category: 'Languages', level: 96, note: 'Core mastery' },
  { name: 'TypeScript', category: 'Languages', level: 90, note: 'Prod apps' },
  { name: 'Java', category: 'Languages', level: 78, note: 'DSA & OOP' },
  { name: 'Python', category: 'Languages', level: 76, note: 'Scripting & AI' },
  { name: 'C#', category: 'Languages', level: 75, note: 'NIC backend' },
  { name: 'C', category: 'Languages', level: 72, note: 'CS foundations' },
];

export const CUSTOM_HOOKS_SNIPPETS = [
  {
    name: 'useDebounce.ts',
    desc: 'Prevents redundant API calls during search & live SAP filtering.',
    code: `export function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}`,
  },
  {
    name: 'usePagination.ts',
    desc: 'Standardized client/server pagination across 5,000+ supplier rows.',
    code: `export function usePagination(total: number, pageSize = 20) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const next = () => setPage((p) => Math.min(totalPages, p + 1));
  const prev = () => setPage((p) => Math.max(1, p - 1));
  return { page, totalPages, offset: (page - 1) * pageSize, next, prev, setPage };
}`,
  },
  {
    name: 'useAuth.ts',
    desc: 'JWT session state paired with Admin / Manager / Viewer RBAC checks.',
    code: `export function useAuth() {
  const user = useSelector(selectCurrentUser);
  const hasRole = (...roles: Role[]) =>
    Boolean(user && roles.includes(user.role));
  return { user, isAuthenticated: Boolean(user), hasRole };
}`,
  },
];

export const RECRUITER_PITCH = `Hi [Recruiter Name],

I'm Vidya Kumari, a Software Development Engineer with nearly 3 years of experience at Grithika Labs, specializing in React.js, Next.js, TypeScript, and Node.js.

Highlights:
• Optimized Core Web Vitals (LCP, CLS, INP) → +35% organic monthly traffic
• Playwright E2E testing → +40% test coverage & fewer regressions
• CI/CD on Azure DevOps with GitHub Actions & Docker
• AI-assisted workflows (Claude, Cursor, MCP) → faster, cleaner delivery
• Built Prept (AI Mock Interview Platform) — https://ai-interview-a7ke.vercel.app/

Open to Frontend / Full-Stack roles in Bengaluru (or ready to relocate) with Immediate / 15-day availability.

Best,
Vidya Kumari
+91-8210715451 | vidyakumari4me@gmail.com`;

export const COVER_LETTER = `Dear Hiring Manager,

I am excited to apply for the Software Development Engineer / Frontend Developer position at your organization. I am a Full-Stack Engineer with nearly 3 years of professional experience, specializing in React.js, Next.js, JavaScript, and Node.js, with a strong focus on building scalable, high-performance, and user-friendly web applications.

In my current role at Grithika Labs India Pvt. Ltd., I have been responsible for end-to-end feature development and have worked extensively with React.js, Material UI, Redux, Node.js, Express.js, MongoDB, TypeScript, Azure, Docker, and Playwright. I have built reusable React components and custom hooks, implemented JWT authentication and role-based access control, developed RESTful APIs, and worked on CI/CD pipelines. I have also contributed to improving Core Web Vitals through code splitting, bundle optimization, and SSR.

I also have hands-on experience with modern AI-assisted development workflows using tools such as Claude, Cursor, and MCP. These workflows have helped me accelerate development while maintaining code quality, testing standards, and secure engineering practices.

One of my recent projects, Prept, is an AI-powered mock interview platform built using Next.js, React, Tailwind CSS, Prisma, PostgreSQL, Clerk, Stream, and Arcjet. This project gave me practical experience in real-time applications, authentication, RBAC, API security, performance optimization, and AI-driven functionality.

I hold a Master of Computer Applications from the National Institute of Technology, Raipur, with a GPA of 8.19. I am eager to bring my frontend expertise, problem-solving ability, and experience building production-grade applications to your team.

Thank you for considering my application. I would welcome the opportunity to discuss how my skills and experience can contribute to your organization.

Best regards,
Vidya Kumari
Bengaluru, India
+91-8210715451
vidyakumari4me@gmail.com`;

export const MARQUEE_TECH = [
  'React 19',
  'Next.js 16',
  'TypeScript',
  'Node.js',
  'Express.js',
  'Tailwind CSS v4',
  'Redux Toolkit',
  'Material UI',
  'PostgreSQL',
  'MongoDB',
  'Prisma ORM',
  'Playwright E2E',
  'Azure DevOps',
  'Docker',
  'Claude & Cursor',
  'MCP Workflows',
  'Stream SDK',
  'Clerk & Arcjet',
];
