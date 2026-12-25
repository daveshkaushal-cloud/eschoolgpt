import type { Project } from "./types";

/*
 * Practice project examples for the Projects page.
 * These are illustrative learning briefs, not actual student submissions.
 * Replace the sample reflections and scope with approved learner material
 * when real submissions become available.
 */

export const projects: Project[] = [
  {
    slug: "campus-connect-web-app",
    title: "Campus Connect",
    category: "Web Application",
    isExample: true,
    division: "Technical Academics",
    summary: "A simple campus notice board where students can find updates and shared learning material without searching through several chat groups.",
    description: [
      "Sample learner note: I started with a familiar problem — important class updates can get buried in busy group chats. I wanted one place where a student could open a page and quickly see what was new.",
      "For a first version, I would keep the scope small: a sign-in screen, a notice list, a page for shared resources and a basic admin area. I would build the notice list first, then add permissions so only the right people can publish or edit information.",
      "The part I would spend extra time testing is access. A student should be able to read and download material, but not change an announcement posted by a teacher or administrator. This is a practice brief and reflection written to show how a learner might explain the decisions behind a build."
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
    features: ["A notice feed with clear dates and categories", "Separate student and administrator access", "A resource area for notes and documents", "Search or filtering for older announcements"],
  },
  {
    slug: "attendance-mobile-app",
    title: "Class Attendance",
    category: "Mobile Application",
    isExample: true,
    division: "Technical Academics",
    summary: "A mobile attendance record designed around a quick classroom routine: choose a class, mark the register and check the day's entries.",
    description: [
      "Sample learner note: I chose attendance because it is a task people repeat every day. The app should not make that task longer than using a paper register.",
      "I would begin with three screens: the class list, the student register and a daily summary. The first version can save records on the device, which also gives me a chance to understand local storage before connecting it to an online service.",
      "One thing I would need to get right is editing a mistake. If a name is marked absent by accident, the correction should be easy to make and the updated record should be clear. The screens and feature list here are a practice example, not a record of a completed student build."
    ],
    stack: ["Flutter", "Dart", "SQLite"],
    features: ["Class-wise student list", "Present and absent marking", "Daily attendance summary", "Local data storage for an initial version"],
  },
  {
    slug: "inventory-management-system",
    title: "Small Shop Stock Register",
    category: "Software Project",
    isExample: true,
    division: "Software Development",
    summary: "A straightforward stock register for a small shop: record incoming items, note sales and see what needs reordering.",
    description: [
      "Sample learner note: I imagined a small shop where stock is written in a notebook. It works at first, but checking what came in, what went out and what is left can become confusing.",
      "I would make the item list the centre of the project. Each item needs a name, a code and a current quantity. When stock comes in or goes out, the application should save that movement instead of silently replacing the old number.",
      "I would test it with a few everyday situations: adding a new product, recording a sale, correcting an entry and checking a low-stock item. Keeping the first version focused would make it easier to understand the data and catch mistakes."
    ],
    stack: ["C#", "ASP.NET", "SQL Server"],
    features: ["Product and category records", "Stock-in and stock-out entries", "A simple low-stock view", "Date-wise movement history"],
  },
  {
    slug: "local-business-website",
    title: "Website for a Local Business",
    category: "Web Application",
    isExample: true,
    division: "Technical Academics",
    summary: "A small business website focused on the information a visitor usually needs first: what the business does, where it operates and how to get in touch.",
    description: [
      "Sample learner note: I would approach this as a real brief from a local business owner. Before choosing colours or animations, I would list the questions a visitor is likely to have and make sure the homepage answers them.",
      "The first version would include a home page, services, an about section and contact details. I would make the phone number easy to find on a mobile screen and keep the enquiry form short so it does not feel like work to fill in.",
      "After building it, I would check the page on a phone, test every link and make sure the images do not slow it down. The goal is not to add lots of effects; it is to make the business easy to understand and contact."
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    features: ["Clear service information", "Responsive page layout", "Contact and enquiry section", "Basic search-friendly page structure"],
  },
  {
    slug: "document-chatbot",
    title: "Ask Questions About a Document",
    category: "AI Experiment",
    isExample: true,
    division: "AI Academy",
    summary: "A small AI experiment that lets someone ask questions about a supplied document and check where an answer came from.",
    description: [
      "Sample learner note: I wanted to try a more useful way of searching a long document. Instead of asking a general chatbot and hoping it knows the answer, I would give the tool a document and ask it to work from that material.",
      "The important part is showing the source alongside an answer. If the document does not contain the information, the assistant should say that it could not find it rather than making something up.",
      "I would test it with questions whose answers are clearly present, questions that need two sections to be compared and questions the document cannot answer. That last test matters just as much as getting a correct answer."
    ],
    stack: ["Python", "LLM API", "Document retrieval"],
    features: ["Upload or select a small set of documents", "Ask questions in everyday language", "Show the relevant source passage", "Say when the supplied material does not contain an answer"],
  },
  {
    slug: "study-workflow-automation",
    title: "From Class Recording to Revision Notes",
    category: "AI Experiment",
    isExample: true,
    division: "AI Academy",
    summary: "An AI-assisted study workflow that turns a class recording or transcript into a draft summary and revision questions for a student to check.",
    description: [
      "Sample learner note: I often find that making revision notes takes longer than expected. For this experiment, I would see whether AI can help organise the first draft without replacing the student's own understanding.",
      "The workflow would take a transcript, create a short topic-wise summary and suggest a few revision questions. I would keep the original transcript available so the student can check whether an important point was missed.",
      "I would not treat the generated notes as final. Names, dates, formulas and subject-specific details need to be checked against the original class material. The useful outcome is a starting point that a student can review and improve."
    ],
    stack: ["Speech-to-text", "LLM prompts", "Workflow automation"],
    features: ["Transcript as the starting material", "Topic-wise draft summary", "Suggested revision questions", "A review step before saving the notes"],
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
