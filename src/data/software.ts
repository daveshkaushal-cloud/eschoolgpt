/* ==========================================================================
   SOFTWARE DEVELOPMENT SERVICES — offering data for /software-development.
   ========================================================================== */

export interface Service {
  id: string;
  title: string;
  description: string;
  points: string[];
}

export const services: Service[] = [
  {
    id: "web-applications",
    title: "Web Application Development",
    description:
      "Database-driven web applications — from business portals and dashboards to customer-facing platforms — designed, built and handed over with documentation.",
    points: [
      "Requirements analysis and solution design",
      "Front-end and back-end engineering",
      "Authentication, roles and data modelling",
      "Deployment with environment configuration",
    ],
  },
  {
    id: "mobile-applications",
    title: "Mobile Application Development",
    description:
      "Native and cross-platform mobile applications for Android and iOS, built with maintainable codebases and device-tested releases.",
    points: [
      "Android and iOS delivery",
      "Cross-platform builds from one codebase",
      "API integration and offline handling",
      "Store-ready packaging and handover",
    ],
  },
  {
    id: "custom-software",
    title: "Custom Software Solutions",
    description:
      "Purpose-built software for specific organisational needs — inventory, billing, records, reporting — where off-the-shelf tools don't fit.",
    points: [
      "Process study and requirement workshops",
      "Bespoke modules and integrations",
      "Data migration from existing systems",
      "Staff training as part of handover",
    ],
  },
  {
    id: "business-automation",
    title: "Business Automation",
    description:
      "Automating repetitive workflows — enquiries, records, notifications and reporting — so teams spend time on work that needs people.",
    points: [
      "Workflow mapping and automation design",
      "AI-assisted document and data processing",
      "Notifications, approvals and escalations",
      "Measurable time-savings reporting",
    ],
  },
];

export const techExpertise: { group: string; items: string[] }[] = [
  {
    group: "Languages & Frameworks",
    items: ["JavaScript / TypeScript", "Python", "Django", "Node.js", "React", "PHP", "C# / ASP.NET", "Flutter", "React Native"],
  },
  {
    group: "Data & Cloud",
    items: ["MySQL", "PostgreSQL", "MongoDB", "SQL Server", "AWS", "REST APIs", "Deployment pipelines"],
  },
  {
    group: "Emerging Practice",
    items: ["AI-assisted development", "AI automation workflows", "Chatbot integration", "Document intelligence"],
  },
];

export const devProcess: { step: string; title: string; description: string }[] = [
  {
    step: "01",
    title: "Understand",
    description:
      "We start with the business problem, not the technology — requirements, users and constraints captured in a written scope.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Solution architecture, data model and interface plan agreed before code is written, so direction is explicit.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Iterative development with regular demonstrations — clients see working software early, not a surprise at the end.",
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "Deployment, documentation and staff training included in handover — software is only finished when the team can run it.",
  },
  {
    step: "05",
    title: "Support",
    description:
      "Post-delivery support and refinement cycles keep the software aligned with how the organisation actually works.",
  },
];
