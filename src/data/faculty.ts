import type { FacultyEntry } from "./types";

/* ==========================================================================
   FACULTY & MENTORS — placeholder slots.
   E-School has dedicated teaching staff across its divisions; individual
   profiles, photographs and credentials are published only after
   confirmation and consent. No names or qualifications are invented here.
   ========================================================================== */

export const faculty: FacultyEntry[] = [
  {
    id: "programming",
    role: "Lead Instructor — Programming",
    area: "Java, Python, C/C++",
    division: "Technical Academics",
    note: "Profile, photograph and credentials to be published with the instructor's permission.",
  },
  {
    id: "web-mobile",
    role: "Instructor — Web & Mobile",
    area: "Django, MERN, Android, Flutter",
    division: "Technical Academics",
    note: "Profile, photograph and credentials to be published with the instructor's permission.",
  },
  {
    id: "ai-faculty",
    role: "Dedicated AI Faculty",
    area: "AI Academy teaching team",
    division: "AI Academy",
    note: "The AI Academy runs with dedicated teachers — profiles to be announced with the division's launch.",
  },
  {
    id: "software-dev",
    role: "Development Lead",
    area: "Software development organisation",
    division: "Software Development",
    note: "Profile to be published after confirmation; mentors supervise project work and internships.",
  },
];
