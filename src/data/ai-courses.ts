import type { AiCourse } from "./types";

/* ==========================================================================
   E-SCHOOL AI ACADEMY — proposed programme areas.

   These are PROPOSED learning areas for the new dedicated AI division.
   No fees, durations, faculty names or certifications are published here:
   each is confirmed by E-School management before enrolment opens.
   ========================================================================== */

export const aiCourses: AiCourse[] = [
  {
    slug: "ai-fundamentals",
    title: "AI Fundamentals",
    number: "01",
    tagline: "Understand what modern AI actually is — and use it with judgement.",
    summary:
      "The starting point of the AI Academy: how large language models and generative AI systems work, where they fail, and how to use them well in everyday work.",
    overview: [
      "AI Fundamentals replaces mystery with mental models. Students learn what happens when a prompt is sent, why models sometimes get things confidently wrong, what context windows and parameters mean in practice, and how the AI landscape — chat assistants, image generation, voice tools and agents — fits together.",
      "The course is deliberately tool-agnostic and concept-first. Every session pairs understanding with guided practice: students compare model outputs, verify AI claims against real sources, and build disciplined prompting habits that carry into every later AI Academy programme.",
    ],
    whatYouLearn: [
      "How large language models generate text — capabilities and limits",
      "Prompting fundamentals: instructions, context, examples, iteration",
      "Recognising hallucinations and verifying AI output responsibly",
      "The AI tool landscape: assistants, image models, voice, code tools",
      "Data privacy and professional boundaries when using AI at work",
      "A personal AI workflow students can defend and explain",
    ],
    tools: ["Leading chat assistants", "Image generation tools", "Voice and transcription tools", "Comparison exercises across models"],
    practice: [
      "Guided prompting labs with structured feedback",
      "Verification exercises: catching and correcting AI errors",
      "Tool comparison studies",
      "Capstone: document a complete personal AI workflow",
    ],
    suitedTo: "Every student and professional who wants to use AI deliberately rather than casually.",
  },
  {
    slug: "ai-for-coding",
    title: "AI for Coding",
    number: "02",
    tagline: "AI as a programming partner — without letting it think for you.",
    summary:
      "Using AI assistants across the software workflow: writing, explaining, debugging, testing and reviewing code with professional judgement.",
    overview: [
      "AI coding assistants have changed how software is written — for teams that know how to drive them. This programme teaches AI-assisted development as a craft: generating useful code, understanding what the AI produced, debugging together, writing tests through AI, and reviewing generated code critically before trusting it.",
      "Students work in real editors with AI tools embedded in the workflow, on small but genuine projects. The standard throughout: AI accelerates the work, the student remains accountable for the result.",
    ],
    whatYouLearn: [
      "AI pair-programming: prompting for code, iteration and refinement",
      "Explaining and reviewing AI-generated code before accepting it",
      "AI-assisted debugging and error diagnosis",
      "Generating and improving tests and documentation",
      "Refactoring legacy code with AI assistance",
      "Where AI coding helps — and where it should be switched off",
    ],
    tools: ["AI code assistants in modern editors", "Leading coding-capable models", "Developer tooling: editors, terminals, Git"],
    practice: [
      "Build features with AI assistance under code review",
      "Debug deliberately broken codebases with AI",
      "Test-generation exercises",
      "Capstone: ship a small application built AI-assisted, then explain its code unaided",
    ],
    suitedTo: "Students in any programming course, and developers modernising their workflow.",
  },
  {
    slug: "ai-for-research",
    title: "AI for Research",
    number: "03",
    tagline: "Serious study, analysis and writing — accelerated by AI.",
    summary:
      "AI-assisted research methods: literature and information gathering, synthesis, structured analysis and academic writing with integrity.",
    overview: [
      "AI can compress the mechanical half of research — finding, summarising, organising and drafting — so the researcher's judgement goes where it matters. This programme teaches that division of labour properly: deep research patterns with AI tools, source verification, structured note-taking and synthesis across many documents.",
      "Writing is treated as a craft: AI for outlines, critique and editing passes while every claim, citation and argument remains the student's own responsibility. Academic integrity is taught as an explicit module, not a footnote.",
    ],
    whatYouLearn: [
      "Deep research workflows with AI: query design and source gathering",
      "Summarising long documents and extracting structured notes",
      "Verifying sources and cross-checking AI-provided facts",
      "AI-assisted outlines, drafts and editing passes",
      "Citation discipline and academic integrity with AI",
      "Presenting research with AI-prepared visuals and materials",
    ],
    tools: ["Research-capable AI tools", "Document analysis assistants", "Note-taking and synthesis tooling"],
    practice: [
      "Full research cycle on a chosen topic: gather → verify → synthesise",
      "Long-document analysis exercises",
      "Writing clinics with AI critique",
      "Capstone: a verified, properly cited research briefing",
    ],
    suitedTo: "Students, academicians and professionals who read, analyse and write for a living.",
  },
  {
    slug: "ai-for-design",
    title: "AI for Design",
    number: "04",
    tagline: "Visual design with AI in the creative loop.",
    summary:
      "AI-assisted visual design: concepting, image generation, editing workflows and preparing production-ready design assets with a designer's eye.",
    overview: [
      "AI image tools have become genuine design instruments — in the hands of someone with visual judgement. This programme builds both: design fundamentals (composition, colour, typography, hierarchy) and the AI workflows that multiply them — brief writing for image models, iterating on concepts, refining assets and editing generated work into deliverables.",
      "Students run realistic design assignments — brand concepts, social assets, UI mockups, presentation visuals — learning when generation accelerates the work and when a human hand must finish it.",
    ],
    whatYouLearn: [
      "Design fundamentals that make AI output usable: layout, colour, type",
      "Prompting image models for specific, brand-appropriate visuals",
      "Iterating and art-directing generated imagery",
      "Editing AI output into production-ready assets",
      "AI-assisted UI and mockup exploration",
      "Building a repeatable AI design workflow",
    ],
    tools: ["Leading image generation platforms", "AI editing and retouching tools", "Design tooling fundamentals"],
    practice: [
      "Brief-to-concept design exercises",
      "Style-consistent asset sets",
      "UI concept exploration with AI",
      "Capstone: a small brand kit concepted, generated and finished",
    ],
    suitedTo: "Aspiring designers, content creators and developers who want stronger visual output.",
  },
  {
    slug: "ai-for-video-and-content-creation",
    title: "AI for Video & Content Creation",
    number: "05",
    tagline: "Media production with an AI-accelerated pipeline.",
    summary:
      "Planning, producing and publishing video, audio and written content with AI accelerating every stage — scripts, voice, editing and packaging.",
    overview: [
      "Modern content creation is a pipeline: research, scripting, recording, editing, packaging and publishing. AI now accelerates each stage — and this programme teaches the full pipeline with AI at each step, from AI-assisted script development and voice synthesis to automated editing assistance and platform-ready packaging.",
      "Students produce complete pieces — short videos, audio content and written series — with honest attention to disclosure norms and the ethics of synthetic media. The craft standard is simple: audiences should want to watch it, not merely tolerate it.",
    ],
    whatYouLearn: [
      "Content planning and scripting with AI assistance",
      "Text-to-speech and voice workflows used responsibly",
      "AI-assisted video editing and captioning",
      "Thumbnails, packaging and platform optimisation",
      "Written content series with AI drafting under human editing",
      "Disclosure and ethics of synthetic media",
    ],
    tools: ["AI video editing tools", "Text-to-speech engines", "AI writing assistants", "Captioning and translation tools"],
    practice: [
      "Script-to-published-video production cycles",
      "Audio content production exercises",
      "Written series with AI-assisted drafting and human editing",
      "Capstone: a published, audience-ready content piece",
    ],
    suitedTo: "Creators, marketers, students and entrepreneurs producing content at any scale.",
  },
  {
    slug: "ai-automation-and-agents",
    title: "AI Automation & Agents",
    number: "06",
    tagline: "Connect AI into real workflows that run themselves.",
    summary:
      "The advanced tier: building AI automations, custom chatbots and multi-step agents that connect tools, data and decisions with human oversight.",
    overview: [
      "The frontier of practical AI is automation — systems where AI doesn't just answer, but acts: reading inputs, following multi-step instructions, using tools and handing results back to a human. This programme covers workflow automation platforms, custom chatbots grounded in your own documents, and agent patterns that chain steps reliably.",
      "Advanced application development with AI — including production chatbot and agent building — is included as a guided extension for students who complete the core work, subject to final curriculum confirmation. Throughout, automation is taught with governance: testing, logging and human checkpoints.",
    ],
    whatYouLearn: [
      "Workflow automation: triggers, actions and tool connections",
      "Prompt engineering for reliable, repeatable agent instructions",
      "Custom chatbots grounded in documents and knowledge bases",
      "Multi-step agent patterns: tools, memory and verification",
      "Human-in-the-loop design, monitoring and safe failure",
      "Extending automations into real application development",
    ],
    tools: ["Automation platforms", "Chatbot-building frameworks", "Document-grounding systems", "Agent orchestration tools"],
    practice: [
      "Build and run a personal workflow automation",
      "Custom document-grounded chatbot project",
      "Multi-step agent exercise with verification gates",
      "Capstone: an automation or assistant solving a real recurring task",
    ],
    suitedTo: "Students comfortable with digital tools who want AI doing work, not just answering questions.",
  },
];

/** Look up an AI programme by slug (used by /ai-academy/[slug]). */
export function getAiCourse(slug: string): AiCourse | undefined {
  return aiCourses.find((c) => c.slug === slug);
}
