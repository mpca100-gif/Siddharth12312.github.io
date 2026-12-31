export type DisciplineId = 'full-stack' | 'ai-genai' | 'python-data' | 'cloud-backend' | 'dsa-leadership';

export interface ProjectItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  stack: string[];
  metric?: string;
  liveUrl?: string;
  repoUrl?: string;
  mockupType:
    | 'ems'
    | 'shopbase'
    | 'chat'
    | 'recipe'
    | 'bus'
    | 'landing'
    | 'resume-analyzer'
    | 'rag-qa'
    | 'whatsapp'
    | 'aws-docker'
    | 'leetcode'
    | 'python-cli'
    | 'data-analytics'
    | 'hackathon';
}

export interface DoorDiscipline {
  id: DisciplineId;
  doorLabelTop: string;
  doorLabelBottom: string;
  title: string;
  kicker: string;
  summary: string;
  color: string;
  colorDark: string;
  accentTint: string;
  capabilities: string[];
  projects: ProjectItem[];
}

export interface StoryEntry {
  id: string;
  yearDisplay: string;
  dateRange: string;
  role: string;
  organization: string;
  location?: string;
  bullets: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const PROFILE = {
  firstName: 'Siddharth',
  fullName: 'Siddharth Singh Sengar',
  statusBadge: 'Open to MERN Stack & Data Analytics Roles',
  locationLabel: 'INDIA · REMOTE-FIRST',
  educationBadge: "BCA & MCA · GRADUATED 2026",
  tagline: 'MERN Stack Developer | MongoDB · Express · React · Node.js | Data Analytics | Python · SQL',
  summary:
    'MERN Stack Developer and Data Analyst (BCA & MCA, graduated 2026) with hands-on experience building and maintaining web applications using MongoDB, Express, React and Node.js. Skilled in RESTful APIs, authentication, database design, and analysing data with Python, SQL, pandas and visualisation tools to support clear, data-driven decisions.',
  links: {
    linkedin: 'https://linkedin.com/in/siddharthsengar-iit',
    linkedinHandle: 'linkedin.com/in/siddharthsengar-iit',
    github: 'https://github.com/mpca100-gif',
    githubHandle: 'github.com/mpca100-gif',
    leetcode: 'https://leetcode.com/u/sidpratap3456',
    leetcodeHandle: 'leetcode.com/u/sidpratap3456',
  },
  flipRoles: [
    'MERN Stack Developer',
    'Software Engineer',
    'React & Node.js Developer',
    'Data Analyst',
    'Python & SQL Analyst',
    'Problem Solver',
  ],
  abilityStats: [
    { label: 'MERN Stack Development', score: 92, dots: 9 },
    { label: 'Data Analytics (Python & SQL)', score: 88, dots: 9 },
    { label: 'Backend, Auth & DBs', score: 87, dots: 9 },
    { label: 'DSA & Problem Solving', score: 85, dots: 8 },
  ],
  abilityMeta: [
    { key: 'based', value: 'India' },
    { key: 'leetcode', value: '450+ Solved' },
    { key: 'degree', value: 'BCA & MCA · Graduated 2026' },
  ],
};

export const DOORS: DoorDiscipline[] = [
  {
    id: 'full-stack',
    doorLabelTop: 'MERN',
    doorLabelBottom: 'STACK',
    title: 'MERN Stack Development',
    kicker: 'MONGODB · EXPRESS · REACT · NODE.JS',
    summary:
      'Production web apps engineered end to end — from accessible React & Tailwind interfaces to role-based auth, WebSockets, and MongoDB/PostgreSQL APIs.',
    color: '#202E47',
    colorDark: '#1A263C',
    accentTint: '#2E4368',
    capabilities: [
      'End-to-end React, Node.js & Next.js (App Router) builds',
      'RBAC auth with NextAuth v5, Google OAuth & JWT',
      'Real-time bidirectional messaging via WebSockets',
      'Jest unit testing & ~30% faster query/app logic',
      'Responsive interfaces with React, Vite & Tailwind CSS',
    ],
    projects: [
      {
        id: 'ajaia-docslite',
        tag: 'DOCUMENT EDITOR · WEB APP',
        title: 'AJAIA DocsLite',
        subtitle: 'Google Docs inspired document editor',
        description: 'A Google Docs inspired editor for creating and editing documents in the browser, deployed live on GitHub Pages.',
        highlights: ['Google Docs inspired editing experience', 'Live deployment on GitHub Pages', 'Source available on GitHub'],
        stack: ['Web App', 'Document Editor', 'GitHub Pages'],
        liveUrl: 'https://mpca100-gif.github.io/ajaia-docslite/',
        repoUrl: 'https://github.com/mpca100-gif/ajaia-docslite',
        mockupType: 'landing',
      },
      {
        id: 'ems',
        tag: 'FULL-STACK SYSTEM · RBAC',
        title: 'Employee Management System',
        subtitle: 'Multi-role enterprise portal with NextAuth v5, Docker & Jest',
        description:
          'Developed a full-stack employee management system supporting Role-Based Access Control (RBAC) for Admin, Manager, and Employee workflows, backed by NextAuth v5, Google OAuth, bcrypt, REST APIs, and optimized MongoDB schemas.',
        highlights: [
          'RBAC permission gates across Admin, Manager, and Employee dashboards',
          'Implemented NextAuth v5, Google OAuth, and bcrypt credential security',
          'Added Jest unit tests and optimized database queries for ~30% efficiency gain',
        ],
        stack: ['Next.js', 'TypeScript', 'NextAuth v5', 'MongoDB', 'Docker', 'Jest'],
        metric: '~30% Efficiency Gain',
        mockupType: 'ems',
      },
      {
        id: 'shopbase',
        tag: 'FULL-STACK E-COMMERCE',
        title: 'ShopBase — E-Commerce Platform',
        subtitle: 'Product catalog, cart state, checkout & admin routes',
        description:
          'Full-stack commerce platform built with MongoDB, Express.js, React, and Node.js featuring product discovery, cart management, checkout workflows, JWT authentication, protected user/admin access, and structured data models.',
        highlights: [
          'End-to-end product listing, cart management, and checkout flows',
          'JWT authentication with protected routes and separate user/admin roles',
          'RESTful backend APIs modeled with Express.js and MongoDB',
        ],
        stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'JWT'],
        mockupType: 'shopbase',
      },
      {
        id: 'realtime-chat',
        tag: 'REAL-TIME MESSAGING',
        title: 'Real-Time Chat Application',
        subtitle: 'Low-latency bidirectional WebSocket communication',
        description:
          'Built a live messaging application powered by Node.js, Express.js, and bidirectional WebSockets for instant multi-user room updates without polling.',
        highlights: [
          'Persistent bidirectional WebSocket event channels',
          'Instant message broadcast, typing indicators, and live presence',
        ],
        stack: ['Node.js', 'Express.js', 'WebSockets', 'JavaScript'],
        mockupType: 'chat',
      },
      {
        id: 'recipe-app',
        tag: 'NEXT.JS FRONTEND',
        title: 'Recipe Sharing Application',
        subtitle: 'Reusable component system & intuitive culinary discovery',
        description:
          'Created a clean recipe-sharing web interface in Next.js and React with modular, reusable UI components and user-friendly navigation.',
        highlights: [
          'Modular Next.js & React component architecture',
          'Responsive browsing and category filtering experience',
        ],
        stack: ['Next.js', 'React.js', 'JavaScript'],
        mockupType: 'recipe',
      },
      {
        id: 'bus-booking',
        tag: 'INTERACTIVE UI',
        title: 'Bus Seat Booking & Frontend Builds',
        subtitle: 'Dynamic seat selection + Customer Segmentation & Flower Shop sites',
        description:
          'Built an interactive seat-booking interface with live seat selection states, alongside a Customer Segmentation Landing Page (React, Vite, Tailwind CSS) and a Flower Shop Website.',
        highlights: [
          'Interactive seat map with real-time selection and fare summary',
          'Additional builds: Customer Segmentation Landing Page & Flower Shop Website',
        ],
        stack: ['JavaScript', 'React', 'Vite', 'Tailwind CSS', 'HTML5', 'CSS3'],
        mockupType: 'bus',
      },
    ],
  },
  {
    id: 'ai-genai',
    doorLabelTop: 'AI &',
    doorLabelBottom: 'GENAI',
    title: 'AI & GenAI',
    kicker: 'LANGCHAIN · RAG PIPELINES · VECTOR DATABASES',
    summary:
      'Applied AI systems combining LangChain, OpenAI & Gemini APIs, semantic chunking, and vector databases (Pinecone, ChromaDB) for grounded, context-aware workflows.',
    color: '#3D2938',
    colorDark: '#2E1E2A',
    accentTint: '#593A51',
    capabilities: [
      'Retrieval-Augmented Generation (RAG) pipelines',
      'Document ingestion, chunking & vector embeddings',
      'Similarity search via Pinecone & ChromaDB',
      'OpenAI, Gemini & Hugging Face LLM orchestration',
      'Prompt engineering & measurable latency/time wins',
    ],
    projects: [

      {
        id: 'tensorpass-ai-connect',
        tag: 'AI CONNECT · REACT / TYPESCRIPT',
        title: 'TensorPass AI Connect Portfolio',
        subtitle: 'AI Connect portfolio built with React and TypeScript',
        description: 'A React and TypeScript portfolio for TensorPass AI Connect, deployed live on GitHub Pages.',
        highlights: ['Built with React and TypeScript', 'Live deployment on GitHub Pages', 'Source available on GitHub'],
        stack: ['React', 'TypeScript', 'GitHub Pages'],
        liveUrl: 'https://mpca100-gif.github.io/tensorpass-aiconnect-portfolio/',
        repoUrl: 'https://github.com/mpca100-gif/tensorpass-aiconnect-portfolio',
        mockupType: 'landing',
      },
      {
        id: 'ai-resume-analyzer',
        tag: 'RAG · NLP APPLICATION',
        title: 'AI Resume Analyzer',
        subtitle: 'Automated candidate skill extraction & job-description matching',
        description:
          'Built an AI-powered resume screening application in Python and LangChain to extract candidate skills, experience, and keywords, then compare profiles against job descriptions via RAG embeddings.',
        highlights: [
          'Extracts structured skills, experience, and domain keywords via NLP',
          'RAG similarity retrieval compares candidate profiles against job descriptions',
          'Reported ~50% reduction in manual screening time in performance checks',
        ],
        stack: ['Python', 'LangChain', 'OpenAI API', 'NLP', 'Vector Database'],
        metric: '~50% Screening Time Saved',
        mockupType: 'resume-analyzer',
      },
      {
        id: 'rag-doc-qa',
        tag: 'DOCUMENT INTELLIGENCE',
        title: 'RAG Pipeline for Document Q&A',
        subtitle: 'End-to-end ingestion, chunking, embeddings & context synthesis',
        description:
          'Engineered a document question-answering pipeline handling text ingestion, semantic chunking, vector embedding generation, similarity retrieval, and grounded LLM response generation.',
        highlights: [
          'Automated document ingestion and overlap-aware text chunking',
          'Semantic vector retrieval connected directly to LLM synthesis',
          'Grounded context-aware answers that cite retrieved document passages',
        ],
        stack: ['Python', 'LangChain', 'Vector Database', 'Embeddings', 'LLM'],
        mockupType: 'rag-qa',
      },
    ],
  },
  {
    id: 'python-data',
    doorLabelTop: 'PYTHON &',
    doorLabelBottom: 'DATA',
    title: 'Data Analytics',
    kicker: 'PYTHON · PANDAS · SQL · DATA VISUALISATION',
    summary:
      'Python automation tools and data-analytics projects that turn raw sales and customer data into clear, decision-ready insights.',
    color: '#2F6F6A',
    colorDark: '#214F4B',
    accentTint: '#4E8A84',
    capabilities: [
      'Python CLI tools with argparse, pathlib and automated tests',
      'Data cleaning and exploratory analysis with pandas',
      'SQL-style aggregation and KPI reporting',
      'Charts and dashboards with Matplotlib and Seaborn',
      'Customer, sales and churn analysis for business decisions',
    ],
    projects: [
      {
        id: 'data-analytics-sales-insights',
        tag: 'DATA ANALYTICS · SALES INSIGHTS',
        title: 'Sales Insights Dashboard',
        subtitle: 'Revenue, product and regional performance from 1,200 orders',
        description:
          'A data-analytics project that cleans 1,200 synthetic e-commerce orders, engineers revenue, month and profit-margin fields, and answers which products, categories, regions and channels drive performance.',
        highlights: [
          'Cleaned data and engineered revenue, month and profit-margin columns with pandas',
          'Aggregated KPIs by product, category, region, channel and month',
          'Visualised monthly revenue trend, category revenue and profit margin by category',
          'Findings: £1,032,914 total revenue, 41.6% average margin, North the top region',
        ],
        stack: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        metric: '£1,032,914 Revenue Analysed',
        repoUrl: 'https://github.com/mpca100-gif/data-analytics-sales-insights',
        mockupType: 'data-analytics',
      },
      {
        id: 'data-analytics-customer-churn',
        tag: 'DATA ANALYTICS · CUSTOMER CHURN',
        title: 'Customer Churn Analysis',
        subtitle: 'Why customers leave — and which segments to save first',
        description:
          'An analysis of 1,000 telecom customers that cleans contract, tenure and charges data, segments churn by contract, payment method, internet service and tenure, and turns the patterns into retention recommendations.',
        highlights: [
          'Cleaned missing total charges and engineered a tenure-group column',
          'Segmented churn by contract, payment method, internet service and tenure',
          'Findings: 26.5% overall churn, month-to-month contracts churn at 42.8%',
          'Recommended annual-contract incentives, autopay migration and early-tenure onboarding',
        ],
        stack: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
        metric: '26.5% Churn Rate Identified',
        repoUrl: 'https://github.com/mpca100-gif/data-analytics-customer-churn',
        mockupType: 'data-analytics',
      },
      {
        id: 'python-password-strength-checker',
        tag: 'PYTHON · SECURITY CLI',
        title: 'Password Strength Checker',
        subtitle: 'Entropy-based password scoring with actionable feedback',
        description:
          'A dependency-free Python command-line tool that scores passwords out of 100, estimates entropy and crack time, flags common passwords, dictionary words, sequences and repeated characters, and suggests stronger alternatives.',
        highlights: [
          'Scores passwords 0–100 with Very Weak to Excellent ratings',
          'Estimates entropy in bits and brute-force crack time',
          'Detects common passwords, dictionary words, keyboard walks and repeats',
          'Generates strong passwords with the secrets module; covered by unit tests',
        ],
        stack: ['Python', 'argparse', 'secrets', 'unittest'],
        repoUrl: 'https://github.com/mpca100-gif/python-password-strength-checker',
        mockupType: 'python-cli',
      },
      {
        id: 'python-file-organiser',
        tag: 'PYTHON · AUTOMATION CLI',
        title: 'File Organiser',
        subtitle: 'Sorts messy folders by type or date — safely',
        description:
          'A dependency-free Python command-line tool that sorts files into category folders by extension or into year-month folders by modification date, with a dry-run preview and collision-safe renaming.',
        highlights: [
          'Sorts into Images, Documents, Audio, Video, Archives, Code and more',
          'Optional date mode groups files into YYYY-MM folders',
          'Dry-run preview before anything moves; never overwrites existing files',
          'Recursive mode with a summary report; covered by unit tests',
        ],
        stack: ['Python', 'pathlib', 'argparse', 'unittest'],
        repoUrl: 'https://github.com/mpca100-gif/python-file-organiser',
        mockupType: 'python-cli',
      },
    ],
  },
  {
    id: 'cloud-backend',
    doorLabelTop: 'CLOUD &',
    doorLabelBottom: 'BACKEND',
    title: 'Cloud & Backend',
    kicker: 'AWS · DOCKER · POSTGRESQL · CHATBOT INTEGRATIONS',
    summary:
      'Reliable APIs, client-facing WhatsApp Chatbot integrations, query-tuned MongoDB & PostgreSQL schemas, Dockerized services, and AWS cloud fundamentals.',
    color: '#647660',
    colorDark: '#4D5C4A',
    accentTint: '#7C9177',
    capabilities: [
      'WhatsApp Chatbot integration across client sites',
      'MongoDB & PostgreSQL schema modeling & indexing',
      'AWS (EC2, S3, VPC) & Docker containerization',
      'GitHub Actions & CI/CD pipeline fundamentals',
      'API verification & automated testing (Postman, Jest)',
    ],
    projects: [
      {
        id: 'innovaccer-ingest-service',
        tag: 'FASTAPI · IDEMPOTENT INGEST',
        title: 'Innovaccer Ingest Service',
        subtitle: 'FastAPI idempotent ingest-and-merge service',
        description: 'A FastAPI service for idempotent ingest-and-merge of incoming records, deployed live on Railway.',
        highlights: ['Idempotent ingest-and-merge design', 'FastAPI backend service', 'Live deployment on Railway'],
        stack: ['FastAPI', 'Python', 'Railway'],
        liveUrl: 'https://innovaccer-ingest-service-production.up.railway.app',
        repoUrl: 'https://github.com/mpca100-gif/innovaccer-ingest-service',
        mockupType: 'aws-docker',
      },
      {
        id: 'spotter-fuel-route',
        tag: 'DJANGO · FUEL ROUTE API',
        title: 'Spotter Fuel Route',
        subtitle: 'Django fuel route API',
        description: 'A Django API for planning fuel routes, with the source available on GitHub.',
        highlights: ['Django REST API for fuel route planning', 'Route and fuel-stop oriented backend', 'Source available on GitHub'],
        stack: ['Django', 'Python', 'REST API'],
        repoUrl: 'https://github.com/mpca100-gif/spotter-fuel-route',
        mockupType: 'bus',
      },
      {
        id: 'whatsapp-integrations',
        tag: 'PRODUCTION CLIENT WORK · WEBSITE ON CALL',
        title: 'Client Websites & WhatsApp Chatbots',
        subtitle: 'Full-stack web builds with direct WhatsApp customer communication',
        description:
          'During my Junior Developer Internship at Website On Call, developed and maintained multiple client websites with MongoDB, Express.js, React, and Node.js, and integrated WhatsApp Chatbot workflows for direct customer engagement.',
        highlights: [
          'Built and shipped interactive UI components tailored to client specs',
          'Integrated WhatsApp Chatbot touchpoints across live client websites',
          'Diagnosed production bugs and streamlined dev workflows (~30% efficiency boost)',
        ],
        stack: ['React.js', 'Node.js', 'MongoDB', 'WhatsApp Chatbot', 'REST APIs'],
        metric: '~30% Dev Efficiency',
        mockupType: 'whatsapp',
      },
      {
        id: 'cloud-devops-stack',
        tag: 'INFRASTRUCTURE & DATA LAYER',
        title: 'Containerized APIs, Databases & Cloud',
        subtitle: 'Docker, AWS (EC2, S3, VPC), MongoDB, PostgreSQL & Vector Stores',
        description:
          'Designed normalized and document data models across PostgreSQL and MongoDB, containerized full-stack services with Docker, and configured AWS compute, storage, and networking primitives alongside GitHub Actions CI/CD.',
        highlights: [
          'AWS EC2, S3, and VPC configuration for application hosting and storage',
          'Dockerized Next.js & Node.js services with Jest & Postman API testing',
          'Hybrid data architecture spanning SQL, NoSQL, Pinecone, and ChromaDB',
        ],
        stack: ['AWS (EC2, S3, VPC)', 'Docker', 'PostgreSQL', 'MongoDB', 'GitHub Actions', 'Linux'],
        mockupType: 'aws-docker',
      },
    ],
  },
  {
    id: 'dsa-leadership',
    doorLabelTop: 'DSA &',
    doorLabelBottom: 'LEADERSHIP',
    title: 'DSA & Leadership',
    kicker: '450+ LEETCODE · HACKATHONS · TECHNICAL WRITING',
    summary:
      'Strong CS fundamentals backed by 450+ LeetCode solutions, national hackathon placement, open-source contributions, technical writing, and campus leadership.',
    color: '#8E5334',
    colorDark: '#724127',
    accentTint: '#A96744',
    capabilities: [
      '450+ Data Structures & Algorithms problems solved',
      '5th Position — India Open Marathon Hackathon',
      'Technical Content Writing (Web3 & Modern Dev)',
      'Placement Coordinator & Open-Source Contributor',
      'PW Skills Full Stack Program (PwC-certified)',
    ],
    projects: [
      {
        id: 'leetcode-cs',
        tag: 'ALGORITHMS & CS CORE',
        title: '450+ DSA Problems & CS Foundations',
        subtitle: 'Consistent problem-solving on LeetCode (sidpratap3456)',
        description:
          'Solved 450+ Data Structures and Algorithms problems on LeetCode alongside deep academic grounding in OOP, DBMS, Operating Systems, Computer Networks, and System Design Basics.',
        highlights: [
          '450+ problems across arrays, trees, graphs, dynamic programming & greedy',
          'Strong grounding in DSA, OOP, DBMS, OS, Networks, and System Design',
          'Incoming MCA scholar at Indian Institute of Technology (IIT) Patna (2026–2028)',
        ],
        stack: ['DSA', 'Python', 'TypeScript', 'OOP', 'DBMS', 'System Design'],
        metric: '450+ LeetCode',
        mockupType: 'leetcode',
      },
      {
        id: 'hackathons-leadership',
        tag: 'HACKATHONS · WRITING · COMMUNITY',
        title: 'Hackathons, Technical Writing & Leadership',
        subtitle: 'India Open Marathon #5, Current Technical Literature & Placement Cell',
        description:
          'Secured 5th position in the India Open Marathon Hackathon, competed in a Bhopal hackathon, served as Placement Coordinator, authored Web3 & engineering articles, and contributed to open-source projects on GitHub.',
        highlights: [
          'Secured 5th position in India Open Marathon Hackathon + Bhopal Hackathon',
          'Authored technical articles on Web3 & software dev at Current Technical Literature',
          'Served as Placement Coordinator & completed PW Skills (PwC-certified curriculum)',
        ],
        stack: ['Hackathons', 'Web3 Writing', 'Open Source', 'GitHub', 'Leadership'],
        metric: '5th Place National Hackathon',
        mockupType: 'hackathon',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js (App Router)', 'Tailwind CSS', 'Responsive Web Design'],
  },
  {
    category: 'Backend & Auth',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'WebSockets', 'JWT', 'OAuth 2.0', 'NextAuth.js'],
  },
  {
    category: 'Databases & Vector',
    items: ['MongoDB', 'PostgreSQL', 'Pinecone', 'ChromaDB', 'Database Modeling', 'Query Optimization'],
  },
  {
    category: 'AI & GenAI',
    items: ['LangChain', 'RAG', 'OpenAI API', 'Gemini API', 'Hugging Face', 'Prompt Engineering', 'Vector Embeddings'],
  },
  {
    category: 'Python & Data Analytics',
    items: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SQL', 'Excel', 'Data Cleaning', 'Exploratory Data Analysis'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['AWS (EC2, S3, VPC)', 'Docker', 'Linux', 'Git', 'GitHub Actions', 'CI/CD Fundamentals'],
  },
  {
    category: 'Testing & Integrations',
    items: ['WhatsApp Chatbot Integration', 'Jest', 'Postman', 'Unit Testing', 'API Testing'],
  },
  {
    category: 'CS Fundamentals',
    items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design Basics'],
  },
];

export const STORY_TIMELINE: StoryEntry[] = [
  {
    id: 'iit-patna',
    yearDisplay: '2026',
    dateRange: 'Graduated 2026',
    role: 'Master of Computer Applications (MCA)',
    organization: 'Indian Institute of Technology (IIT) Patna',
    location: 'India',
    bullets: [
      'Focused on MERN stack development, data analytics, databases and software engineering.',
      'Applied computer science foundations to full-stack web applications and data-driven problem-solving.',
    ],
  },
  {
    id: 'website-on-call',
    yearDisplay: '2025',
    dateRange: 'NOV 2024 — MAR 2025',
    role: 'Junior Developer Intern',
    organization: 'Website On Call',
    bullets: [
      'Developed and maintained multiple client websites using React, Node.js, Express, and MongoDB, building frontend components and core functionality.',
      'Integrated WhatsApp Chatbot functionality across client websites for direct customer communication.',
      'Implemented interactive UI enhancements, fixed bugs in existing codebases, and used AI-assisted workflows for ~30% faster delivery.',
    ],
  },
  {
    id: 'current-tech-lit',
    yearDisplay: '2026',
    dateRange: 'JUN 2024 — NOV 2024',
    role: 'Technical Content Writer Intern',
    organization: 'Current Technical Literature',
    bullets: [
      'Researched and authored technical content on emerging technologies including Web3 and modern software development.',
      'Translated complex engineering concepts into structured, accessible technical documentation.',
    ],
  },
  {
    id: 'bca-aps',
    yearDisplay: '2026',
    dateRange: 'Graduated 2026 · CGPA 7.0',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'APS University, Rewa',
    bullets: [
      'Built core foundations in DSA, OOP, DBMS, Operating Systems, and Computer Networks while solving 450+ LeetCode problems.',
      'Served as Placement Coordinator, placed 5th in the India Open Marathon Hackathon, and completed the PW Skills Full Stack Program (PwC-certified).',
    ],
  },
];

export const ACHIEVEMENTS = [
  'Secured 5th position in India Open Marathon Hackathon; also participated in a hackathon in Bhopal.',
  'Solved 450+ Data Structures and Algorithms problems on LeetCode.',
  'Served as Placement Coordinator.',
  'Completed Full Stack Development Program from PW Skills (PwC-certified curriculum).',
  'Contributed to open-source projects through GitHub.',
];
