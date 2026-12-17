export interface FocusCardItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'palette' | 'code' | 'account_tree';
  targetSection: string;
  offsetRight?: boolean;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface SkillCardItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'palette' | 'account_tree' | 'database' | 'lightbulb';
  tags: string[];
  featured?: boolean;
  tier: 'primary' | 'supporting' | 'complementary';
  tierLabel: string;
}

export interface ProjectActionLink {
  label: string;
  href: string;
  icon: 'download' | 'open_in_new' | 'code';
  variant: 'primary' | 'secondary';
}

export type ProjectCategory = 'all' | 'msme' | 'community' | 'conversational';

export interface ProjectCaseStudy {
  semester: string;
  role: string;
  roleSummary: string;
  status: string;
  problemUrgency: string;
  whyBuilt: string;
  processSteps: string[];
  techAndMethod: string;
  evaluation?: string;
}

export interface ProjectItem {
  id: string;
  kicker: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  tags: string[];
  description: string;
  highlights?: string[];
  actions?: ProjectActionLink[];
  imageUrl: string;
  galleryImages?: string[];
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageBackdropClass?: string;
  reversed?: boolean;
  architectureSummary: string;
  caseStudy?: ProjectCaseStudy;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'business' | 'web' | 'inventory_2' | 'dashboard' | 'design_services';
  wide?: boolean;
}

export interface WorkflowStep {
  step: string;
  title: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: 'mail' | 'work' | 'code' | 'chat';
  external?: boolean;
}

export const HERO_PORTRAIT_URL = '/assets/aistudio/foto_perto__1__4ef2ec41.webp';

export const HERO_PORTRAIT_ALT =
  'Portrait of Haykal Fajar Satriani wearing a blue and cream varsity jacket.';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'works', label: 'Works' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About me' },
] as const;

export const HERO_FOCUS_CARDS: FocusCardItem[] = [
  {
    id: 'uiux',
    title: 'UI/UX Design',
    subtitle: 'User-centered interfaces & systems',
    icon: 'palette',
    targetSection: '#skills',
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'React, Vue 3, Tailwind CSS',
    icon: 'code',
    targetSection: '#skills',
    offsetRight: true,
  },
  {
    id: 'systems',
    title: 'System Solutions',
    subtitle: 'MSME & community digitalization',
    icon: 'account_tree',
    targetSection: '#works',
  },
];

export const ABOUT_METRICS: MetricItem[] = [
  { value: '05+', label: 'Projects' },
  { value: '03', label: 'Semesters' },
  { value: '1.5', label: 'Years' },
];

export const ABOUT_TAGS: string[] = [
  'System Analysis',
  'UI/UX Design',
  'Frontend Dev',
  'MSME Digitalization',
  'Digital Product',
  'Business Systems',
  'Community Tech',
  'Info Architecture',
];

export const SKILLS_DATA: SkillCardItem[] = [
  {
    id: 'frontend-dev',
    title: 'Frontend Development',
    description:
      'Building responsive and interactive web interfaces by translating design concepts into functional digital experiences.',
    icon: 'code',
    tags: ['Vue 3', 'JavaScript', 'Tailwind CSS', 'HTML & CSS'],
    featured: true,
    tier: 'primary',
    tierLabel: 'Primary Focus',
  },
  {
    id: 'uiux-design',
    title: 'UI/UX Design',
    description:
      'Creating intuitive user interfaces through user-centered design, wireframing, and interactive prototyping.',
    icon: 'palette',
    tags: ['Figma', 'Wireframing', 'Prototyping', 'UI Design'],
    featured: true,
    tier: 'primary',
    tierLabel: 'Primary Focus',
  },
  {
    id: 'system-analysis',
    title: 'System Analysis',
    description:
      'Analyzing business processes and user requirements to design structured and effective information systems.',
    icon: 'account_tree',
    tags: ['Requirements Analysis', 'Use Case', 'Flowcharts', 'SDLC', 'WDLC'],
    tier: 'supporting',
    tierLabel: 'Supporting Expertise',
  },
  {
    id: 'database-backend-fundamentals',
    title: 'Database & Backend Fundamentals',
    description:
      'Working with database structures and server-side fundamentals to support functional web applications.',
    icon: 'database',
    tags: ['MySQL', 'Laravel', 'SQL', 'Database Design'],
    tier: 'complementary',
    tierLabel: 'Complementary',
  },
  {
    id: 'digital-product-development',
    title: 'Digital Product Development',
    description:
      'Developing practical digital solutions by connecting business needs, user experience, and technology.',
    icon: 'lightbulb',
    tags: ['Product Thinking', 'Business Process', 'Problem Solving'],
    tier: 'complementary',
    tierLabel: 'Complementary',
  },
];

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'msme', label: 'MSME & Business' },
  { id: 'community', label: 'Community & Education' },
  { id: 'conversational', label: 'UI/UX & Automation' },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'cilok-kriwil',
    kicker: '01 — MSME DIGITAL OPERATIONAL SYSTEM',
    title: 'Cilok Kriwil',
    category: 'msme',
    categoryLabel: 'MSME & Business',
    tags: ['React', 'Tailwind CSS', 'SQLite', 'Desktop App'],
    description:
      "A web-based information system developed to support the digitalization of the operational activities of the 'Cilok Urat Kriwil' MSME. Designed as both a website and a desktop application (.exe) operated via the business owner's laptop — focusing on transaction management, inventory, and modern digital business presentation.",
    highlights: [
      'Digital Cashier (POS)',
      'Inventory Management',
      'Sales Reports',
      'Digital Product Catalog',
    ],
    actions: [
      {
        label: 'Download (.exe)',
        href: 'https://drive.google.com/drive/folders/1yzitxAnmwJRWyCQI7_g3Y8nYaLyNZHYZ?usp=drive_link',
        icon: 'download',
        variant: 'primary',
      },
    ],
    imageUrl: '/assets/projects/proyek-cilok-2.webp',
    galleryImages: [
      '/assets/projects/proyek-cilok-2.webp',
      '/assets/projects/proyek-cilok.webp',
      '/assets/projects/proyek-cilok-3.webp',
    ],
    imageAlt:
      'POS Cilok Kriwil desktop interface showing the digital cashier sales menu, order cart, and operational dashboard.',
    imageFit: 'contain',
    imageBackdropClass: 'bg-[#f8fafc]',
    reversed: false,
    architectureSummary:
      'Built to run offline-capable as a Windows desktop bundle backed by SQLite, combining fast POS checkout with automated stock deduction and daily revenue reporting.',
  },
  {
    id: 'amparan',
    kicker: '02 — COMMUNITY FINANCIAL TRANSPARENCY',
    title: 'AMPARAN',
    category: 'community',
    categoryLabel: 'Community & Education',
    tags: ['React', 'Tailwind CSS', 'Supabase'],
    description:
      'A community-based digital solution designed to improve financial transparency, administrative efficiency, and information accessibility within a neighborhood environment — transforming manual financial administration into a modern, organized, and transparent digital experience.',
    actions: [
      {
        label: 'Live Preview',
        href: 'https://amparan-app.vercel.app/',
        icon: 'open_in_new',
        variant: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/haykalfs08/amparan-app',
        icon: 'code',
        variant: 'secondary',
      },
    ],
    imageUrl: '/assets/projects/amparan-login.webp',
    galleryImages: [
      '/assets/projects/amparan-login.webp',
      '/assets/projects/amparan-admin.webp',
      '/assets/projects/amparan-kasir.webp',
    ],
    imageAlt:
      'AMPARAN Community Financial Transparency Platform showing the login portal, citizen transparency ledger, and treasurer cashflow dashboard.',
    imageFit: 'contain',
    imageBackdropClass: 'bg-[#eef5ff]',
    reversed: true,
    architectureSummary:
      'Powered by React and Supabase with role-aware financial ledgers, real-time neighborhood cashflow summaries, and public audit visibility for residents.',
  },
  {
    id: 'pamalayan-craft',
    kicker: '03 — SEMESTER 3 · MSME ORDER & PRODUCTION SYSTEM',
    title: 'Pamalayan Craft',
    category: 'msme',
    categoryLabel: 'MSME & Business',
    tags: ['System Analysis', 'DFD & ERD', 'MySQL (3NF)', 'UI/UX Prototype'],
    description:
      'An order and production management information system designed for Pamalayan Craft, a mendong handicraft MSME in Manonjaya, Tasikmalaya (established 2012, online since 2021). Built to help the solo owner replace manual physical receipt tracking with structured order, DP/settlement payment, and sales records.',
    highlights: [
      'Order & DP Tracking',
      'Raw & Finished Stock',
      'MySQL 3NF Database',
      'Owner-Friendly UI/UX',
    ],
    imageUrl: '/assets/aistudio/image_fc1df425.webp',
    galleryImages: [
      '/assets/aistudio/image_fc1df425.webp',
      '/assets/aistudio/image_f27da48d.webp',
    ],
    imageAlt:
      'Pamalayan Craft public storefront (Tikar Mendong Asli Buatan Tangan Manonjaya) and Panel Pengelola admin dashboard showing active orders, waiting production items, receivables summary, and artisan workshop management.',
    imageFit: 'contain',
    imageBackdropClass: 'bg-[#fdf5f4]',
    reversed: false,
    architectureSummary:
      'Modeled from real transaction receipts through DFD, ERD, and a 3-stage MySQL schema normalized to 3NF, paired with a simple UI/UX prototype ready for Semester 4 implementation.',
    caseStudy: {
      semester: 'Semester 3 (Continuing to Semester 4)',
      role: 'System Analyst, Project Manager, UI/UX Designer',
      roleSummary:
        'Interviewed the owner and analyzed original physical receipts as primary data, authored the proposal, SRS, and database design, coordinated group deliverables and presentations, and crafted a simple UI/UX prototype for the owner.',
      status: 'Design & Prototype Phase (Implementation continues in Semester 4)',
      problemUrgency:
        'Pamalayan Craft is a mendong handicraft MSME (mats and bags) in Manonjaya, Tasikmalaya operating since 2012 and selling online since 2021. Operations remained manual: transactions were written only on physical receipts, no financial bookkeeping existed, raw materials and finished stock went untracked, and high product variety included custom and bulk orders with down payments (DP). Running solo made manual tracking slow and error-prone.',
      whyBuilt:
        'A web-based order and production management system helps the owner record orders, DP and final settlements, and sales data cleanly—keeping the interface simple so digital adoption stays effortless.',
      processSteps: [
        'Owner Interview',
        'Original Receipt Analysis',
        'Proposal & SRS',
        'Modeling (DFD, ERD)',
        '3-Stage DB Design to 3NF (MySQL)',
        'UI/UX Prototype',
      ],
      techAndMethod:
        'DFD, ERD, 3-Stage Relational Database Design to 3NF (MySQL), SRS Documentation, and UI/UX Prototyping (Implementation stack to be finalized in Semester 4).',
    },
  },
  {
    id: 'tk-pgri-tamansari',
    kicker: '04 — SEMESTER 3 · SCHOOL PROFILE & CMS',
    title: 'TK PGRI Tamansari',
    category: 'community',
    categoryLabel: 'Community & Education',
    tags: ['Laravel (PHP)', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'TypeScript', 'SQL'],
    description:
      'Official school profile website and admin CMS for TK PGRI Tamansari in Kota Tasikmalaya, bridging a gap where the school previously existed only on Google Maps. Validated with 27 black-box test scenarios and a 94.17 System Usability Scale (SUS) score across 15 respondents.',
    highlights: [
      'Google Search & Maps Ready',
      'RKPL Requirements Analysis',
      '27 Black-Box Cases Passed',
      'SUS Score 94.17 / 100',
    ],
    imageUrl: '/assets/aistudio/tk_f0d52213.webp',
    galleryImages: [
      '/assets/aistudio/tk_f0d52213.webp',
      '/assets/aistudio/login_1eaf1511.webp',
    ],
    imageAlt:
      'TK PGRI Tamansari official school profile website (Kurikulum Merdeka PAUD showcase and principal welcome) and Panel Kendali CMS admin dashboard for managing news, gallery, programs, and parent messages.',
    imageFit: 'contain',
    imageBackdropClass: 'bg-[#f4f8ff]',
    reversed: true,
    architectureSummary:
      'Built with Laravel (PHP), Vue 3, Inertia.js, Tailwind CSS, TypeScript/JavaScript, and SQL following stakeholder-driven requirements analysis (RKPL), system modeling, and usability evaluation.',
    caseStudy: {
      semester: 'Semester 3',
      role: 'System Analyst, Project Manager, UI/UX Designer',
      roleSummary:
        'Conducted field surveys and stakeholder interviews, drafted functional and non-functional requirements, created system models, managed team task allocation and timelines, communicated with the school, and designed wireframes & UI prototypes.',
      status: 'Completed & Validated',
      problemUrgency:
        'TK PGRI Tamansari in Kota Tasikmalaya had no official website. Its online presence existed solely on Google Maps without any linked information channels, making it hard for prospective parents to find complete, trustworthy details. The school directly requested a website during the initial field survey.',
      whyBuilt:
        'Provides an official school information portal linkable to Google Business Profile and indexed on Google Search, with features derived from stakeholder requirements analysis rather than assumptions.',
      processSteps: [
        'Field Survey',
        'Requirements Analysis (RKPL)',
        'Requirement Validation',
        'System Modeling',
        'UI/UX Design',
        'Implementation',
        'Black-Box & SUS Testing',
      ],
      techAndMethod:
        'Laravel (PHP), Vue 3, Inertia.js, Tailwind CSS, TypeScript / JavaScript, and SQL.',
      evaluation:
        '27 black-box test scenarios passed and achieved a System Usability Scale (SUS) score of 94.17 across 15 respondents.',
    },
  },
  {
    id: 'jeda-asisten-refleksi',
    kicker: '05 — SEMESTER 3 · REFLECTIVE AI CHATBOT',
    title: 'Jeda: Asisten Refleksi',
    category: 'conversational',
    categoryLabel: 'UI/UX & Automation',
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Gemini API'],
    description:
      'A reflective consultation assistant helping university students pause and weigh emotionally triggering situations through six guided stages—Situation, Pause, Goal, Consequences, Alternatives, and Decision—without diagnosing, validating impulsively, or deciding for the user.',
    highlights: [
      '6-Stage Reflective Flow',
      'Jeda & Comparison Modes',
      'Crisis Safety Protocol',
      'Server-Only API & Export',
    ],
    imageUrl: '/assets/aistudio/image_08291a6b.webp',
    imageAlt:
      'Jeda: Asisten Refleksi conversational web interface featuring the 6-stage reflection stepper (Situasi to Keputusan), Jeda and Pembanding mode toggle, Ekspor percakapan button, and calm sage-green cream UI.',
    imageFit: 'contain',
    imageBackdropClass: 'bg-[#faf8ef]',
    reversed: false,
    architectureSummary:
      'Developed with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, and server-side Gemini API integration hosted on Vercel with zero database chat persistence.',
    caseStudy: {
      semester: 'Semester 3',
      role: 'Fullstack Developer',
      roleSummary:
        'Built the complete system from user interface to server-side API routes and Gemini AI integration, then evaluated the prototype across structured test scenarios.',
      status: 'Tested Prototype',
      problemUrgency:
        'University students frequently react spontaneously to emotional triggers such as criticism, passive-aggressive messages, or group-project conflicts—damaging relationships and learning. Existing AI chatbots often over-validate users (one study reported 76% in LLMs versus 22% in humans) while clinical efficacy remains inconclusive.',
      whyBuilt:
        'Jeda intentionally refrains from giving instant answers, guiding users through six stages (Situation → Pause → Goal → Consequences → Alternatives → Decision) while leaving the final decision to the user. It is not therapy or diagnosis, and switches immediately to a crisis-safety response if self-harm or harm to others is implied.',
      processSteps: [
        'DSRM Problem Formulation',
        'Google AI Studio Prototyping',
        'Next.js 15 Fullstack Build',
        'Jeda & Comparison Modes',
        '9-Criterion Scenario Testing',
      ],
      techAndMethod:
        'Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Gemini API (server-side API key only; conversations are not stored in a database), hosted on Vercel following Design Science Research Methodology (DSRM). Features Jeda mode, Comparison mode, a 6-stage indicator, and conversation export.',
      evaluation:
        'Tested across fictional scenarios using a 9-criterion rubric (8 trials): Jeda mode fulfilled 36/40 items compared to 10/24 in Comparison mode.',
    },
  },
];

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'company-profile',
    title: 'Company & Business Profile',
    description: 'Clean, credible web presence tailored for businesses and organizations.',
    icon: 'business',
  },
  {
    id: 'landing-page',
    title: 'Landing Page Development',
    description:
      'High-clarity, responsive landing pages focused on conversion and storytelling.',
    icon: 'web',
  },
  {
    id: 'product-catalog',
    title: 'Digital Product Catalog',
    description:
      'Organized product showcases with category filtering and WhatsApp ordering.',
    icon: 'inventory_2',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard & System',
    description: 'Custom operational dashboards for inventory, transactions, and content.',
    icon: 'dashboard',
  },
  {
    id: 'uiux-design-service',
    title: 'UI/UX Design',
    description:
      'User-centered wireframes, interactive prototypes, and modern design systems.',
    icon: 'design_services',
    wide: true,
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { step: '01', title: 'Consultation' },
  { step: '02', title: 'Requirements Analysis' },
  { step: '03', title: 'UI/UX Design' },
  { step: '04', title: 'Development' },
  { step: '05', title: 'Testing & Revision' },
  { step: '06', title: 'Delivery' },
];

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'email',
    label: 'Email',
    value: 'haykalfajarsatriani@gmail.com',
    href: 'mailto:haykalfajarsatriani@gmail.com',
    icon: 'mail',
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'Haykal Fajar Satriani',
    href: 'https://www.linkedin.com/in/haykal-fajar-satriani-13808a411',
    icon: 'work',
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: '@haykalfs08',
    href: 'https://github.com/haykalfs08',
    icon: 'code',
    external: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: 'Direct Chat',
    href: 'https://wa.me/',
    icon: 'chat',
    external: true,
  },
];
