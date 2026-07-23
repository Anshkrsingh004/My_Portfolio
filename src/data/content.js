// ============================================================================
//  PORTFOLIO CONTENT — single source of truth.
//  Edit anything here and the whole site updates. No design code to touch.
// ============================================================================

export const profile = {
  name: "Ansh Kumar",
  // Short first name used in a few playful spots
  firstName: "Ansh",
  role: "Full-Stack Developer & AI/ML Engineer",
  // Rotating words for the animated hero headline
  rotatingWords: ["Full-Stack Apps", "AI Systems", "RAG Pipelines", "Vision Models"],
  tagline:
    "I build full-stack web apps and AI systems — from RAG frameworks that keep LLMs honest to AI-powered developer tools.",
  status: "Open to work · Available Pan-India",
  location: "New Delhi, India",
  availability: "Available Pan-India",
  email: "anshkrsingh004@gmail.com",
  phone: "+91 8651898383",
  phoneRaw: "+918651898383",
  resumeUrl: "/resume.pdf",
};

// Brand / logo wordmark (shown in navbar & footer).
// `primary` renders white, `accent` renders in the neon gradient.
export const brand = {
  name: "AnshLabs",
  primary: "Ansh",
  accent: "Labs",
};

export const about = {
  heading: "About",
  // Kept as an array of paragraphs.
  paragraphs: [
    "I'm Ansh Kumar, a Computer Science undergrad at Netaji Subhas University of Technology (NSUT) who loves turning ideas into shipped products.",
    "My work spans full-stack web development and applied AI/ML — I've built a RAG anti-hallucination framework, an AI-powered code-review platform, and computer-vision models that run on real-world drone imagery during my internship at DronaMaps.",
    "I've solved 300+ DSA / competitive-programming problems across LeetCode and Codeforces, and I care deeply about clean, well-tested, production-ready code.",
  ],
  // Quick facts shown as little cards
  facts: [
    { label: "Based in", value: "New Delhi, India" },
    { label: "Focus", value: "Full-Stack · AI/ML" },
    { label: "DSA solved", value: "300+" },
    { label: "Currently", value: "AI Intern @ DronaMaps" },
  ],
  interests: ["Competitive Programming", "Applied AI / LLMs", "Computer Vision", "Open Source", "Bhagavad Gita & Philosophy"],
};

// Headline stats shown as animated counters
export const stats = [
  { value: 9, suffix: "+", label: "Projects Built" },
  { value: 300, suffix: "+", label: "DSA Problems Solved" },
  { value: 4, suffix: "", label: "Certifications" },
  { value: 8.22, suffix: "", label: "CGPA", decimals: 2 },
];

export const skills = [
  {
    category: "Languages",
    items: ["C++", "Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"],
  },
  {
    category: "AI / ML",
    items: ["RAG", "LLMs", "Scikit-learn", "Pandas", "NumPy", "YOLO", "OpenCV", "Groq"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "MongoDB", "Prisma"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "Docker", "CI/CD", "Jest", "Linux/Unix", "CVAT", "QGIS", "Vercel"],
  },
];

// Filter categories for the project grid (order matters; "All" is added automatically)
export const projectCategories = ["AI/ML", "Full-Stack", "Computer Vision"];

export const projects = [
  {
    slug: "rag-intelligence",
    title: "RAG Intelligence",
    subtitle: "AI Anti-Hallucination Framework",
    category: "AI/ML",
    year: "2025",
    featured: true,
    description:
      "A Retrieval-Augmented Generation framework that reduces LLM hallucinations through parallel retrieval, entity-aware grounding, and concurrent execution — cutting response latency from 25–40s down to 8–14s.",
    highlights: [
      "Parallel retrieval + entity-aware grounding pipeline",
      "3× faster responses via Python ThreadPoolExecutor",
      "Confidence analysis & evidence retrieval for reliability",
    ],
    tech: ["FastAPI", "Python", "RAG", "LLMs", "ThreadPoolExecutor"],
    live: "https://reduction-in-hallucinationof-llm.vercel.app/",
    github: "", // add repo URL if public
  },
  {
    slug: "talentmatch",
    title: "TalentMatch",
    subtitle: "RAG Résumé ↔ Job-Description Matcher",
    category: "AI/ML",
    year: "2025",
    featured: true,
    description:
      "A Retrieval-Augmented Generation system that matches a résumé against a job description — retrieving the most relevant experience, scoring the fit, and explaining skill gaps with citation-backed output. Built on a 100% free stack.",
    highlights: [
      "Hybrid retrieval (BM25 + vector, RRF) + cross-encoder reranking",
      "Boosted retrieval Hit@1 from 62.5% → 81.2% and MRR 0.78 → 0.90",
      "Local embeddings + ChromaDB + Groq/Llama 3.3 — fully free stack",
    ],
    tech: ["Python", "RAG", "ChromaDB", "sentence-transformers", "BM25", "Groq", "Streamlit"],
    live: "https://talentmatch-agrtolrtbdr9d7dpjctshs.streamlit.app/",
    github: "https://github.com/Anshkrsingh004/talentmatch",
  },
  {
    slug: "devlens-ai",
    title: "DevLens AI",
    subtitle: "AI-Powered Code Review Platform",
    category: "Full-Stack",
    year: "2025",
    featured: true,
    description:
      "A full-stack AI code-review platform that generates structured reports for bugs, security, complexity, and refactoring — with Zod validation, token budgeting, CI/CD, and 60 automated tests across C++, Python, and JavaScript.",
    highlights: [
      "Structured reports: bugs, security, complexity, refactoring",
      "Robust AI pipeline with Zod schema validation & token budgeting",
      "CI/CD + 60 automated tests across 3 languages",
    ],
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Better Auth", "Groq"],
    live: "https://devlens-ai-tau.vercel.app",
    github: "",
  },
  {
    slug: "fundforge",
    title: "FundForge",
    subtitle: "AI Startup & Investor CRM",
    category: "Full-Stack",
    year: "2025",
    featured: true,
    description:
      "An AI-powered platform that helps startups manage fundraising — organizing investors, pitch decks, meetings, and funding progress, with AI-generated email drafts, pitch-deck summaries, and CRM analytics.",
    highlights: [
      "Investor, pitch-deck, meeting & document management",
      "AI-generated email drafts & pitch-deck summaries",
      "CRM analytics & investor relationship tracking",
    ],
    tech: ["Next.js", "TypeScript", "LLMs", "PostgreSQL", "Analytics"],
    live: "https://fundforge-one.vercel.app/",
    github: "",
  },
  {
    slug: "ai-browser-agent",
    title: "AI Browser Agent",
    subtitle: "Autonomous Web Automation",
    category: "AI/ML",
    year: "2025",
    featured: false,
    description:
      "An intelligent browser-automation agent that understands natural-language instructions and autonomously performs web tasks — navigation, form filling, data extraction, and multi-step workflows — powered by LLMs with Groq for fast inference.",
    highlights: [
      "Natural-language → autonomous browser actions",
      "Form filling, data extraction & multi-step workflows",
      "Groq API integration for low-latency inference",
    ],
    tech: ["Python", "LLMs", "Groq", "Automation"],
    live: "",
    github: "",
  },
  {
    slug: "realtime-sync-engine",
    title: "Collaborative Real-Time Sync Engine",
    subtitle: "Multiplayer Coding Backend",
    category: "Full-Stack",
    year: "2025",
    featured: false,
    description:
      "A real-time collaborative coding backend that synchronizes edits from multiple developers with minimal conflicts, using Operational-Transformation / CRDT-inspired concepts over WebSockets for instant, scalable collaboration.",
    highlights: [
      "OT / CRDT-inspired conflict resolution",
      "WebSocket-based instant synchronization",
      "Designed for scalable multi-user collaboration",
    ],
    tech: ["Node.js", "WebSockets", "CRDT", "OT"],
    live: "",
    github: "",
  },
  {
    slug: "visionscan",
    title: "VisionScan",
    subtitle: "AI Object Detection System",
    category: "Computer Vision",
    year: "2025",
    featured: false,
    description:
      "A real-time object-detection app supporting image, video, and webcam inference using modern computer-vision models, with a FastAPI backend and an interactive frontend for seamless AI-powered detection.",
    highlights: [
      "Image, video & live webcam inference",
      "FastAPI backend + interactive frontend",
      "Modern CV detection models",
    ],
    tech: ["FastAPI", "OpenCV", "YOLO", "Python"],
    live: "",
    github: "",
  },
  {
    slug: "helmet-detection",
    title: "Helmet Detection System",
    subtitle: "Road-Safety CV Model",
    category: "Computer Vision",
    year: "2024",
    featured: false,
    description:
      "A computer-vision system that detects helmet usage using YOLO and Roboflow — annotated, augmented, and trained to accurately identify helmet compliance for road-safety monitoring applications.",
    highlights: [
      "Custom-annotated & augmented dataset",
      "YOLO + Roboflow training pipeline",
      "Helmet-compliance monitoring for road safety",
    ],
    tech: ["YOLO", "Roboflow", "OpenCV", "Python"],
    live: "",
    github: "",
  },
  {
    slug: "median-opening-detection",
    title: "Authorized Median Opening Detection",
    subtitle: "Aerial Infrastructure Analysis · DronaMaps",
    category: "Computer Vision",
    year: "2026",
    featured: false,
    description:
      "A deep-learning model built during my DronaMaps internship that detects authorized highway median openings from aerial imagery using YOLO — covering dataset annotation, preprocessing, training, and inference for transportation-infrastructure analysis.",
    highlights: [
      "YOLO detection on aerial / drone imagery",
      "Full pipeline: annotation → preprocessing → training → inference",
      "Applied to real transportation-infrastructure analysis",
    ],
    tech: ["YOLO", "Deep Learning", "CVAT", "QGIS", "Python"],
    live: "",
    github: "",
  },
];

export const experience = [
  {
    role: "AI Intern",
    company: "DronaMaps Pvt. Ltd.",
    period: "Jul 2026 – Present",
    current: true,
    points: [
      "Developed YOLO-based computer-vision models for automated highway-infrastructure detection using drone imagery.",
      "Annotated datasets using CVAT and validated geospatial predictions with QGIS.",
      "Assisted in dataset preparation, model training, and evaluation to improve detection accuracy.",
    ],
  },
];

export const education = [
  {
    course: "B.Tech, Computer Science (Mathematics & Computing)",
    institution: "Netaji Subhas University of Technology (NSUT)",
    period: "2023 – 2027",
    score: "CGPA 8.22",
  },
  {
    course: "Class XII (CBSE)",
    institution: "Lyceum International School",
    period: "2022",
    score: "89%",
  },
  {
    course: "Class X (CBSE)",
    institution: "Lyceum International School",
    period: "2020",
    score: "84%",
  },
];

export const certificates = [
  {
    title: "AWS Certified Developer – Associate (DVA-C02) Cert Prep",
    issuer: "LinkedIn Learning",
    year: "2025",
    file: "/certificates/aws-developer-associate.pdf",
  },
  {
    title: "Docker Foundations Professional Certificate",
    issuer: "Docker · LinkedIn Learning",
    year: "2025",
    file: "/certificates/docker-foundations.pdf",
  },
  {
    title: "Microsoft Azure Essentials Professional Certificate",
    issuer: "Microsoft · LinkedIn Learning",
    year: "2025",
    file: "/certificates/azure-essentials.pdf",
  },
  {
    title: "Introduction to Career Skills in Software Development",
    issuer: "LinkedIn Learning",
    year: "2025",
    file: "/certificates/software-dev-career-skills.pdf",
  },
];

export const achievements = [
  "Solved 300+ DSA & competitive-programming problems across LeetCode and Codeforces.",
  "Built an AI-based anti-hallucination RAG framework using FastAPI, LLMs, and concurrent execution.",
  "Participated in web-development and competitive-programming hackathons focused on full-stack development and algorithms.",
];

export const involvement = [
  {
    role: "Discipline Committee Member",
    org: "Moksha Innovision 2025, NSUT",
    period: "March 2025",
  },
  {
    role: "Volunteer Coordinator",
    org: "Educational Outreach Program, Muzaffarpur",
    period: "May – Jul 2024",
  },
  {
    role: "Member",
    org: "Dheerah Society (Bhagavad Gita Society), NSUT",
    period: "2024 – Present",
  },
];

// Social links. `icon` maps to an inline SVG in components/ui/Icons.jsx
export const socials = [
  { name: "GitHub", icon: "github", url: "https://github.com/Anshkrsingh004" },
  { name: "LinkedIn", icon: "linkedin", url: "https://www.linkedin.com/in/ansh-kumar-b9446628b/" },
  { name: "LeetCode", icon: "leetcode", url: "https://leetcode.com/u/_anshkrsingh/" },
  { name: "Codeforces", icon: "codeforces", url: "https://codeforces.com/profile/anshkrsingh004" },
  { name: "Code360", icon: "code360", url: "https://www.naukri.com/code360/profile/anshkrsingh" },
];

// Nav links (in-page anchors)
export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];
