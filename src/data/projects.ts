import type { Project } from "./types";

/* ==========================================================================
   STUDENT PROJECT SHOWCASE.
   ALL projects below are ILLUSTRATIVE EXAMPLES that demonstrate the KIND of
   work students build at E-School. They are clearly labelled as examples
   across the site. Real project submissions replace them as media and
   permissions become available.
   ========================================================================== */

export const projects: Project[] = [
  {
    slug: "campus-connect-web-app",
    title: "Campus Connect — Web Application",
    category: "Web Application",
    isExample: true,
    division: "Technical Academics",
    summary:
      "A notice board and resource-sharing web application for a small campus — the kind of full-stack project MERN-track students build.",
    description: [
      "Campus Connect is an illustrative student project structure: authenticated users, role-based access, a notice feed, resource uploads and an admin panel. It demonstrates the standard arc of E-School project work — data model first, then API, then front-end, then review.",
      "In the real project this template refers to, students would practise REST design, session handling, file validation and a deployment pass — finishing with a presentation and code review, as every E-School capstone does.",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "JWT"],
    features: [
      "Role-based authentication flow",
      "Notice feed with categories and search",
      "Resource upload with validation",
      "Admin moderation panel",
      "Deployment with environment configuration",
    ],
  },
  {
    slug: "attendance-mobile-app",
    title: "Class Attendance — Mobile Application",
    category: "Mobile Application",
    isExample: true,
    division: "Technical Academics",
    summary:
      "An offline-first attendance tracking app — representative of the Android and Flutter track capstones.",
    description: [
      "This illustrative project shows the shape of a mobile capstone: local persistence, multi-screen navigation, exportable reports and a polished, tested UI built from a design reference.",
      "Students completing mobile tracks typically ship an installable build, present it on a real device, and defend their state management and storage decisions in a short viva — this example follows that same structure.",
    ],
    stack: ["Flutter", "SQLite", "REST API", "Charts"],
    features: [
      "Offline-first local storage",
      "Class and student management screens",
      "Attendance statistics and export",
      "Cross-platform build from one codebase",
      "Device-tested release build",
    ],
  },
  {
    slug: "inventory-management-system",
    title: "Inventory Management — Software Project",
    category: "Software Project",
    isExample: true,
    division: "Software Development",
    summary:
      "A desktop-style inventory system for small retailers — an example of the custom software E-School's development side builds and students assist with.",
    description: [
      "This illustrative project mirrors real work from E-School's software development practice: a structured inventory module with master data, transaction logs, low-stock alerts and period reporting.",
      "Where such a system is built for a real client, selected interns assist under supervision — a path students can experience through the internship programme.",
    ],
    stack: ["C# / ASP.NET", "SQL Server", "Reporting"],
    features: [
      "Item and category master data",
      "Stock in/out transaction ledger",
      "Low-stock threshold alerts",
      "Period-wise reports",
      "Role-based access for staff",
    ],
  },
  {
    slug: "local-business-website",
    title: "Local Business Website",
    category: "Web Application",
    isExample: true,
    division: "Software Development",
    summary:
      "A fast, SEO-aware website for a Bareilly service business — the standard first commercial project students deliver.",
    description: [
      "This illustrative project represents the most common commercial brief E-School students encounter: a modern, responsive business website with clear information architecture, fast loading, enquiry capture and simple content management.",
      "The project emphasises professional practice over decoration: performance, accessibility, structured data and a maintenance handover the business owner can actually use.",
    ],
    stack: ["HTML/CSS", "JavaScript", "Responsive design", "SEO structure"],
    features: [
      "Responsive layout across devices",
      "Enquiry form with validation",
      "Performance-first asset handling",
      "Search-engine-friendly structure",
      "Handover documentation",
    ],
  },
  {
    slug: "document-chatbot",
    title: "Document Chatbot — AI Experiment",
    category: "AI Experiment",
    isExample: true,
    division: "AI Academy",
    summary:
      "A chatbot grounded in a small knowledge base that answers only from provided documents — an AI Academy-style experiment in retrieval.",
    description: [
      "This illustrative AI Academy experiment shows the pattern students practise in the AI Automation & Agents programme: an assistant restricted to a document set, with answers traceable to their sources and honest behaviour when an answer is not present.",
      "The learning goals are retrieval grounding, verification and safe failure — the habits that separate serious AI work from demo-ware.",
    ],
    stack: ["Document embedding", "Retrieval pipeline", "Chat interface", "Evaluation set"],
    features: [
      "Answers grounded in provided documents only",
      "Source citation for every response",
      "Graceful refusal outside the knowledge base",
      "Evaluation of accuracy before release",
    ],
  },
  {
    slug: "study-workflow-automation",
    title: "Study Notes Workflow — AI Automation",
    category: "AI Experiment",
    isExample: true,
    division: "AI Academy",
    summary:
      "An automation that turns lecture material into structured notes and flashcards — a personal-productivity AI build.",
    description: [
      "An illustrative AI Academy build: recorded lecture input becomes a pipeline of transcription, summarisation, question generation and formatting — ending in a clean revision document.",
      "Students build this in stages, testing each transformation with real material and learning where AI needs human checkpoints in the loop.",
    ],
    stack: ["Speech-to-text", "LLM prompts", "Automation platform", "Document formatting"],
    features: [
      "Audio-to-text transcription stage",
      "Structured summarisation pass",
      "Flashcard generation with review",
      "Human checkpoint before final output",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectCategories = [
  "Web Application",
  "Mobile Application",
  "Software Project",
  "AI Experiment",
] as const;
