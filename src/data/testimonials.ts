/* ==========================================================================
   TESTIMONIALS & ALUMNI — intentionally EMPTY by design.
   Student stories are published only when verified text, photographs and
  written permissions are collected. Until then the site renders designed
   "awaiting stories" slots rather than fabricated testimonials.
   ========================================================================== */

export interface VerifiedTestimonial {
  id: string;
  name: string;
  programme: string;
  quote: string;
  imagePath?: string;
  permission: "granted" | "pending";
}

/** EMPTY — to be filled by E-School management with verified, permissioned stories. */
export const testimonials: VerifiedTestimonial[] = [];

/** Alumni career highlights — placeholders until verified records exist. */
export const alumniHighlights: { id: string; role: string; note: string }[] = [
  {
    id: "software-roles",
    role: "Software Developer Roles",
    note: "Where our technical-academics alumni work — companies and roles to be listed after verification and consent.",
  },
  {
    id: "ai-roles",
    role: "AI-Ready Roles",
    note: "AI Academy alumni outcomes will be published from its first completing batches onwards.",
  },
  {
    id: "higher-studies",
    role: "Higher Studies & Entrepreneurship",
    note: "Alumni pursuing advanced study or building ventures — stories to be collected with permissions.",
  },
];
