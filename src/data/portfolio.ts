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

export interface Achievement {
  id: string;
  period: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export const PROFILE = {
  fullName: "Machavarapu Prabhu Satwika",
  displayName: "Machavarapu Prabhu Satwika",
  introLabel: "SOFTWARE ENGINEER · AI ENGINEER",
  headline: "Building intelligent software for real-world problems.",
  heroDescription:
    "I'm a Computer Science Engineering student interested in AI systems, full-stack development and building useful products.",
  availabilityLine:
    "Hyderabad, India · B.Tech CSE '27 · Open to opportunities & collaborations",
  email: "prabhusatwika25@gmail.com",
  phone: "+91 8639499596",
  phoneDigits: "918639499596",
  location: "Hyderabad, India",
  githubUrl: "https://github.com/prabhusatwika/",
  githubUsername: "prabhusatwika",
  linkedinUrl:
    "https://www.linkedin.com/in/prabhu-satwika-machavarapu25",
  education: {
    degree: "B.Tech Computer Science Engineering",
    institution: "Malla Reddy College of Engineering and Technology",
    affiliation: "JNTU Hyderabad",
    graduation: "Expected Graduation: 2027",
    cgpa: "9.10",
  },
  aboutParagraphs: [
    "I'm a Computer Science Engineering student passionate about building intelligent software products and exploring the intersection of artificial intelligence and full-stack engineering.",
    "My experience spans AI-powered applications, retrieval-augmented generation, LLM integrations, backend engineering and modern frontend development.",
    "I enjoy taking complex engineering problems, breaking them into manageable components and transforming ideas into functional products.",
    "I believe in learning by building, experimenting with emerging technologies and creating software that delivers real value.",
  ],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    name: "AI / Machine Learning",
    skills: [
      "LLMs",
      "RAG",
      "Embeddings",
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
      "React",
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
    title: "Git-Analyzer",
    subtitle: "Final-Year Project · AI Repository Intelligence",
    isFlagship: true,
    description:
      "An AI-powered GitHub repository intelligence platform that parses codebases, indexes semantic and lexical representations, and answers natural-language questions grounded in repository context.",
    challenges:
      "Standard dense-only retrieval often misses exact symbol names and file identifiers in source code. Combining BAAI/bge-small-en-v1.5 dense embeddings with BM25 lexical search via Reciprocal Rank Fusion and Cross-Encoder reranking ensures both conceptual and exact-match precision before synthesis with Llama 3.2.",
    techStack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "ChromaDB",
      "PostgreSQL",
      "BAAI/bge-small-en-v1.5",
      "Ollama",
      "Llama 3.2",
    ],
    features: [
      "Public GitHub repository parsing & intelligent code chunking",
      "Dense vector search (ChromaDB + BAAI/bge-small-en-v1.5 embeddings)",
      "BM25 keyword retrieval & Hybrid Search",
      "Reciprocal Rank Fusion (RRF) & Cross-Encoder reranking assessment",
      "Local LLM inference via Ollama and Llama 3.2",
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

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ai-engineering",
    period: "2024 — Present",
    category: "AI Engineering",
    title: "AI-Powered Systems & Hybrid RAG Architecture",
    subtitle: "Retrieval-Augmented Generation & Local LLM Tooling",
    description:
      "Designing and building end-to-end intelligent systems focused on codebase understanding, hybrid search (dense vector + BM25 + RRF + cross-encoder reranking), and predictive analytics.",
    highlights: [
      "BAAI/bge-small-en-v1.5 & ChromaDB",
      "Ollama & Llama 3.2 Inference",
      "FastAPI & Scikit-learn",
    ],
  },
  {
    id: "fullstack-development",
    period: "2024 — Present",
    category: "Full-Stack Engineering",
    title: "Modern Web & Cross-Platform Product Development",
    subtitle: "Next.js 15, TypeScript, Convex & React Native",
    description:
      "Building complete software products from system architecture to responsive interfaces—spanning visual node-based workflow builders, financial dashboards, and mobile apps.",
    highlights: [
      "Next.js 15 & TypeScript",
      "React Flow & Convex",
      "React Native & Firebase",
    ],
  },
  {
    id: "academic-foundation",
    period: "2023 — 2027",
    category: "Academic Foundation",
    title: "B.Tech in Computer Science and Engineering",
    subtitle: "Malla Reddy College of Engineering and Technology · JNTU Hyderabad",
    description:
      "Maintaining a 9.10 CGPA while applying core computer science fundamentals—data structures, algorithms, databases, and systems engineering—to real-world software builds.",
    highlights: ["CGPA 9.10", "Expected Graduation: 2027", "Hyderabad, India"],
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
