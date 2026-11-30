export const PROFILE = {
  name: 'Ramachandra J',
  fullName: 'RAMACHANDRA J',
  role: 'AI Engineer',
  badge: 'AI ENGINEER • BUILDER • CREATOR',
  tagline: 'Building Agentic AI systems, MCP servers and LLM-powered applications.',
  location: 'Coimbatore, Tamil Nadu',
  phone: '+91 8825926466',
  email: 'ramthinks07@gmail.com',
  summary:
    'AI/ML engineer-in-training specializing in agentic AI, Model Context Protocol (MCP) servers and LLM-powered automation, building with Python, the OpenAI Agents SDK, LangGraph and n8n. Delivered an OAuth-secured MCP server for Google Classroom and a human-in-the-loop recruitment platform powered by Gemini. Seeking an AI/ML internship to build reliable, real-world AI systems within an engineering team.',
  socials: {
    github: 'https://github.com/Rama-chandra55',
    linkedin: 'https://www.linkedin.com/in/j-ramachandra-56549b326/',
    kaggle: 'https://www.kaggle.com/rock0707',
    huggingface: 'https://huggingface.co/Tensor101',
    email: 'https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new',
  },
  heroStats: [
    { id: 'degree', label: 'B.E. CSE (AI & ML)', icon: 'graduation' },
    { id: 'grad', label: '2028 Graduation', icon: 'calendar' },
    { id: 'cgpa', label: 'CGPA 7.60', icon: 'star' },
    { id: 'projects', label: '3+ Featured Projects', icon: 'folder' },
  ],
  heroTags: ['Agentic AI', 'Generative AI', 'RAG', 'Multi-Agent Systems'],
};

export const EDUCATION = {
  degree: 'B.E. in Computer Science and Engineering (AI & ML)',
  period: '2024 – 2028 (Expected)',
  institution: 'Sri Krishna College of Technology, Coimbatore',
  cgpa: '7.60 / 10',
};

export const SKILL_CATEGORIES = [
  {
    title: 'Agentic AI & LLMs',
    accent: 'violet',
    items: [
      'OpenAI Agents SDK',
      'LangChain',
      'LangGraph',
      'MCP (FastMCP)',
      'RAG',
      'Qdrant (Vector DB)',
      'Gemini API',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Backend & Security',
    accent: 'cyan',
    items: [
      'FastAPI',
      'REST APIs',
      'n8n',
      'OAuth 2.1',
      'PostgreSQL',
      'Pydantic',
      'Redis',
      'Airtable',
    ],
  },
  {
    title: 'ML & Data',
    accent: 'pink',
    items: [
      'Neural Networks',
      'TensorFlow',
      'scikit-learn',
      'XGBoost',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    title: 'Languages & DevOps',
    accent: 'indigo',
    items: ['Python', 'SQL', 'Git', 'GitHub', 'GitHub Actions', 'Docker', 'Render'],
  },
];

export const WORK_EXPERIENCE = [
  {
    role: 'Generative AI Intern',
    company: 'Accent Techno Soft',
    location: 'Coimbatore, Tamil Nadu',
    period: '26 Oct 2026 – 30 Nov 2026',
    highlights: [
      'Designed and built a customer support agent system with the OpenAI Agents SDK in Python to handle customer queries through LLM-driven agents.',
      'Engineered agent instructions, tool integrations and routing logic so the system resolves routine support requests and escalates cases that need human attention.',
      'Applied prompt engineering and structured outputs to keep agent responses consistent, and iteratively tested agent behaviour against realistic support scenarios.',
    ],
    stack: ['Python', 'OpenAI Agents SDK', 'Structured Outputs', 'Prompt Engineering', 'Tool Routing'],
  },
];

export const PROJECTS = [
  {
    id: 'classpilot-ai',
    title: 'ClassPilot AI',
    badge: 'MCP SERVER',
    shortDesc: 'Google Classroom assistant for courses, materials and deadlines.',
    subtitle: 'OAuth-Secured MCP Server for Google Classroom',
    liveUrl: 'https://classpilot-ai.floot.app/',
    github: 'https://github.com/Rama-chandra55/classpilot-ai',
    cardStack: ['Python', 'FastMCP', 'MCP', 'Google APIs', 'OAuth 2.1', 'PostgreSQL'],
    stack: [
      'Python',
      'FastMCP',
      'PostgreSQL',
      'Google Classroom & Drive APIs',
      'OAuth 2.1',
      'Docker',
      'Render',
    ],
    highlights: [
      'Built a read-only MCP server with six tools that lets AI assistants (ChatGPT, Claude Desktop, Cursor) query a student’s Google Classroom courses, materials and upcoming deadlines.',
      'Implemented multimodal extraction of text and diagrams from Google Docs, Slides, Sheets, PPTX, PDF and DOCX files, using heuristics that filter out logos and watermarks.',
      'Secured the platform with dual-OAuth isolation (OAuth 2.1 + PKCE S256), Fernet-encrypted refresh tokens, SHA-256 hashed bearer tokens, multi-tenant PostgreSQL storage and in-memory file handling; validated with 430+ tests and GitHub Actions CI.',
    ],
  },
  {
    id: 'hireflow-ai',
    title: 'HireFlow AI',
    badge: 'AI RECRUITMENT WORKFLOW',
    shortDesc: 'Resume screening workflow with Gemini and human review.',
    subtitle: 'Human-in-the-Loop Recruitment Automation Platform',
    liveUrl: 'https://hireflow-ai.floot.app/',
    github: 'https://github.com/Rama-chandra55/HireFlow-AI',
    cardStack: ['n8n', 'Gemini API', 'Airtable', 'PDF extraction', 'Gmail'],
    stack: [
      'n8n',
      'Floot (TypeScript/React)',
      'Google Gemini API',
      'Airtable',
      'Gmail API (OAuth 2.0)',
      'REST APIs',
      'Render',
    ],
    highlights: [
      'Built a human-in-the-loop recruitment automation platform covering application intake, private PDF storage, resume text extraction, validation and duplicate detection.',
      'Used Gemini to extract structured, role-specific evidence into Airtable review packets, with Gmail notifications and an OAuth-protected recruiter workspace; final hiring decisions stay with a human.',
      'Resolved out-of-memory failures on a 512 MB Render instance by moving PDF text extraction upstream and replacing heavy n8n LangChain nodes with lightweight Gemini REST calls and structured JSON validation.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Agentic AI Certified Foundations Associate',
    issuer: 'Oracle University',
    date: 'Nov 2026',
    detail: 'Valid until Nov 2028',
    image: '/cert-oracle.jpg',
    credentialUrl:
      'https://catalog-education.oracle.com/ords/certview/sharebadge?id=81E698359B0D44982404421622F3A6C9CD3C624529165F74B02A3D397FD0EB80',
  },
  {
    title: 'Introduction to Large Language Models (LLMs)',
    issuer: 'NPTEL, IIT Madras',
    date: 'Jan – Apr 2026',
    detail: 'Elite + Silver • Top 5% • 79%',
    image: '/cert-nptel.png',
    credentialUrl:
      'https://storage.googleapis.com/2026-mar-halltickets/certificate-generation-apr26/final/regular/noc26-cs88/NOC26CS88S15050258904313792.pdf?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=archive-run%40nptel-exam.iam.gserviceaccount.com%2F20261127%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20261127T030330Z&X-Goog-Expires=900&X-Goog-SignedHeaders=host&X-Goog-Signature=d3a16a9d9f18098e425482540091a61a68dac09ededb00d7a1334038d519e85056208ac56b45131e5b153ac923ee7280baa2685c03bde55074618e5bbadb64c34d8feffbb49f313c7cd2636a33bf9fe09dde823d91619d5aaa25924f128306e544f1d836121e38d8130b1e23077efe60985a519a458e241efe52715abc4f1afc7af01b09accf77b9b2abb9cb63c22b3b77194123e79faea1d654cc2db9f6fa6bddb540fa77b23ab3be54799023cf965c4e2cfcb65cb1618b008e795542241f6e834ef0fb3a81318eadd2c5344b80376b769963b61f4834348eb541bcfd8b4a8be38f9ea5752385d31733a10f9ab604c2695813d882a6a04a841b24299a41f0e0',
  },
  {
    title: 'Machine Learning Specialization',
    issuer: 'DeepLearning.AI & Stanford Online (Coursera)',
    date: 'May – Jun 2026',
    detail: 'Supervised, Unsupervised & Recommender Systems',
    image: '/cert-coursera.png',
    credentialUrl: 'https://www.coursera.org/account/accomplishments/specialization/9NK5AK7XNVKG',
  },
];

export const ACTIVITY_PLATFORMS = [
  {
    name: 'GitHub',
    handle: '@Rama-chandra55',
    url: 'https://github.com/Rama-chandra55',
    description: 'Open-source MCP servers, agentic AI workflows, and CI-tested Python backends.',
    metric: 'Active Repositories',
  },
  {
    name: 'Hugging Face',
    handle: '@Tensor101',
    url: 'https://huggingface.co/Tensor101',
    description: 'Exploring open-weight LLMs, embeddings, and inference experiments.',
    metric: 'AI Models & Spaces',
  },
  {
    name: 'Kaggle',
    handle: '@rock0707',
    url: 'https://www.kaggle.com/rock0707',
    description: 'Tabular ML, neural network notebooks, and feature engineering practice.',
    metric: 'ML Notebooks',
  },
  {
    name: 'LinkedIn',
    handle: 'J Ramachandra',
    url: 'https://www.linkedin.com/in/j-ramachandra-56549b326/',
    description: 'Sharing engineering milestones, internship learnings, and AI system architectures.',
    metric: 'Professional Network',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'activity', label: 'Activity' },
  { id: 'contact', label: 'Contact' },
];
