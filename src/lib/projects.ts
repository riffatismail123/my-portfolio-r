export interface Project {
  title: string;
  description: string;
  image: string;
  tags?: string[];
  demo?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    title: "Animated Portfolio",
    description: "A modern animated portfolio built with Next.js, Tailwind CSS, and TypeScript.",
    image: "/project1.jpeg",
    tags: ["Next.js", "Tailwind", "TypeScript"],
    demo: "https://your-portfolio.vercel.app",
  },
  {
    title: "AI Automation Dashboard",
    description: "Automation dashboard integrating APIs, workflows, and real-time UI updates.",
    image: "/project2.jpeg",
    tags: ["AI", "Automation", "React"],
  },
  {
    title: "E-commerce Platform",
    description: "Full-featured e-commerce app with product management and smooth UI animations.",
    image: "/project3.jpeg",
    tags: ["Next.js", "Stripe", "Tailwind"],
  },
  {
    title: "Task Manager",
    description: "A productivity-focused task manager with clean UI and TypeScript logic.",
    image: "/project4.jpeg",
    tags: ["React", "TypeScript"],
  },
  {
    title: "Blog Platform",
    description: "Dynamic blog platform with markdown support and SEO optimization.",
    image: "/project5.jpeg",
    tags: ["Markdown", "Next.js"],
  },
  {
    title: "Admin Dashboard UI",
    description: "Analytics dashboard with charts, dark mode, and responsive layout.",
    image: "/project6.jpeg",
    tags: ["Dashboard", "UI"],
  },
];
