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
      { label: "AI Academy Overview", href: "/ai-academy", description: "Four Summer Internship tracks in practical AI" },
      { label: "AI for Everyone", href: "/ai-academy/ai-for-everyone", description: "Understand AI and explore the tools" },
      { label: "Smart Coding with AI", href: "/ai-academy/smart-coding-with-ai", description: "Use AI across coding and website development" },
      { label: "The Viral Lab: AI Creator Studio", href: "/ai-academy/viral-lab-ai-creator-studio", description: "Prompting, AI images, video and editing" },
      { label: "Smart Digital Marketing Internship", href: "/ai-academy/smart-digital-marketing-internship", description: "Google, Bing and Meta advertising with AI" },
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
