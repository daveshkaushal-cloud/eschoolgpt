/* ==========================================================================
   NAVIGATION — single source of truth for header, dropdowns, mobile menu
   and footer. Every route referenced here must exist in src/app.
   ========================================================================== */

export type NavChild = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavChild[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Academics",
    href: "/academics",
    children: [
      {
        label: "Academics Overview",
        href: "/academics",
        description: "The established technical education division",
      },
      {
        label: "Programming Languages",
        href: "/academics#programming-languages",
        description: "Java, Python, C/C++, PHP, C#",
      },
      {
        label: "Web Development",
        href: "/academics#web-development",
        description: "Django, MERN/MEAN, React",
      },
      {
        label: "Mobile Development",
        href: "/academics#mobile-development",
        description: "Android, Flutter, React Native",
      },
      {
        label: "Cloud & DevOps",
        href: "/academics#cloud-devops",
        description: "AWS and deployment workflows",
      },
      {
        label: "CS Core & Data",
        href: "/academics#computer-science-core",
        description: "Data structures, databases, machine learning",
      },
    ],
  },
  {
    label: "AI Academy",
    href: "/ai-academy",
    children: [
      {
        label: "AI Academy Overview",
        href: "/ai-academy",
        description: "The dedicated AI education division",
      },
      {
        label: "AI Fundamentals",
        href: "/ai-academy/ai-fundamentals",
        description: "How modern AI tools work — and how to use them well",
      },
      {
        label: "AI for Coding",
        href: "/ai-academy/ai-for-coding",
        description: "AI pair-programming and developer workflows",
      },
      {
        label: "AI for Research",
        href: "/ai-academy/ai-for-research",
        description: "AI-assisted study, analysis and writing",
      },
      {
        label: "AI for Design",
        href: "/ai-academy/ai-for-design",
        description: "Visual design with AI creative tools",
      },
      {
        label: "AI for Video & Content",
        href: "/ai-academy/ai-for-video-and-content-creation",
        description: "AI-assisted media production",
      },
      {
        label: "AI Automation & Agents",
        href: "/ai-academy/ai-automation-and-agents",
        description: "Automating work with AI workflows and agents",
      },
    ],
  },
  { label: "Software Development", href: "/software-development" },
  {
    label: "Career & Training",
    href: "/career-training",
    children: [
      {
        label: "Career & Training Overview",
        href: "/career-training",
        description: "Explore learning, experience and career pathways",
      },
      {
        label: "Summer Training",
        href: "/summer-training",
        description: "Focused practical training programmes",
      },
      {
        label: "Internships",
        href: "/internship",
        description: "Project-based industry exposure",
      },
      {
        label: "Placement Assistance",
        href: "/placement-assistance",
        description: "Career preparation and interview guidance",
      },
      {
        label: "Alumni",
        href: "/alumni",
        description: "Where our students go next",
      },
    ],
  },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];
