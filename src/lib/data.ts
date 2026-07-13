export const profile = {
  name: 'Karthikeyan Selvaraj',
  role: 'Full Stack Engineer',
  location: 'Salem, Tamil Nadu, India',
  phone: '+91 82203 65575',
  email: 'karthikgeo4u@gmail.com',
  linkedinDisplay: 'linkedin.com/in/karthikeyanselvaraj',
  linkedinUrl: 'https://www.linkedin.com/in/karthikeyanselvaraj-3947bb147',
  githubDisplay: 'github.com/karthik-selvraj',
  githubUrl: 'https://github.com/karthik-selvraj',
  summary:
    "Full Stack Engineer with 5 years building scalable web applications, enterprise dashboards, and AI-powered solutions. Experienced shipping products end-to-end \u2014 React/Svelte interfaces, Node.js/Python backends, and PostgreSQL/MongoDB data layers. Currently focused on AI engineering: building RAG applications on Azure AI Foundry and intelligent agents that automate multi-step business processes.",
  focus: 'AI Engineering \u00b7 Enterprise Dashboards \u00b7 Full Stack',
  availability: 'Open to opportunities',
};

export const stats = [
  { label: 'Years shipping production code', value: '5' },
  { label: 'Enterprise platforms built', value: '4+' },
  { label: 'Engineers mentored on React', value: '10+' },
];

export const skillGroups = [
  {
    key: 'frontend',
    label: 'Frontend',
    items: ['React', 'Next.js', 'Svelte', 'Redux / Stores', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'HTML5', 'CSS3', 'Figma', 'Sketch'],
  },
  {
    key: 'backend',
    label: 'Backend',
    items: ['Node.js', 'Express.js', 'Python', 'REST APIs', 'Fastify', 'SQL', 'PostgreSQL', 'MongoDB', 'Redis'],
  },
  {
    key: 'ai',
    label: 'AI / ML',
    items: ['Azure AI Foundry', 'AI Agents', 'Agentic AI', 'RAG', 'Prompt Engineering', 'Function Calling'],
  },
  {
    key: 'devops',
    label: 'DevOps',
    items: ['Git', 'CI/CD Pipelines', 'Docker'],
  },
] as const;

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: 'Full Stack Engineer',
    company: 'Syneos Health (acquired RxDataScience in 2023)',
    location: 'Salem, India',
    period: 'Mar 2023 \u2014 Present',
    current: true,
    bullets: [
      'Led development of AppBuilder, an AI Registry platform, and DataMask \u2014 enterprise platforms adopted across multiple business units.',
      'Designed an enterprise RAG application integrating LLMs with Azure AI Foundry, delivering accurate answers to employee queries within 2\u20135 seconds.',
      'Delivered clinical and research dashboards (Apollo, IEP) with maps, charts, and grids for healthcare analytics using React, Svelte, ECharts, and Leaflet.',
      'Built reusable UI component libraries adopted across multiple enterprise applications, including Neurotech, GSK, and IEP.',
      'Conducted internal React.js training sessions for 10+ team members, raising frontend proficiency across the team.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'RxDataScience Inc. (parent company of Dattendriya Data Science Solutions)',
    location: 'Salem, India',
    period: 'Apr 2022 \u2014 Mar 2023',
    bullets: [
      'Built an app builder platform from the ground up, enabling teams to rapidly assemble and deploy custom dashboards without starting development from scratch.',
      'Designed a flexible dashboard customization system, allowing users to configure layouts, widgets, and themes to match client requirements.',
      'Led application restructuring efforts to improve maintainability and scalability, reducing development time for new dashboard rollouts.',
      'Delivered multiple client-specific dashboards by translating business requirements into functional, production-ready interfaces.',
    ],
  },
  {
    role: 'Frontend Developer \u2013 Intern',
    company: 'Dattendriya Data Science Solutions',
    location: 'Salem, India',
    period: 'Jan 2022 \u2014 Apr 2022',
    bullets: [
      'Built the UI for 5 pages of an internal application for Volkswagen within 6 days, earning appreciation from the team for speed and quality.',
      'Collaborated closely with senior developers to understand requirements quickly and translate designs into functional, responsive interfaces.',
      'Gained hands-on experience with real-world frontend workflows, from component structuring to cross-browser testing.',
    ],
  },
  {
    role: 'Frontend Developer',
    company: 'Nunnari Labs',
    location: 'Coimbatore, India',
    period: 'Mar 2021 \u2014 Aug 2021',
    bullets: [
      'Built responsive web applications and landing pages using a web-first development approach.',
      'Assessed UI and UX designs for technical feasibility prior to implementation.',
    ],
  },
];

export type Project = {
  id: string;
  name: string;
  status: 'Production' | 'Internal Tool';
  tags: string[];
  description: string;
};

export const projects: Project[] = [
  {
    id: 'REG-001',
    name: 'Enterprise RAG Assistant',
    status: 'Production',
    tags: ['Azure AI Foundry', 'RAG', 'LLMs', 'Function Calling'],
    description:
      'Enterprise RAG application giving employees accurate answers from internal knowledge within 2\u20135 seconds. Integrated LLMs with Azure AI Foundry, implemented AI Agent workflows with function calling, and applied prompt engineering to improve response accuracy.',
  },
  {
    id: 'REG-002',
    name: 'AI Registry Platform',
    status: 'Production',
    tags: ['Next.js', 'React', 'TypeScript', 'Fastify', 'REST APIs', 'Azure AI Foundry', 'Docker', 'CI/CD'],
    description:
      'Enterprise platform to centrally manage AI assets, agents, and prompts, including governance workflows and approval processes for AI asset lifecycle management.',
  },
  {
    id: 'REG-003',
    name: 'AppBuilder \u2014 Enterprise Dashboard Platform',
    status: 'Production',
    tags: ['Svelte', 'Node.js', 'TypeScript', 'SQL'],
    description:
      'Low-code dashboard builder enabling business users to create dashboards via simple UI selections (grid, table, chart, map) \u2014 reducing configuration time by ~30%.',
  },
  {
    id: 'REG-004',
    name: 'DataMask \u2014 Data Anonymization Platform',
    status: 'Internal Tool',
    tags: ['Svelte', 'Node.js', 'SQL', 'PostgreSQL'],
    description:
      'Automated data-masking platform to securely anonymize sensitive client data for testing environments, reducing manual masking effort by ~60%.',
  },
  {
    id: 'REG-005',
    name: 'Apollo Clinical Dashboard',
    status: 'Production',
    tags: ['React', 'Svelte', 'Node.js', 'Leaflet', 'SQL'],
    description:
      'Clinical and research dashboard modules built from scratch, including geospatial visualizations and performance optimization for large datasets.',
  },
];

export const education = [
  {
    degree: "Bachelor's Degree, Electrical, Electronics & Communications Engineering",
    school: 'Sona College of Technology',
    period: 'May 2018 \u2014 May 2021',
  },
  {
    degree: 'Diploma, Electrical, Electronics & Communications Engineering',
    school: 'Thiagarajar Polytechnic College',
    period: 'Jun 2015 \u2014 Apr 2018',
  },
];

export const certifications = [
  {
    name: 'AI Agents \u2013 Beginner to Pro: Azure AI Foundry Agent Service',
    issuer: 'Udemy',
    year: '2026',
  },
  {
    name: 'React JS, Certificate of Excellence',
    issuer: 'Credo Systemz',
    year: '2022',
  },
  {
    name: 'The Ultimate MySQL Bootcamp: SQL Beginner to Expert',
    issuer: 'Udemy',
    year: '2025',
  },
];

export const languages = ['Tamil', 'Kannada', 'English', 'Telugu', 'Malayalam'];

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
];
