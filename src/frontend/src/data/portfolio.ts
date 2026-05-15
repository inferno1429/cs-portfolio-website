export const SKILLS_DATA = {
  languages: [
    { name: "JavaScript (learning)", level: 30, icon: "🌐" },
    { name: "Python (learning)", level: 25, icon: "🐍" },
    { name: "Java (basic)", level: 20, icon: "☕" },
  ],
  frontend: [
    { name: "HTML", level: 50, icon: "🧱" },
    { name: "CSS", level: 45, icon: "🎨" },
    { name: "React (learning)", level: 25, icon: "⚛️" },
  ],
  backend: [{ name: "Node.js (learning)", level: 20, icon: "🟢" }],
  tools: [{ name: "Git", level: 40, icon: "📂" }],
  coreFocus: [
    { name: "Data Structures & Algorithms", level: 35, icon: "🧠" },
    { name: "LLM Product Layer (beginner)", level: 20, icon: "🤖" },
    { name: "API Usage (learning)", level: 25, icon: "🔌" },
  ],
};

export const PROJECTS_DATA = [
  {
    id: 1,
    title: "AI Chat Application",
    description:
      "Planned: A chat app built with React + Node.js + OpenAI API. Will allow real-time conversation with an AI assistant.",
    image: "/assets/generated/project-chat.dim_600x340.jpg",
    tech: ["React", "Node.js", "OpenAI API"],
    github: "#",
    demo: "#",
    status: "planned",
  },
  {
    id: 2,
    title: "Resume Analyzer using AI",
    description:
      "Planned: Upload a resume and get AI-powered feedback on structure, keywords, and improvement areas.",
    image: "/assets/generated/project-ai-study.dim_600x340.jpg",
    tech: ["Python", "OpenAI API", "React"],
    github: "#",
    demo: "#",
    status: "planned",
  },
  {
    id: 3,
    title: "LeetCode AI Helper",
    description:
      "Planned: A tool that helps you understand LeetCode problems using AI explanations and hints without giving away the full solution.",
    image: "/assets/generated/project-devtrack.dim_600x340.jpg",
    tech: ["React", "Node.js", "OpenAI API"],
    github: "#",
    demo: "#",
    status: "planned",
  },
];

export const TIMELINE_DATA = [
  {
    year: "Now",
    type: "work",
    title: "Solving DSA Problems on LeetCode",
    org: "Self-learning",
    description:
      "Actively practicing data structures and algorithms daily. Focused on building strong fundamentals before moving to advanced system design.",
  },
  {
    year: "Now",
    type: "education",
    title: "Learning Full-Stack Development",
    org: "React + Node.js",
    description:
      "Working through React and Node.js tutorials and building small projects to apply what I learn. Building a foundation before tackling larger apps.",
  },
  {
    year: "Now",
    type: "open-source",
    title: "Exploring AI Product Development",
    org: "LLM Applications",
    description:
      "Learning how to use LLM APIs (OpenAI, etc.) to build real-world AI-powered features. Focused on the product layer — not model training.",
  },
  {
    year: "Now",
    type: "education",
    title: "Building Python & JavaScript Foundations",
    org: "Programming Fundamentals",
    description:
      "Consistently practicing Python and JavaScript through exercises, tutorials, and small coding challenges. Building the base layer for everything else.",
  },
];

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Learning Journey" },
  { id: "contact", label: "Contact" },
];
