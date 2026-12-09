// ✏️ Shob content ekhane theke change korba. Notun project add korte `projects` array te ekta object add koro.

export const profile = {
  name: "Md Abir Hasan",
  firstName: "Abir",
  lastName: "Hasan.",
  role: "Full Stack Developer",
  location: "Cumilla, Bangladesh",
  email: "abirhasanjust123@gmail.com",
  phone: "+8801521746615",
  github: "https://github.com/just-abir/",
  linkedin: "https://www.linkedin.com/in/abir-hasan-24bb302a2/",
  tagline:
    "A CSE student and full-stack developer building modern web apps with React, Next.js and Node.js — and AI-powered products with LLMs and RAG.",
  about: [
    "I'm a motivated full-stack developer who enjoys building modern web applications, developing REST APIs, and managing databases. I have a strong foundation in C++ and Data Structures & Algorithms, with a real interest in problem-solving and competitive programming.",
    "I'm also experienced in AI integration, LLMs, and Retrieval-Augmented Generation (RAG), with a focus on building intelligent, AI-powered applications that are genuinely useful.",
  ],
  facts: [
    { label: "Education", value: "B.Sc. in CSE, JUST" },
    { label: "Current focus", value: "Full-stack & AI apps" },
    { label: "Based in", value: "Cumilla, Bangladesh" },
    { label: "Interests", value: "DSA, competitive programming" },
  ],
};

export type Skill = { name: string; icon?: string; color?: string }; // color = hex override for dark logos

export const skills: { title: string; items: Skill[] }[] = [
  {
    title: "Programming languages",
    items: [
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextdotjs", color: "ffffff" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "shadcn/ui", icon: "shadcnui", color: "ffffff" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "nodedotjs" },
      { name: "Express.js", icon: "express", color: "ffffff" },
      { name: "REST API", icon: "rest" },
      { name: "JWT Auth", icon: "jsonwebtokens", color: "ffffff" },
    ],
  },
  {
    title: "AI & LLM",
    items: [
      { name: "Gemini API", icon: "googlegemini" },
      { name: "RAG", icon: "rag" },
      { name: "LangChain", icon: "langchain", color: "ffffff" },
      { name: "Qdrant", icon: "qdrant" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
      { name: "Supabase", icon: "supabase" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "Vercel", icon: "vercel", color: "ffffff" },
      { name: "Netlify", icon: "netlify" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github", color: "ffffff" },
    ],
  },
];

export type Project = {
  title: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  gradient: string; // tailwind gradient classes for the card visual
  image?: string; // screenshot in /public/projects (png)
  live?: string;
  github?: string;
  status?: string;
};

export const projects: Project[] = [
  {
    title: "Talent Scanner",
    year: "2026",
    description:
      "AI-powered platform for CV analysis, interview preparation, candidate comparison, and ATS-optimized CV generation.",
    highlights: [
      "Gemini AI match scores, skill gaps & interview prep plans",
      "JWT auth, resume validation & PDF reports via Puppeteer",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Gemini API",
      "MongoDB",
      "Puppeteer",
      "Tailwind CSS",
    ],
    gradient: "from-[#243d39] to-[#111b22]",
    image: "/projects/talent-scanner.png",
    live: "https://talent-scanner0.vercel.app/",
    github: "https://github.com/just-abir/Talent_Scanner",
  },
  {
    title: "Medical Chatbot with RAG",
    year: "2026",
    description:
      "A medical information chatbot using hybrid RAG to answer health questions from internal documents and research sources like PubMed and ClinicalTrials.gov.",
    highlights: [
      "PDF ingestion, chunking, embeddings & Qdrant vector search",
      "Context-aware answers with Gemini AI and medical references",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "React",
      "MongoDB",
      "Qdrant",
      "LangChain",
      "Gemini AI",
    ],
    gradient: "from-[#342c4d] to-[#171622]",
    image: "/projects/medical-chatbot.png",
    github: "https://github.com/just-abir/Rag_Implemantation",
    status: "In progress",
  },
  {
    title: "IKSS Fajar Campaign",
    year: "2026",
    description:
      "A university club website for managing a Fajar campaign — participant activities, points, a leaderboard, and campaign progress.",
    highlights: [
      "Registration, profiles & daily activity checklists",
      "Points system, leaderboard & admin campaign controls",
    ],
    stack: ["Next.js", "Supabase", "Tailwind CSS"],
    gradient: "from-[#28435d] to-[#131b2b]",
    image: "/projects/ikss-fajar.png",
    live: "https://ikss-fajar-campaign.vercel.app/",
    github: "https://github.com/just-abir/IKSS_Fajar_Campaign",
  },
  {
    title: "URL Shortener & Analytics Platform",
    year: "2026",
    description:
      "A full-stack URL shortening platform with custom aliases, QR code generation, link expiration, and an interactive analytics dashboard for tracking link performance.",
    highlights: [
      "Custom short URLs, duplicate detection & automatic QR code generation",
      "Click tracking with browser, OS, device analytics & interactive charts",
      "URL validation, 20-day expiration & dark/light mode",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    gradient: "from-[#28435d] to-[#131b2b]",
    image: "/projects/url-shorter.png",
    live: "https://url-short-ms3y-taupe.vercel.app",
    github: "https://github.com/just-abir/URL_Short",
  },
  // ➕ Aro project add korte chaile ekhane ekta notun { ... } object paste koro.
];

export const journey = [
  {
    date: "Present",
    title: "Building AI-powered full-stack apps",
    text: "Working on RAG-based and LLM-powered products with Node.js, React, Qdrant and Gemini — from document ingestion to context-aware chat.",
  },
  {
    date: "May 2025",
    title: "Top 20 Team — Inter Department Programming Contest",
    text: "Participated with my team at the Department of CSE, Jashore University of Science and Technology and finished in the top 20.",
  },
  {
    date: "2023 — Present",
    title: "B.Sc. in Computer Science & Engineering",
    text: "Studying at Jashore University of Science and Technology, strengthening problem-solving, C++ and data structures & algorithms.",
  },
];
