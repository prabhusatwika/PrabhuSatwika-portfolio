export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  isFlagship?: boolean;
  description: string;
  challenges: string;
  techStack: string[];
  features: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: "git-analyzer" | "stock-ai" | "agent-maker" | "quickgig";
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  project: string;
  role: string;
  location: string;
  period: string;
  metrics: { label: string; value: string }[];
  responsibilities: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  period?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
}

export const PROFILE = {
  fullName: "Machavarapu Prabhu Satwika",
  displayName: "Machavarapu Prabhu Satwika",
  introLabel: "SOFTWARE ENGINEER · AI ENGINEER",
  headline: "Building intelligent software for real-world problems.",
  heroDescription:
    "I'm a Computer Science Engineering student interested in AI systems, full-stack development and building useful products.",
  availabilityLine:
    "Hyderabad, India · B.Tech CSE '27 · Available for Internships & Full-Time Opportunities",
  email: "prabhusatwika25@gmail.com",
  phone: "+91 8639499596",
  phoneDigits: "918639499596",
  location: "Hyderabad, India",
  githubUrl: "https://github.com/prabhusatwika/",
  githubUsername: "prabhusatwika",
  linkedinUrl:
    "https://www.linkedin.com/in/prabhu-satwika-machavarapu25",
  resumePath: "/resume.pdf",
  education: {
    degree: "B.Tech Computer Science Engineering",
    institution: "Malla Reddy College of Engineering and Technology",
    affiliation: "JNTU Hyderabad",
    graduation: "Expected Graduation: 2027",
    cgpa: "9.10",
  },
  aboutParagraphs: [
    "I'm a Computer Science Engineering student passionate about building intelligent software products and exploring the intersection of artificial intelligence and full-stack engineering.",
    "My experience spans production frontend engineering during my internship at Advertyzement, retrieval-augmented generation systems, LLM integrations, backend APIs, and modern web development.",
    "I enjoy taking complex engineering problems, breaking them into manageable components and transforming ideas into functional products.",
    "I believe in learning by building, experimenting with emerging technologies and creating software that delivers real value.",
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "advertyzement",
    company: "Advertyzement",
    project: "Truflect Project",
    role: "Frontend Developer Intern",
    location: "Bangalore, India",
    period: "May 2025 – August 2025",
    metrics: [
      { label: "Frontend Defects Reduced", value: "~30%" },
      { label: "Performance Improvement", value: "~20%" },
    ],
    responsibilities: [
      "Developed and maintained production-ready React.js features for a live SaaS application using reusable component-based architecture.",
      "Integrated frontend modules with RESTful APIs to retrieve, display and manage application data.",
      "Collaborated with backend engineers, UI/UX designers and product managers in an Agile environment.",
      "Debugged production issues and optimized React component rendering, reducing frontend defects by approximately 30% and improving application performance by approximately 20%.",
      "Participated in Git-based development workflows, peer code reviews and feature testing.",
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    skills: [
      "LLMs",
      "RAG",
      "Embeddings",
      "Sentence Transformers",
      "Vector Search",
      "Hybrid Search",
      "BM25",
      "Reciprocal Rank Fusion",
      "Cross-Encoder Reranking",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Ollama",
    ],
  },
  {
    id: "frontend",
    name: "Frontend",
    skills: [
      "JavaScript",
      "TypeScript",
      "React.js",
      "Next.js 15",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "Shadcn UI",
    ],
  },
  {
    id: "backend",
    name: "Backend",
    skills: ["Python", "FastAPI", "Node.js", "REST APIs"],
  },
  {
    id: "databases",
    name: "Databases",
    skills: ["PostgreSQL", "MongoDB", "ChromaDB", "Convex", "Firebase"],
  },
  {
    id: "tools",
    name: "Tools",
    skills: ["Git", "GitHub", "Linux", "VS Code", "Docker"],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "git-analyzer",
    number: "01",
    title: "Git-Analyzer — AI-Powered Repository Intelligence Platform",
    subtitle: "Featured Final-Year Project · AI Repository Intelligence",
    isFlagship: true,
    description:
      "An AI-powered platform that analyzes GitHub repositories and allows developers to understand, explore and query their codebases using natural language.",
    challenges:
      "Codebases combine conceptual semantics with exact symbol names and file paths. Combining dense vector search via ChromaDB and Sentence Transformers with BM25 lexical retrieval through Reciprocal Rank Fusion ensures grounded retrieval with source-file attribution before LLM synthesis.",
    techStack: [
      "Python",
      "FastAPI",
      "Next.js 15",
      "TypeScript",
      "ChromaDB",
      "Sentence Transformers",
      "PostgreSQL",
      "Ollama",
    ],
    features: [
      "Automatically clones, parses, chunks and indexes GitHub repositories",
      "Generates embeddings and stores them for semantic retrieval",
      "Uses ChromaDB for vector-based code search",
      "Implements hybrid retrieval using dense vector search and BM25",
      "Uses Reciprocal Rank Fusion to combine search results",
      "Includes a retrieval-augmented generation (RAG) pipeline for repository-grounded answers",
      "Provides source-file attribution for generated answers",
      "Uses FastAPI for backend processing and Next.js for the frontend",
    ],
    githubUrl: "https://github.com/prabhusatwika/Git-Analyzer",
    visualType: "git-analyzer",
  },
  {
    id: "stock-intelligence",
    number: "02",
    title: "AI-Powered Stock Intelligence Platform",
    subtitle: "Financial Analytics & Predictive Modeling",
    description:
      "An AI-powered financial intelligence application built to analyze stock market trends, evaluate news sentiment, detect market regimes, and generate next-day price predictions.",
    challenges:
      "Synchronizing historical market time-series data from yFinance with asynchronous news sentiment scoring and regime classification inside a responsive Next.js analytics interface.",
    techStack: [
      "Python",
      "FastAPI",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "yFinance",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
    features: [
      "Stock trend analysis",
      "News sentiment analysis",
      "Market regime detection",
      "Next-day price prediction",
      "Interactive analytics dashboard",
    ],
    visualType: "stock-ai",
  },
  {
    id: "agent-maker",
    number: "03",
    title: "Agent Maker",
    subtitle: "Visual AI Workflow & Node Architecture",
    description:
      "A visual AI agent builder platform enabling users to compose, connect, and persist AI workflows through a drag-and-drop node-based interface.",
    challenges:
      "Designing a deterministic node-graph execution model with React Flow while persisting graph state and authenticated user workspaces in real time via Convex and Clerk.",
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "React Flow",
      "Convex",
      "Clerk",
      "Tailwind CSS",
    ],
    features: [
      "Drag-and-drop visual workflow builder",
      "Node-based architecture powered by React Flow",
      "AI integration & prompt orchestration",
      "Authentication with Clerk",
      "Persistent workflow data in Convex",
    ],
    visualType: "agent-maker",
  },
  {
    id: "quickgig",
    number: "04",
    title: "QuickGig",
    subtitle: "Cross-Platform Mobile Application",
    description:
      "A cross-platform mobile application built with React Native, Expo, and Firebase, exploring responsive native interfaces and real-time cloud backend synchronization.",
    challenges:
      "Structuring smooth cross-platform navigation and real-time Firestore data listeners across iOS and Android within an Expo workflow.",
    techStack: ["React Native", "Expo", "Firebase"],
    features: [
      "Cross-platform iOS & Android support via Expo",
      "Firebase authentication & real-time backend integration",
      "Clean, responsive mobile UI components",
    ],
    visualType: "quickgig",
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "sih-2025",
    title: "Smart India Hackathon (SIH) 2025",
    subtitle: "Team Participant",
    period: "2025",
    description:
      "Participated in a team to develop an innovative solution for a real-world problem.",
  },
  {
    id: "advertyzement-delivery",
    title: "Advertyzement Internship",
    subtitle: "Truflect Project · Production SaaS Delivery",
    period: "May 2025 – Aug 2025",
    description:
      "Successfully delivered production-ready React.js features, REST API integrations, and rendering optimizations during the internship.",
  },
  {
    id: "codeui-coordinator",
    title: "CodeUI Event Coordinator",
    subtitle: "Malla Reddy College of Engineering and Technology",
    period: "Campus Leadership",
    description:
      "Coordinated the CodeUI technical event, organizing student participation and UI/engineering activities.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "azure-dp900",
    title: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    issuer: "Infosys Springboard",
  },
  {
    id: "dbms",
    title: "Database Management Systems",
    issuer: "Infosys Springboard",
  },
  {
    id: "sql",
    title: "SQL Developer",
    issuer: "Infosys Springboard",
  },
  {
    id: "java",
    title: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
  },
];

export interface GitHubRepoItem {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

export const FALLBACK_GITHUB_REPOS: GitHubRepoItem[] = [
  {
    id: 1,
    name: "Git-Analyzer",
    description:
      "An AI-powered GitHub repository intelligence platform that understands codebases and answers natural-language questions about software repositories.",
    html_url: "https://github.com/prabhusatwika/Git-Analyzer",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    updated_at: "",
    topics: ["nextjs", "fastapi", "rag", "chromadb", "ollama"],
  },
];
