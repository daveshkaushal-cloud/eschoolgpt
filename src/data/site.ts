/* ==========================================================================
   SITE IDENTITY & CONTACT
   Values marked [TO CONFIRM] must be supplied by E-School management.
   The site renders graceful "to be provided" states until they are filled.
   ========================================================================== */

export const site = {
  name: "E-School Bareilly",
  shortName: "E-School",
  legalName: "E-School, Bareilly",
  tagline: "Building Skills for a World That Never Stops Evolving.",
  description:
    "E-School Bareilly is an established technology training institute and software development organisation in Uttar Pradesh, India — offering programming, web, mobile and cloud education, internships, placement assistance and software development services, and now launching the E-School AI Academy.",
  location: "Bareilly, Uttar Pradesh, India",
  established: "Established technology education organisation in Bareilly", // [TO CONFIRM: founding year]
  contact: {
    // [TO CONFIRM: fill these in and the contact page + footer update automatically]
    streetAddress: null as string | null, // e.g. "1st Floor, <Building>, <Road>, Bareilly"
    phone: null as string | null,
    phoneDisplay: null as string | null,
    whatsapp: null as string | null, // digits only, e.g. "919XXXXXXXXX"
    email: null as string | null,
    officeHours: null as string | null,
  },
  divisions: [
    {
      name: "Technical Academics",
      href: "/academics",
      blurb:
        "Established programming, web, mobile, cloud and computer science training.",
    },
    {
      name: "AI Academy",
      href: "/ai-academy",
      blurb:
        "A dedicated AI education division with separate classes and dedicated faculty.",
    },
    {
      name: "Software Development",
      href: "/software-development",
      blurb:
        "Web, mobile and custom software delivered by our development organisation.",
    },
  ],
} as const;

/** Public base URL — set NEXT_PUBLIC_SITE_URL when the domain is final. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
