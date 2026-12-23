/**
 * Centralized Portfolio Data for Prasanna Chukka
 * -------------------------------------------------
 * All project descriptions, stacks, and profile details are grounded in
 * verified GitHub repositories and user-provided information.
 * Edit placeholders marked with "EDITABLE" whenever you want to update URLs,
 * dates, or newly earned certifications.
 */

export const PROFILE = {
  name: 'Prasanna Chukka',
  firstName: 'Prasanna',
  initials: 'PC',
  tagline: 'AI/ML Student | Full-Stack Developer | Generative AI Enthusiast',
  roles: [
    'AI/ML Student',
    'Full-Stack Developer',
    'Generative AI Enthusiast',
    'RAG & Agentic AI Builder',
  ],
  heroSummary:
    'B.Tech CSE (AI & ML) student at NSRIT with a 9.11 CGPA, building practical Generative AI pipelines, machine learning models, and scalable full-stack web applications.',
  email: 'chukkaprasanna11@gmail.com',
  githubUsername: 'chukkaprasanna',
  leetcodeUsername: 'chukkaprasanna',
  links: {
    github: 'https://github.com/chukkaprasanna',
    linkedin: 'https://www.linkedin.com/in/prasanna-chukka-4a4190321',
    leetcode: 'https://leetcode.com/u/chukkaprasanna/',
    email: 'mailto:chukkaprasanna11@gmail.com',
    resumeView:
      'https://drive.google.com/file/d/1lzuo1EDqtwPEzmG2_dlCV0XU4CZ_6svv/view?usp=sharing',
    resumeDownload:
      'https://drive.google.com/uc?export=download&id=1lzuo1EDqtwPEzmG2_dlCV0XU4CZ_6svv',
  },
  availability: 'Open to AI/ML & Full-Stack Opportunities',
  location: 'Andhra Pradesh, India',
};

export const ABOUT = {
  lead: 'I turn curiosity about intelligent systems into clean, usable software.',
  paragraphs: [
    'I am pursuing a B.Tech in Computer Science & Engineering (AI & ML) at NSRIT, currently maintaining a 9.11 CGPA. Across coursework, internships, and independent builds, I focus on bridging machine learning and Generative AI with reliable full-stack engineering.',
    'From building PDF-grounded RAG chatbots using LangChain, FAISS, and Gemini to developing MERN freelancer marketplaces and AI-assisted interview preparation platforms, I enjoy owning both the backend intelligence and the user-facing experience.',
    'My career goal is to contribute as an AI/ML Engineer or Full-Stack Developer on high-impact teams—shipping reliable, human-centered products powered by modern LLMs, clean APIs, and scalable cloud architectures.',
  ],
  highlights: [
    {
      label: 'Current Focus',
      value: 'Generative AI, RAG Pipelines & Agentic Workflows',
      icon: 'Sparkles',
    },
    {
      label: 'Engineering Stack',
      value: 'MERN Stack, Python (Flask / Streamlit) & AWS Cloud',
      icon: 'Layers',
    },
    {
      label: 'Academic Standing',
      value: '9.11 CGPA in B.Tech CSE (AI & ML) at NSRIT',
      icon: 'GraduationCap',
    },
    {
      label: 'Career Goal',
      value: 'Build production AI & Full-Stack software that solves real problems',
      icon: 'Target',
    },
  ],
};

export const EDUCATION = {
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Computer Science & Engineering — Artificial Intelligence & Machine Learning',
  institution: 'NSRIT (Nadimpalli Satyanarayana Raju Institute of Technology)',
  cgpa: 9.11,
  scale: 10,
  status: 'Currently Pursuing', // EDITABLE: e.g. "2023 – 2027"
  focusAreas: [
    'Machine Learning & Supervised Modeling',
    'Generative AI & Retrieval-Augmented Generation',
    'Data Structures & Algorithms',
    'Full-Stack Web Engineering',
    'Database Management Systems (SQL & NoSQL)',
    'Cloud Computing Fundamentals (AWS)',
  ],
};

export const SKILL_CATEGORIES = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'AI / ML',
  'Databases',
  'Cloud & Tools',
];

export const SKILLS = [
  // Programming
  { name: 'Python', category: 'Programming', icon: 'python', color: '#3776AB' },
  { name: 'JavaScript', category: 'Programming', icon: 'javascript', color: '#F7DF1E' },
  { name: 'Java', category: 'Programming', icon: 'java', color: '#F89820' },

  // Frontend
  { name: 'React.js', category: 'Frontend', icon: 'react', color: '#61DAFB' },
  { name: 'HTML5', category: 'Frontend', icon: 'html', color: '#E34F26' },
  { name: 'CSS3', category: 'Frontend', icon: 'css', color: '#1572B6' },
  { name: 'Bootstrap', category: 'Frontend', icon: 'bootstrap', color: '#7952B3' },

  // Backend
  { name: 'Node.js', category: 'Backend', icon: 'node', color: '#339933' },
  { name: 'Express.js', category: 'Backend', icon: 'express', color: '#94A3B8' },
  { name: 'Flask', category: 'Backend', icon: 'flask', color: '#A78BFA' },
  { name: 'REST APIs & JWT', category: 'Backend', icon: 'jwt', color: '#D63AFF' },

  // AI / ML
  { name: 'LangChain', category: 'AI / ML', icon: 'langchain', color: '#34D399' },
  { name: 'RAG & FAISS', category: 'AI / ML', icon: 'faiss', color: '#38BDF8' },
  { name: 'Google Gemini API', category: 'AI / ML', icon: 'gemini', color: '#818CF8' },
  { name: 'Ollama (LLMs)', category: 'AI / ML', icon: 'ollama', color: '#C084FC' },
  { name: 'Scikit-learn', category: 'AI / ML', icon: 'sklearn', color: '#F7931E' },
  { name: 'Pandas & NumPy', category: 'AI / ML', icon: 'pandas', color: '#60A5FA' },
  { name: 'OpenCV', category: 'AI / ML', icon: 'opencv', color: '#5C3EE8' },

  // Databases
  { name: 'SQL', category: 'Databases', icon: 'sql', color: '#38BDF8' },
  { name: 'MongoDB', category: 'Databases', icon: 'mongodb', color: '#47A248' },
  { name: 'PostgreSQL', category: 'Databases', icon: 'postgresql', color: '#4169E1' },

  // Cloud & Tools
  { name: 'AWS Cloud', category: 'Cloud & Tools', icon: 'aws', color: '#FF9900' },
  { name: 'Amazon S3', category: 'Cloud & Tools', icon: 's3', color: '#569A31' },
  { name: 'Amazon EC2', category: 'Cloud & Tools', icon: 'ec2', color: '#FF9900' },
  { name: 'Cloud Deployment', category: 'Cloud & Tools', icon: 'deploy', color: '#38BDF8' },
  { name: 'Git & GitHub', category: 'Cloud & Tools', icon: 'git', color: '#F05032' },
  { name: 'Vite', category: 'Cloud & Tools', icon: 'vite', color: '#646CFF' },
  { name: 'Postman / Axios', category: 'Cloud & Tools', icon: 'postman', color: '#FF6C37' },
];

/**
 * EDITABLE: Add exact internship dates, mentors, or certificate links here anytime.
 * Descriptions stay strictly aligned with verified internship titles.
 */
export const INTERNSHIPS = [
  {
    id: 'codecraft',
    role: 'Agentic AI Intern',
    organization: 'CodeCraft',
    track: 'Agentic AI & LLM Systems',
    period: 'Internship Track', // EDITABLE: replace with e.g. "May 2026 – Jul 2026"
    summary:
      'Focused on Agentic AI concepts and building practical, LLM-driven workflows that connect reasoning pipelines with real-world tools and structured outputs.',
    tags: ['Agentic AI', 'Generative AI', 'LLMs', 'Python'],
    accent: 'from-purple-500 to-fuchsia-500',
  },
  {
    id: 'msme',
    role: 'Python Full Stack Intern',
    organization: 'MSME',
    track: 'Full-Stack Web Engineering',
    period: 'Internship Track', // EDITABLE: replace with exact dates
    summary:
      'Hands-on internship covering Python-based backend development, frontend web technologies, database integration, and end-to-end full-stack application workflows.',
    tags: ['Python', 'Full-Stack', 'Web Development', 'Databases'],
    accent: 'from-sky-500 to-blue-600',
  },
  {
    id: 'dexterity',
    role: 'AI Intern',
    organization: 'Dexterity AI',
    track: 'Artificial Intelligence & ML',
    period: 'Internship Track', // EDITABLE: replace with exact dates
    summary:
      'Worked on applied artificial intelligence workflows—strengthening foundations in data preprocessing, model evaluation, and translating ML experiments into usable applications.',
    tags: ['Artificial Intelligence', 'Machine Learning', 'Python', 'Data Analysis'],
    accent: 'from-violet-500 to-cyan-400',
  },
  {
    id: 'apssdc',
    role: 'Cloud Computing Intern',
    organization: 'APSSDC',
    track: 'Cloud Technologies and AWS',
    period: 'Internship Track', // EDITABLE: replace with exact dates
    summary:
      'Completed a Cloud Computing Internship focused on Cloud Technologies and AWS—learning Amazon S3 storage, Amazon EC2 instances, and cloud application deployment.',
    tags: ['AWS', 'Amazon S3', 'Amazon EC2', 'Cloud Deployment'],
    accent: 'from-purple-500 to-sky-400',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'AI / GenAI',
  'Full-Stack',
  'Machine Learning',
  'Cloud / IoT',
];

/**
 * Verified GitHub repositories were inspected to populate accurate stacks,
 * modules, and architecture summaries.
 *
 * EDITABLE PLACEHOLDERS:
 * Smart Refrigerator & College Event Management have `githubUrl: null` until verified.
 * Replace `null` with your verified repo URL string when ready.
 */
export const PROJECTS = [
  {
    id: 'skyle',
    title: 'SKYLE',
    subtitle: 'MERN Freelancer Marketplace',
    category: 'Full-Stack',
    featured: true,
    previewType: 'skyle',
    githubUrl: 'https://github.com/Saitej751/skyle-V1',
    githubVerified: true,
    liveUrl: null,
    summary:
      'Full-stack marketplace connecting clients and freelancers with role-based JWT authentication, project CRUD management, proposal bidding workflows, and a freelancer analytics dashboard.',
    architecture: [
      'Client (React.js + React Router DOM + Axios + Bootstrap) communicates with modular REST endpoints.',
      'Express.js & Node.js server organized into clean config, controllers, middleware, models, and routes.',
      'MongoDB & Mongoose ODM persist three core collections: Users, Projects, and Proposals.',
      'JWT & BcryptJS power encrypted password storage and role-based access (Client / Freelancer).',
    ],
    features: [
      'User registration, login, password hashing, and JWT-based role authorization (Client / Freelancer).',
      'Full project lifecycle: create, browse, view single project, update, and delete listings.',
      'Proposal bidding module allowing freelancers to submit proposals and clients to accept or reject bids.',
      'Freelancer dashboard tracking total, accepted, rejected, and pending proposals.',
    ],
    techStack: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'BcryptJS',
      'Axios',
      'Bootstrap',
    ],
    accent: 'from-violet-600/30 via-purple-500/20 to-blue-500/30',
  },
  {
    id: 'hireprep-ai',
    title: 'HirePrep AI',
    subtitle: 'AI Interview Preparation Platform',
    category: 'AI / GenAI',
    featured: true,
    previewType: 'hireprep',
    githubUrl: 'https://github.com/chukkaprasanna/HirePrep_ai',
    githubVerified: true,
    liveUrl: null,
    summary:
      'Web-based interview prep platform featuring aptitude tests, technical rounds, and AI-driven mock interviews that evaluate voice responses, facial expressions, posture, and confidence.',
    architecture: [
      'Flask REST backend with CORS and PostgreSQL (psycopg2) persists aptitude, coding, and interview question banks.',
      'Integrates SambaNova API and local Ollama (llava-llama3:8b) for structured JSON question generation and multimodal analysis.',
      'OpenCV + SoundDevice capture live video and audio (`camicco.py`) paired with SpeechRecognition and TextBlob.',
      'Dedicated confidence evaluator (`photo.py`) reviews posture, eye contact, facial expression, and appearance.',
    ],
    features: [
      'Tailored 30-MCQ aptitude generator (12 Quant, 12 Logical, 6 Verbal) calibrated by company, role, skills, and package.',
      'Technical rounds, coding question storage, signup/login, profile, and career preparation pages.',
      'Voice and video mock interview recording with transcript and sentiment analysis.',
      'Multimodal image-based confidence scoring returning structured posture and expression feedback.',
    ],
    techStack: [
      'Python',
      'Flask',
      'PostgreSQL',
      'Ollama',
      'SambaNova API',
      'OpenCV',
      'SpeechRecognition',
      'TextBlob',
      'HTML / CSS',
    ],
    accent: 'from-purple-600/30 via-fuchsia-500/20 to-sky-500/30',
  },
  {
    id: 'college-rag',
    title: 'College RAG-Based Query System',
    subtitle: 'AI-Powered College Document Chatbot',
    category: 'AI / GenAI',
    featured: true,
    previewType: 'rag',
    githubUrl: 'https://github.com/chukkaprasanna/college-rag-chatbot',
    githubVerified: true,
    liveUrl: null,
    summary:
      'Developed an AI-powered college query system using Retrieval-Augmented Generation (RAG) to provide accurate, context-aware answers from college documents. It simplifies information access through intelligent document retrieval and AI-generated responses.',
    architecture: [
      'Ingests core college PDF documents (`Academic_Policy.pdf`, `Attendance_Rules.pdf`, `Hostel_Rules.pdf`, `Library_Rules.pdf`, `Placement_Guidelines.pdf`, `Student_Handbook.pdf`) via `loader.py`.',
      'Splits documents into semantic chunks (`splitter.py`) and builds dense vector embeddings (`embeddings.py`) stored in `index.faiss` / `index.pkl`.',
      'Retrieves the most relevant document context (`retriever.py`) using semantic search to ground LLM responses.',
      'Combines retrieved context with structured prompts (`prompts.py`, `rag.py`) for accurate, context-aware answers.',
    ],
    features: [
      'Context-aware Q&A across academic policies, attendance rules, hostel rules, library rules, placements, and the student handbook.',
      'Intelligent semantic document retrieval backed by vector indexing (`index.faiss`).',
      'Modular Python architecture with dedicated scripts for loading, splitting, embedding, retrieval, prompting, and testing.',
    ],
    techStack: ['Python', 'RAG', 'LLMs', 'Semantic Search'],
    accent: 'from-cyan-500/30 via-blue-500/20 to-purple-500/30',
  },
  {
    id: 'churn-prediction',
    title: 'Customer Churn Prediction',
    subtitle: 'ML Classification & Tuning Pipeline',
    category: 'Machine Learning',
    featured: false,
    previewType: 'churn',
    githubUrl: 'https://github.com/chukkaprasanna/churn_prediction',
    githubVerified: true,
    liveUrl: null,
    summary:
      'Machine learning workflow analyzing customer behavior to flag churn risk using preprocessing, feature scaling, cross-validated hyperparameter tuning, and classification metrics.',
    architecture: [
      'Loads `Churn_Modelling.csv` with Pandas, checks and drops missing values cleanly.',
      'Encodes categorical features (`Geography`, `Gender`) via LabelEncoder and splits 80/20 train-test sets.',
      'Applies StandardScaler normalization before training K-Nearest Neighbors classification.',
      'Runs 5-fold `GridSearchCV` across neighbor count, weights, algorithm, distance metric, and Minkowski power `p`.',
    ],
    features: [
      'Comprehensive hyperparameter grid search (`n_neighbors`, `weights`, `algorithm`, `metric`, `p`) with parallel execution.',
      'Evaluates best estimator using Confusion Matrix, Accuracy Score, and full Classification Report.',
      'Repository README outlines broader classification framing including Logistic Regression and Random Forest.',
    ],
    techStack: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'KNN',
      'GridSearchCV',
    ],
    accent: 'from-blue-600/30 via-indigo-500/20 to-cyan-400/30',
  },
  {
    id: 'smart-refrigerator',
    title: 'Smart Refrigerator',
    subtitle: 'IoT-Inspired Smart Inventory App',
    category: 'Cloud / IoT',
    featured: false,
    previewType: 'fridge',
    githubUrl: 'https://github.com/chukkaprasanna/Smart_Refridgerator',
    githubVerified: true,
    liveUrl: null,
    summary:
      'IoT-based smart appliance web application concept designed to monitor food storage, track expiry dates, surface real-time inventory updates, send low-supply alerts, and suggest recipes.',
    architecture: [
      'Multi-page responsive frontend covering authentication, fridge overview, inventory tracking, and recipe ideas.',
      'Modular views for adding items, monitoring food freshness/expiry, and reviewing appliance information.',
      'Structured as a clean lightweight web interface ready to integrate with real IoT sensor feeds.',
    ],
    features: [
      'Inventory dashboard for tracking stored food items and monitoring expiry timelines.',
      'Recipe suggestion module tailored around items currently available inside the fridge.',
      'Low-stock alert workflow aimed at reducing food waste and simplifying kitchen management.',
      'Clean login, registration, item entry, and appliance info pages.',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'IoT Concept'],
    accent: 'from-emerald-500/25 via-cyan-500/20 to-blue-600/30',
  },
  {
    id: 'college-events-aws',
    title: 'College Event Management',
    subtitle: 'AWS Cloud-Powered Campus Platform',
    category: 'Cloud / IoT',
    featured: false,
    previewType: 'aws',
    githubUrl: 'https://github.com/chukkaprasanna/college_event_management-aws-cloud-app-',
    githubVerified: true,
    liveUrl: null,
    summary:
      'Cloud-based college event platform leveraging AWS to streamline event creation, student registration, notifications, scheduling, and reliable data storage across campus categories.',
    architecture: [
      'Event category portals organized across Culturals, Hackathons, Sports, and Workshops.',
      'Frontend authentication and registration flows built with modular HTML, CSS, and JavaScript.',
      'Designed around AWS cloud services for scalability, accessibility, notifications, and data storage.',
    ],
    features: [
      'Dedicated category browsing for campus culturals, hackathons, sports events, and workshops.',
      'Event creation, student registration, scheduling, and dashboard management views.',
      'User sign-up and login interfaces supporting streamlined campus event coordination.',
    ],
    techStack: ['AWS Cloud', 'HTML5', 'CSS3', 'JavaScript'],
    accent: 'from-amber-500/25 via-purple-500/20 to-blue-500/30',
  },
];

/**
 * Achievements & Certifications — strictly grounded in verified info.
 * Never invent awards, hackathon rankings, or third-party credentials.
 * EDITABLE: Add verified certificates, NPTEL/Coursera/AWS badges, or awards below!
 */
export const ACHIEVEMENTS = [
  {
    id: 'cgpa',
    metric: '9.11',
    suffix: '/ 10',
    title: 'Academic Excellence in AI & ML',
    detail: 'Consistent high CGPA in B.Tech CSE (AI & ML) at NSRIT.',
    icon: 'Trophy',
    accent: 'from-purple-500 to-violet-400',
  },
  {
    id: 'internships',
    metric: '4',
    suffix: '',
    title: 'Technical Internships Completed',
    detail: 'CodeCraft (Agentic AI), MSME (Python Full Stack), Dexterity AI, and APSSDC (AWS Cloud).',
    icon: 'Briefcase',
    accent: 'from-sky-400 to-blue-500',
  },
  {
    id: 'projects',
    metric: '6',
    suffix: '',
    title: 'Featured Full-Stack & AI Builds',
    detail: 'Spanning MERN marketplaces, RAG chatbots, ML tuning, IoT concepts, and AWS.',
    icon: 'Rocket',
    accent: 'from-fuchsia-400 to-purple-500',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Agentic AI Internship',
    issuer: 'CodeCraft',
    category: 'Generative AI / Agents',
    credentialUrl: null, // EDITABLE: add certificate verification URL
    status: 'Internship Track',
  },
  {
    title: 'Python Full Stack Internship',
    issuer: 'MSME',
    category: 'Full-Stack Engineering',
    credentialUrl: null, // EDITABLE: add certificate verification URL
    status: 'Internship Track',
  },
  {
    title: 'Artificial Intelligence Internship',
    issuer: 'Dexterity AI',
    category: 'AI & Machine Learning',
    credentialUrl: null, // EDITABLE: add certificate verification URL
    status: 'Internship Track',
  },
  {
    title: 'Cloud Computing Internship – Cloud Technologies and AWS',
    issuer: 'APSSDC',
    category: 'Cloud & AWS',
    credentialUrl: null, // EDITABLE: add certificate verification URL
    status: 'Internship Track',
  },
];

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'internships', label: 'Internships' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'profiles', label: 'Profiles' },
  { id: 'contact', label: 'Contact' },
];
