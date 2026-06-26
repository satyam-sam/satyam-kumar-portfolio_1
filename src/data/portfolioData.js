// ─────────────────────────────────────────────────────────────────────────
// All portfolio content lives here. Edit this file to update the site —
// components just render this data, so copy changes never touch JSX.
// ─────────────────────────────────────────────────────────────────────────

export const profile = {
  name: 'Satyam Kumar',
  tagline: 'Turning Data into Insights | Engineering Problems into Solutions',
  intro:
    'Chemical Engineering undergraduate at NIT Warangal with experience in Data Analytics, Machine Learning, and Process Engineering. Passionate about solving real-world problems using data-driven approaches.',
  location: 'Warangal, India',
  email: 'satyamkumar181921@gmail.com',
  linkedin: 'https://www.linkedin.com/in/satyam-kumar-8a3001254',
  github: 'https://github.com/satyam-sam',
  // Place your resume PDF at /public/resume.pdf — see README for instructions.
  resumeUrl: '/resume.pdf',
}

export const about = {
  eyebrow: 'NODE 01 — ABOUT',
  heading: 'From process flow diagrams to data pipelines',
  paragraphs: [
    "I started out studying how raw feedstock becomes finished product — tracing mass and energy balances through distillation columns, reactors, and separators. Chemical engineering teaches you to see the world as a system: inputs, transformations, constraints, and outputs, where every variable you don't measure eventually costs you somewhere downstream.",
    'Working inside live plant operations — gas dehydration units, glycol reclamation systems, compression trains — showed me that the bottleneck was rarely the process itself. It was the data: scattered across logs, sensors, and shift reports, never quite assembled into something a person could act on in time.',
    'That gap is what pulled me toward data science. The mindset transferred almost completely — the same instinct to model a system, isolate the variable that matters, and validate before trusting the answer now applies to regression models and feature pipelines instead of P&IDs. I just swapped one set of instruments for another: pandas instead of process simulators, a confusion matrix instead of a mass balance.',
    "What I bring that a pure CS background often doesn't is domain fluency — I can sit in a meeting about plant throughput or industrial IoT and actually understand the physical system behind the numbers. I'm now focused on data analytics, machine learning, and business analysis roles where that engineering grounding turns into a genuine edge.",
  ],
  highlights: [
    { label: 'Core discipline', value: 'Chemical Engineering' },
    { label: 'Applied focus', value: 'Data Science & ML' },
    { label: 'Operating mode', value: 'Systems thinking' },
  ],
}

export const skillsSection = {
  eyebrow: 'NODE 02 — SKILLS',
  heading: 'The instrument panel',
  sub: 'Tools and methods I reach for when turning raw data into a decision.',
}

export const skillGroups = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    tag: 'LANG',
    skills: ['Python', 'C++', 'SQL'],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    icon: 'Database',
    tag: 'ETL',
    skills: ['Pandas', 'NumPy', 'Excel', 'Power BI'],
  },
  {
    id: 'machine-learning',
    title: 'Machine Learning',
    icon: 'Brain',
    tag: 'ML',
    skills: [
      'Scikit-learn',
      'Regression',
      'Classification',
      'Random Forest',
      'SVM',
      'Feature Engineering',
    ],
  },
  {
    id: 'visualization',
    title: 'Visualization',
    icon: 'BarChart3',
    tag: 'VIZ',
    skills: ['Power BI', 'Matplotlib', 'Seaborn'],
  },
  {
    id: 'engineering-tools',
    title: 'Engineering Tools',
    icon: 'Wrench',
    tag: 'PROC',
    skills: ['MATLAB', 'AutoCAD', 'Aspen Simulation'],
  },
]

export const experience = {
  eyebrow: 'NODE 03 — EXPERIENCE',
  company: 'ONGC — Oil and Natural Gas Corporation',
  role: 'Engineering Intern',
  location: 'Odalarevu Onshore Terminal, Kakinada',
  period: 'Production Processing of Oil & Natural Gas Facilities',
  summary:
    'Worked across MEG Reclamation, TEG Dehydration, and Gas Compression units at a live onshore terminal — translating field-level process operations into measurable performance data.',
  points: [
    {
      title: 'Natural gas processing',
      detail:
        'Studied dehydration (TEG) and glycol reclamation (MEG) circuits to understand how raw gas is conditioned to pipeline specification.',
    },
    {
      title: 'Process optimization',
      detail:
        'Analyzed compression train performance and operating parameters to identify opportunities for efficiency improvement.',
    },
    {
      title: 'Data analysis',
      detail:
        'Worked with operational logs and instrumentation readings to build a clearer, evidence-based picture of unit performance.',
    },
    {
      title: 'Industrial systems understanding',
      detail:
        'Gained hands-on exposure to how P&IDs, control systems, and safety protocols govern a real production facility end to end.',
    },
  ],
}

export const projectsSection = {
  eyebrow: 'NODE 04 — PROJECTS',
  heading: 'Builds worth a second look',
  sub: 'Split by track — core chemical engineering research, and non-core data science & analytics builds.',
}

export const projectCategories = [
  { id: 'core', label: 'Core — Chemical Engineering' },
  { id: 'data', label: 'Non-Core — Data Science & Analytics' },
]

export const projects = [
  {
    id: 'disease-prediction',
    title: 'Multiple Disease Prediction System',
    description:
      'Built an ML-based healthcare prediction application using classification models, deployed as an interactive web app for instant risk screening.',
    stack: ['Python', 'Machine Learning', 'Streamlit'],
    github: 'https://github.com/satyam-sam', // TODO: replace with this project's repo URL
    demo: null,
    icon: 'HeartPulse',
    category: 'data',
  },
  {
    id: 'real-estate-price',
    title: 'Real Estate Price Prediction',
    description:
      'End-to-end ML pipeline covering data preprocessing, clustering, categorical encoding, and predictive modeling to estimate property prices.',
    stack: ['Python', 'Machine Learning', 'Feature Engineering'],
    github: 'https://github.com/satyam-sam', // TODO: replace with this project's repo URL
    demo: null,
    icon: 'Home',
    category: 'data',
  },
  {
    id: 'blinkit-dashboard',
    title: 'Blinkit Business Dashboard',
    description:
      'Interactive Power BI dashboard analyzing sales trends, customer behavior, and core business KPIs to support data-driven decisions.',
    stack: ['Power BI', 'Excel'],
    github: 'https://github.com/satyam-sam', // TODO: replace with this project's repo URL
    demo: null,
    icon: 'LayoutDashboard',
    category: 'data',
  },
  {
    id: 'nanofiber-syngas',
    title: 'Nanofiber-Based Oxygen Carrier for Syngas Production',
    description:
      'Research project on catalyst synthesis and chemical looping dry reforming, focused on process optimization for syngas generation.',
    stack: ['Catalyst Synthesis', 'Chemical Looping', 'Process Optimization'],
    github: null,
    demo: null,
    icon: 'FlaskConical',
    isResearch: true,
    category: 'core',
  },
]

export const education = {
  eyebrow: 'NODE 05 — EDUCATION',
  institution: 'National Institute of Technology, Warangal',
  degree: 'B.Tech, Chemical Engineering',
  minor: 'Minor in Electronics & Communication Engineering',
  period: '2022 — 2026',
}

export const achievementsSection = {
  eyebrow: 'NODE 06 — LEADERSHIP',
  heading: 'Outside the lab and the spreadsheet',
  sub: 'Organizing large-scale events taught me a version of project management no course covers.',
}

export const achievements = [
  {
    title: 'Sponsorship Coordinator',
    org: 'SpringSpree, NIT Warangal',
    detail: "Led sponsorship outreach and partner relations for the institute's annual cultural festival.",
    icon: 'HandCoins',
  },
  {
    title: 'Technozion Volunteer',
    org: "NIT Warangal's Technical Festival",
    detail: 'Contributed to organizing and running events for the institute\'s flagship tech fest.',
    icon: 'Sparkles',
  },
  {
    title: 'Inter-NIT Athletics Representative',
    org: 'Inter-NIT Athletics Meet',
    detail: 'Helped organize and represent NIT Warangal at an athletics meet with 1,000+ participants.',
    icon: 'Trophy',
  },
]

export const contactSection = {
  eyebrow: 'NODE 07 — END OF LINE',
  heading: "Let's talk",
  sub: "Open to data analyst, data scientist, business analyst, and ML engineer roles — and always happy to talk process engineering too.",
}

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
