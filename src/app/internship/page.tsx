import { Briefcase, GitBranch, Code2, FileCheck, UserCheck, Rocket } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Internships — Project-Based Industry Exposure",
  description:
    "E-School internships: project-based industry exposure working on real software and client work in Bareilly — with mentoring, code review and a documented application process.",
  path: "/internship",
});

const exposure = [
  {
    icon: GitBranch,
    title: "Real repositories",
    text: "Interns work in version-controlled codebases with branches, reviews and merge discipline — the way professional teams work.",
  },
  {
    icon: Code2,
    title: "Live project tickets",
    text: "Tasks come from real work queues: features, fixes and experiments with named outcomes, not invented busywork.",
  },
  {
    icon: UserCheck,
    title: "Mentor supervision",
    text: "A senior reviews every intern's work one-on-one — feedback is written, specific and repeated until the standard holds.",
  },
  {
    icon: FileCheck,
    title: "Documented evaluation",
    text: "Interns finish with a written evaluation of strengths and gaps — useful for placement conversations and interviews.",
  },
];

const technologies = [
  "JavaScript / TypeScript",
  "React",
  "Node.js",
  "Python / Django",
  "Flutter",
  "PHP / MySQL",
  "C# / ASP.NET",
  "AWS & deployment",
  "AI-assisted workflows",
];

const applicationSteps = [
  {
    step: "01",
    title: "Apply with your background",
    text: "Share your details — courses completed at E-School or elsewhere, projects you've built and your availability window.",
  },
  {
    step: "02",
    title: "Technical conversation",
    text: "A short interaction with the development team to understand your current skill level — no elimination drama, just placement.",
  },
  {
    step: "03",
    title: "Assignment round",
    text: "A small, realistic task in the technology you'd intern in — we assess how you work, not just what you know.",
  },
  {
    step: "04",
    title: "Induction & mentor pairing",
    text: "Selected interns are inducted into the team workflow and paired with a supervising mentor for the internship period.",
  },
  {
    step: "05",
    title: "Work, review, evaluate",
    text: "Real tickets, real reviews, a closing evaluation — and for strong performers, references that mean something.",
  },
];

export default function InternshipPage() {
  return (
    <>
      <PageHero
        kicker="Career & Training"
        title="Internships built on real work, mentored properly."
        lead="E-School's internship programme places students alongside our working development organisation — project-based learning on live software, under senior supervision."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Career & Training" },
          { label: "Internships" },
        ]}
        primaryCta={{ label: "Apply for an Internship", href: "/contact" }}
        secondaryCta={{ label: "See Placement Support", href: "/placement-assistance" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Introduction"
              title="The difference between watching software and shipping it."
              lead="An internship should change what a student can put their name on. Ours is structured so it does — real repositories, real tickets, real reviews."
            />
            <Reveal delay={0.12} className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              <p>
                E-School runs a software development organisation — web
                applications, mobile apps and custom systems for clients.
                Internships are hosted inside that work: interns join the
                team workflow, take real (scoped) tasks, and have their
                code reviewed to professional standards.
              </p>
              <p>
                The programme is deliberately small-batch. Each intern is
                paired with a supervising mentor, works in the technologies
                they are strongest in, and finishes with a written
                evaluation — not a hollow certificate.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <Figure
                src="/images/internships/interns-at-work.svg"
                placeholderNote="Internship photograph placeholder"
                ratio="4/3"
                caption="Interns at work on live projects — photograph to be published from the programme."
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="navy" ariaLabel="Practical industry exposure">
        <SectionHeading
          tone="dark"
          kicker="Practical Industry Exposure"
          title="What an E-School internship actually contains."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {exposure.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="h-full border border-white/10 p-6">
                <item.icon aria-hidden className="size-6 text-accent-300" />
                <h3 className="mt-4 font-heading text-[1rem] font-semibold text-ivory-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.85rem] leading-relaxed text-navy-300">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="ivoryAlt" ariaLabel="Technologies">
        <SectionHeading
          kicker="Technologies"
          title="The stacks interns work in."
          lead="Internships follow the same technology families we teach — so the learning path and the internship connect without translation."
        />
        <Reveal delay={0.12} className="mt-8 flex flex-wrap gap-2.5">
          {technologies.map((tech) => (
            <Tag key={tech} tone="outline" className="px-4 py-2 text-[0.85rem]">
              {tech}
            </Tag>
          ))}
        </Reveal>
      </Section>

      <Section ariaLabel="Application process">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Application Process"
                title="How to apply."
                lead="A simple, transparent process — designed to place you correctly, not to intimidate you."
              />
              <InfoNote className="mt-8" tone="note">
                Internship intake windows and seat counts are confirmed by
                management per cycle — enquire for current availability.
              </InfoNote>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="space-y-0 divide-y divide-navy-200/70 border-y border-navy-200/70">
              {applicationSteps.map((item, i) => (
                <Reveal as="li" key={item.step} delay={0.05 * i}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12">
                    <span className="kicker text-accent-600 sm:col-span-1">{item.step}</span>
                    <div className="sm:col-span-11">
                      <h3 className="font-heading text-[1.05rem] font-semibold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.92rem] leading-relaxed text-navy-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Internship Enquiry"
        title="Apply once. Be evaluated honestly."
        lead="Send your background and a sample of work you've done — we'll tell you where you stand, which stack fits you, and when the next intake begins."
        primaryCta={{ label: "Apply for an Internship", href: "/contact" }}
        secondaryCta={{ label: "Explore Summer Training", href: "/summer-training" }}
      />
    </>
  );
}
