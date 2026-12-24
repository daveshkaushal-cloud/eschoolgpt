/* ==========================================================================
   Shared content types — all site content is data-driven from src/data/*.
   ========================================================================== */

export type CourseStatus = "listed" | "proposed";

export interface CurriculumModule {
  module: string;
  topics: string[];
}

export interface Course {
  slug: string;
  title: string;
  category: CourseCategory;
  tagline: string;
  level:
    | "Beginner"
    | "Intermediate"
    | "Advanced"
    | "Beginner to Advanced"
    | "Beginner to Intermediate"
    | "Intermediate to Advanced";
  status: CourseStatus;
  summary: string;
  overview: string[];
  indicativeModules: CurriculumModule[];
  technologies: string[];
  outcomes: string[];
  suitedTo: string;
}

export type CourseCategory =
  | "Programming Languages"
  | "Web Development"
  | "Mobile Development"
  | "Cloud & DevOps"
  | "Computer Science Core"
  | "AI & Data";

export type AiCourse = {
  slug: string;
  title: string;
  number: string;
  tagline: string;
  summary: string;
  overview: string[];
  whatYouLearn: string[];
  tools: string[];
  practice: string[];
  suitedTo: string;
};

export type ProjectCategory = "Web Application" | "Mobile Application" | "Software Project" | "AI Experiment";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  isExample: boolean;
  summary: string;
  description: string[];
  stack: string[];
  features: string[];
  division: "Technical Academics" | "AI Academy" | "Software Development";
}

export interface FacultyEntry {
  id: string;
  role: string;
  area: string;
  division: "Technical Academics" | "AI Academy" | "Software Development";
  note: string;
}

export interface TestimonialSlot {
  id: string;
  programmeArea: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}
