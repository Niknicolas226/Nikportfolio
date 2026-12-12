// ============================================================================
// Portfolio Content Configuration
// EDIT: Replace all bracketed [placeholders] with your own details.
// Updating this single file updates the entire website without touching markup.
// ============================================================================

export const personalInfo = {
  // EDIT: Your full name and initials (used for logo mark & avatar fallback)
  name: 'Aditya Tamta',
  initials: 'AT',
  // EDIT: Primary role shown in Hero & metadata
  role: 'MCA (AI & Data Science) Student',
  // EDIT: 3 roles that rotate in the Hero subtitle
  rotatingRoles: [
    'Backend Developer',
    'Python & FastAPI',
    'AI / ML Builder',
  ],
  // EDIT: One-line value proposition (visitors should get what you do in <5 seconds)
  tagline:
    'MCA (AI & Data Science) student building backend systems, RESTful APIs, and AI/ML applications in Python.',
  // EDIT: 3–4 sentences in a confident, friendly first-person tone
  bio: [
    'MCA (AI & Data Science) student with hands-on experience building backend systems, RESTful APIs, and AI/ML applications in Python.',
    'Worked on projects covering face-recognition attendance, NLP-based resume analysis, and financial anomaly detection, using FastAPI, Flask, React, and Docker.',
    'Strong foundation in Data Structures, OOP, and system design. Currently seeking a Backend, Python, or AI/ML role or internship.',
  ],
  location: 'Dehradun, India',
  // EDIT: Availability badge shown in Hero and Contact
  availability: 'Open to Backend, Python & AI/ML Roles',
  email: 'adityanikt622@gmail.com',
  phone: '', // Optional: set to '' to hide
  // EDIT: Link to your hosted PDF resume (e.g. '/resume.pdf' placed in public/)
  resumeUrl: '[https://example.com/your-resume.pdf]',
  // Portfolio portrait saved locally in public/images/
  avatarUrl: '/images/aditya-portrait.jpg',
  // EDIT: Short "what I'm into / quick facts" list in About
  funFacts: [
    'Pursuing MCA in AI & Data Science (2025 – 2027) at Graphic Era Hill University',
    'Built NLP resume analysis, financial anomaly detection, and face-recognition systems',
    'Completed GeeksforGeeks DSA to Development program (May – Aug 2025)',
    'Focused on clean API design, reproducible Docker setups, and practical AI',
  ],
};

// EDIT: 3–4 key stats shown in the About section
export const stats = [
  { value: '10+', label: 'GitHub Repositories' },
  { value: '7+', label: 'Featured Projects' },
  { value: '8.0', label: 'BCA CGPA (/ 10)' },
  { value: '96%', label: 'Class XII (CS)' },
];

// EDIT: Social links shown in Contact & Footer (leave url as '' to hide an item)
export const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/Niknicolas226', handle: '@Niknicolas226' },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/aditya-tamta-450565234/',
    handle: 'aditya-tamta',
  },
  { name: 'Twitter / X', url: '' },
  { name: 'Dribbble', url: '' },
];

// EDIT: Skills grouped by the 5 required categories
export const skillCategories = [
  {
    category: 'Frontend',
    description: 'Responsive interfaces, modern React apps, and clean component architecture.',
    items: ['React', 'JavaScript (ES6+)', 'TypeScript', 'Tailwind CSS', 'HTML5 & CSS3', 'Vite'],
  },
  {
    category: 'Backend',
    description: 'Backend systems, RESTful APIs, and AI/ML applications in Python.',
    items: ['Python', 'FastAPI', 'Flask', 'Node.js', 'RESTful APIs', 'SQL / PostgreSQL'],
  },
  {
    category: 'Tools',
    description: 'Containerization, version control, and applied AI/data tooling.',
    items: ['Docker', 'Git & GitHub', 'Pandas & NumPy', 'NLP / ML Pipelines', 'Linux CLI', 'Vercel'],
  },
  {
    category: 'Design',
    description: 'Clear visual hierarchy, accessible interfaces, and interactive UI systems.',
    items: ['UI/UX Design', 'Figma', 'Responsive Design', 'WCAG Accessibility', 'HUD & Editorial UI'],
  },
  {
    category: 'Soft Skills',
    description: 'Core computer science foundations and collaborative habits.',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (OOP)',
      'System Design',
      'Technical Documentation',
    ],
  },
];

// EDIT: Project categories for the filter bar (keep 'All' first)
export const projectCategories = ['All', 'Web', 'Mobile', 'Design'];

// EDIT: Your projects (populated from your GitHub repositories).
// `thumbnailVariant` ('editorial' | 'grid' | 'waves' | 'cards') renders a pure-SVG placeholder when `image` is empty.
export const projects = [
  {
    id: 'nikspider',
    title: 'NikSpider',
    category: 'Web',
    shortDescription:
      'Autonomous AI AppSec platform with an 8-stage pipeline, two-agent debate triage, interactive spider control surface, and 1-click live retest engine.',
    fullDescription:
      'NikSpider is an autonomous application security platform designed to automate vulnerability discovery and triage. It combines an 8-stage scanning pipeline with a two-agent debate triage workflow, an interactive spider control surface, and a 1-click live retest engine.',
    tech: ['TypeScript', 'AI Agents', 'AppSec', 'Web'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/nikspider',
    image: '',
    thumbnailVariant: 'grid',
    role: 'Creator & Lead Engineer',
    challenge:
      'Manual security triage produces high false-positive rates and slows down verification between fixes and retests.',
    solution:
      'Built an 8-stage autonomous pipeline paired with two-agent debate triage and an interactive control surface for 1-click live retesting.',
    outcome:
      'Streamlined vulnerability validation into a unified, operator-friendly AppSec workflow.',
  },
  {
    id: 'healthbuddy',
    title: 'HealthBuddy',
    category: 'Web',
    shortDescription:
      'Clinical decision-support and risk stratification platform tailored for South Asian cardiometabolic health.',
    fullDescription:
      'HealthBuddy is a clinical decision-support and risk stratification platform built specifically around South Asian cardiometabolic risk profiles, helping surface actionable health insights early.',
    tech: ['Python', 'Clinical AI', 'Risk Modeling'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/HealthBuddy',
    image: '',
    thumbnailVariant: 'cards',
    role: 'Creator & Developer',
    challenge:
      'Standard cardiometabolic risk calculators often under-account for South Asian population-specific risk factors.',
    solution:
      'Engineered a Python-based risk stratification and clinical decision-support workflow calibrated for relevant cardiometabolic markers.',
    outcome:
      'Delivered a focused decision-support tool for clearer risk assessment and preventative care.',
  },
  {
    id: 'thenextopportunityfinder',
    title: 'The Next Opportunity Finder',
    category: 'Web',
    shortDescription:
      'AI-powered career opportunity platform that helps candidates discover and evaluate relevant next roles.',
    fullDescription:
      'The Next Opportunity Finder is an AI-powered career discovery platform built in JavaScript to streamline how students and professionals find, filter, and track meaningful career opportunities.',
    tech: ['JavaScript', 'AI Matching', 'Web App'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/Thenextopportunityfinder',
    image: '',
    thumbnailVariant: 'editorial',
    role: 'Full-Stack Developer',
    challenge:
      'Job seekers waste hours sifting through noisy, repetitive listings that do not match their actual skills or goals.',
    solution:
      'Created an AI-assisted discovery flow that surfaces relevant opportunities with cleaner filtering and role context.',
    outcome:
      'Starred open-source project helping users cut down search fatigue and focus on high-fit opportunities.',
  },
  {
    id: 'filecore',
    title: 'FileCore',
    category: 'Design',
    shortDescription:
      'Cyberpunk mechanical HUD file suite with a distinctive, tactile interface deployed on Vercel.',
    fullDescription:
      'FileCore is a cyberpunk mechanical HUD file suite combining sharp visual direction with fast client-side file handling workflows.',
    tech: ['JavaScript', 'UI/UX', 'HUD Design', 'Vercel'],
    liveUrl: 'https://filecore.vercel.app',
    repoUrl: 'https://github.com/Niknicolas226/filecore',
    image: '',
    thumbnailVariant: 'grid',
    role: 'Designer & Frontend Developer',
    challenge:
      'Most file utilities look generic and uninspired while cluttering simple file actions.',
    solution:
      'Crafted a custom mechanical HUD aesthetic in JavaScript with crisp visual hierarchy and responsive controls.',
    outcome:
      'Deployed live on Vercel (filecore.vercel.app) as an interactive showcase of custom UI craft.',
  },
  {
    id: 'feelfreeresume-lucy-ai',
    title: 'FeelfreeResume + Lucy AI',
    category: 'Web',
    shortDescription:
      'Zero-subscription, local-first AI resume builder with ATS scoring, job matching, keyword analysis, and multi-format export.',
    fullDescription:
      'FeelfreeResume + Lucy AI is a zero-subscription resume builder created to fix overpriced, generic resume tools. It offers ATS scoring, AI-powered content enhancement, job matching, keyword analysis, portfolio generation, and multi-format export using pure Python logic, local-first architecture, and optional Gemini AI.',
    tech: ['Python', 'Local-First', 'Gemini AI', 'ATS Scoring'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/FeelfreeResume-Lucy-AI',
    image: '',
    thumbnailVariant: 'editorial',
    role: 'Creator & Architect',
    challenge:
      'Job seekers are often locked behind expensive subscriptions for basic ATS checks and resume formatting.',
    solution:
      'Built a local-first Python architecture with deterministic ATS scoring, keyword analysis, and optional Gemini AI enhancement.',
    outcome:
      'Provides enterprise-grade resume and portfolio tooling with zero recurring subscription cost.',
  },
  {
    id: 'ecobuddy',
    title: 'EcoBuddy',
    category: 'Mobile',
    shortDescription:
      'AI-powered Smart Waste Management System making recycling accessible, rewarding, and engaging for communities.',
    fullDescription:
      'EcoBuddy is an AI-powered smart waste management system designed to transform how individuals and communities handle waste disposal and recycling by making sustainable habits accessible and rewarding.',
    tech: ['AI', 'Smart Systems', 'Sustainability'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/Ecobuddy',
    image: '',
    thumbnailVariant: 'waves',
    role: 'Developer & Product Builder',
    challenge:
      'Confusing recycling rules and lack of feedback discourage consistent community participation in waste sorting.',
    solution:
      'Designed an AI-guided waste sorting and engagement experience that rewards proper recycling habits.',
    outcome:
      'Demonstrated an end-to-end smart sustainability workflow built for everyday community use.',
  },
  {
    id: 'finance-tracker',
    title: 'Finance Tracker',
    category: 'Web',
    shortDescription:
      'AI-powered financial intelligence platform with real-time analytics, ML predictions, and wealth management tools.',
    fullDescription:
      'An AI-powered financial intelligence platform built with Python and Pandas, offering real-time spending analytics, machine learning predictions, and personal wealth management tools in a modern UI.',
    tech: ['Python', 'Pandas', 'Machine Learning', 'Analytics'],
    liveUrl: '',
    repoUrl: 'https://github.com/Niknicolas226/finance_tracker',
    image: '',
    thumbnailVariant: 'cards',
    role: 'Full-Stack & Data Developer',
    challenge:
      'Manual expense spreadsheets rarely give forward-looking visibility into cash flow and spending trends.',
    solution:
      'Combined Pandas data pipelines with ML forecasting and clean visual analytics for personal finance tracking.',
    outcome:
      'Turned raw transaction history into clear real-time insights and predictive budgeting.',
  },
];

// EDIT: Work experience, internships, degrees, and certifications
export const experiences = [
  {
    id: 'edu-mca',
    type: 'Education',
    role: 'Master of Computer Applications (AI & Data Science)',
    organization: 'Graphic Era Hill University',
    location: 'Dehradun',
    dates: '2025 – 2027',
    bullets: [
      'Pursuing postgraduate specialization in Artificial Intelligence and Data Science.',
      'Building applied projects in Python, FastAPI, NLP, and financial anomaly detection.',
    ],
  },
  {
    id: 'cert-gfg',
    type: 'Certification',
    certLogo: 'gfg',
    role: 'DSA to Development: A Complete Guide Program',
    organization: 'GeeksforGeeks',
    location: 'Online',
    dates: 'May – Aug 2025',
    bullets: [
      'Completed a 3-month training program (03 May 2025 – 02 August 2025) covering Data Structures, Algorithms, and applied development practices.',
      'Certificate signed by Sandeep Jain, Founder & CEO, GeeksforGeeks.',
      // EDIT: Replace with your GeeksforGeeks verification URL when ready
      'Certificate verification available upon request.',
    ],
  },
  {
    id: 'cert-microsoft-saas',
    type: 'Certification',
    certLogo: 'microsoft',
    role: 'Foundations of SaaS',
    organization: 'Microsoft',
    location: 'Online',
    dates: 'Certified',
    bullets: [
      'Covered core Software-as-a-Service architecture, multi-tenancy concepts, cloud delivery models, and scalability fundamentals.',
      // EDIT: Add your Microsoft Learn credential link or completion date if available
      'Certificate verification available upon request.',
    ],
  },
  {
    id: 'cert-google-analytics',
    type: 'Certification',
    certLogo: 'google',
    role: 'Google Analytics Certification',
    organization: 'Google',
    location: 'Online',
    dates: 'Certified',
    bullets: [
      'Gained practical skills in web traffic analysis, event tracking, user acquisition reporting, and conversion measurement.',
      // EDIT: Add your Google Skillshop credential link or completion date if available
      'Certificate verification available upon request.',
    ],
  },
  {
    id: 'cert-hf-agents',
    type: 'Certification',
    certLogo: 'huggingface',
    role: 'AI Agents Course',
    organization: 'Hugging Face',
    location: 'Online',
    dates: 'Certified',
    bullets: [
      'Hands-on foundations in building autonomous AI agents, tool calling, reasoning loops, and multi-step workflows.',
      // EDIT: Add your Hugging Face certificate link or completion date if available
      'Certificate verification available upon request.',
    ],
  },
  {
    id: 'edu-bca',
    type: 'Education',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'Maharaja Surajmal Institute (GGSIPU)',
    location: 'New Delhi',
    dates: '2021 – 2024',
    bullets: [
      'Graduated with CGPA: 8.0 / 10.',
      'Built core foundations in Data Structures, OOP, databases, and web application development.',
    ],
  },
  {
    id: 'edu-12',
    type: 'Education',
    role: 'Class XII (Computer Science)',
    organization: 'Sharada Public School',
    location: 'Almora',
    dates: 'Completed',
    bullets: [
      'Scored 96% | First Division with Computer Science.',
    ],
  },
];

// EDIT: Testimonials from clients, managers, or teammates.
// Add items like { id: 't-1', quote: '...', name: '...', role: '...' } to show the section.
export const testimonials = [];

// EDIT: Freelance / consulting services shown on the /services page
export const services = [
  {
    id: 'backend-apis',
    title: 'Backend Systems & RESTful APIs',
    tag: 'Python · FastAPI · Flask',
    summary:
      'Clean, well-documented APIs, database schemas, and authentication flows designed for reliability and easy handoff.',
    deliverables: [
      'FastAPI or Flask service architecture with OpenAPI docs',
      'PostgreSQL / SQLite schema design and query optimization',
      'Dockerized deployment setup ready for cloud or VPS',
    ],
  },
  {
    id: 'ai-ml-apps',
    title: 'AI / ML & NLP Integrations',
    tag: 'Python · NLP · Anomaly Detection',
    summary:
      'Practical machine learning and LLM workflows—from document/resume parsing to risk scoring and anomaly detection.',
    deliverables: [
      'NLP pipelines for text extraction, matching, and scoring',
      'ML inference endpoints with Pandas / Scikit-learn / Gemini',
      'Local-first or privacy-conscious data processing flows',
    ],
  },
  {
    id: 'fullstack-mvp',
    title: 'Full-Stack Web Apps & MVPs',
    tag: 'React · Tailwind · Docker',
    summary:
      'End-to-end product builds turning rough specs into responsive, accessible web applications.',
    deliverables: [
      'Responsive React + Tailwind CSS frontend with dark mode',
      'Connected backend APIs and clean state management',
      'Performance, accessibility, and deployment checklist',
    ],
  },
];

// EDIT: Blog / technical articles shown on the /blog page
export const blogPosts = [
  {
    slug: 'autonomous-appsec-pipeline-nikspider',
    title: 'Designing an 8-Stage Autonomous AppSec Pipeline',
    date: '2026-11-12',
    readTime: '5 min read',
    category: 'Security & AI',
    excerpt:
      'Lessons from building NikSpider: why single-pass scanners drown teams in false positives, and how two-agent debate triage improves signal.',
    content: [
      'Traditional automated security scanners are great at breadth, but they often leave engineers with hundreds of noisy alerts that still require manual verification.',
      'While building NikSpider, I structured the workflow into an 8-stage pipeline where discovery, hypothesis generation, and validation are separated into distinct steps. Instead of trusting a single model pass, a two-agent debate stage challenges each finding before surfacing it.',
      'Pairing that with a 1-click live retest engine shortens the loop between patching a vulnerability and confirming the fix actually holds.',
    ],
  },
  {
    slug: 'local-first-ai-tools-python',
    title: 'Why Local-First Architecture Still Matters for AI Career Tools',
    date: '2026-09-24',
    readTime: '4 min read',
    category: 'Python & Architecture',
    excerpt:
      'How FeelfreeResume + Lucy AI handles ATS scoring and keyword matching locally in Python before ever calling an external LLM.',
    content: [
      'Most modern resume tools lock basic formatting and keyword checks behind recurring subscriptions and send every draft to third-party servers by default.',
      'In FeelfreeResume + Lucy AI, deterministic Python logic handles ATS parsing, keyword gap analysis, and multi-format export right on the user’s machine. Optional Gemini AI enhancement is layered on top only when the user wants rewriting suggestions.',
      'Keeping the core pipeline local-first makes the tool faster, predictable, and respectful of personal data.',
    ],
  },
  {
    slug: 'fastapi-ml-inference-patterns',
    title: 'Structuring FastAPI Backends for ML & Risk-Scoring Apps',
    date: '2026-07-18',
    readTime: '6 min read',
    category: 'Backend & ML',
    excerpt:
      'Practical patterns for separating request validation, feature preparation, and model inference in Python services.',
    content: [
      'When prototyping ML applications like clinical risk stratification or financial anomaly detection, it is tempting to mix Pandas transformations directly inside route handlers.',
      'Separating Pydantic request/response schemas, pure preprocessing functions, and model loading lifespans in FastAPI makes testing straightforward and prevents cold-start surprises inside Docker containers.',
      'Clear boundaries early on let you swap models or add caching later without rewriting your API contract.',
    ],
  },
];

