import Image from "next/image";
import { Quote, MapPin, Building2, GraduationCap, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { alumniHighlights } from "@/data/testimonials";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Alumni — Where Our Students Go Next",
  description:
    "E-School Bareilly alumni: career journeys, student stories and highlights from both divisions — published only when verified and shared with permission.",
  path: "/alumni",
});

const journeyArchetypes = [
  {
    icon: TrendingUp,
    title: "The developer path",
    text: "Course completion → capstone project → internship or first role → junior developer → growing responsibility. The classic arc our technical programmes are built around.",
  },
  {
    icon: GraduationCap,
    title: "The higher-studies path",
    text: "Strong fundamentals → competitive exams and admissions → postgraduate study with a firm technical base beneath it.",
  },
  {
    icon: Building2,
    title: "The builder path",
    text: "Skills → freelance and local client work → small services or product ventures — some of our most independent alumni went this way.",
  },
];

export default function AlumniPage() {
  return (
    <>
      <PageHero
        kicker="Career & Training"
        title="Where E-School students go next."
        lead="Alumni outcomes are the only scoreboard that matters for an institute — so we publish them carefully, verified, and only with each student's permission."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Career & Training" },
          { label: "Alumni" },
        ]}
        primaryCta={{ label: "Share Your Story", href: "/contact" }}
        secondaryCta={{ label: "Explore Programmes", href: "/academics" }}
      />

      {/* ------------------------------ Introduction ------------------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Introduction"
              title="A network that starts in a classroom and keeps going."
              lead="E-School alumni work as developers, pursue advanced study, build ventures and hire the generations after them. This page exists to show those paths — with evidence, not anecdotes."
            />
            <Reveal delay={0.12} className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              <p>
                Our alumni community spans both divisions: students from the
                established technical programmes, and — as its first
                batches complete — the AI Academy. Their stories are
                collected, verified and published with written consent,
                each with a real name, programme and photograph.
              </p>
              <p>
                Because we refuse to fabricate testimonials, the story slots
                below begin as designed placeholders. The moment a story is
                verified and permitted, it replaces one. That policy is the
                page&apos;s permanent feature — not a temporary apology.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.12} className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((n) => (
                <div key={n} className="relative aspect-[4/5] overflow-hidden bg-navy-950">
                  <Image
                    src={`/images/alumni/alumni-0${n}.svg`}
                    alt={`Placeholder awaiting a verified E-School alumni photograph${n === 1 ? " — story slot one" : ""}`}
                    fill
                    sizes="(min-width: 1024px) 18vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </Reveal>
            <InfoNote className="mt-5">
              Alumni photographs publish only with each graduate&apos;s
              written permission, along with their verified name, programme
              and current role.
            </InfoNote>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Stories ------------------------------ */}
      <Section tone="ivoryAlt" ariaLabel="Alumni stories">
        <SectionHeading
          kicker="Alumni Stories"
          title="Story slots, ready for real names."
          lead="Each slot below will carry a verified story — name, programme, photograph, permission — as they are collected."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            "Technical Academics graduate — developer role story",
            "Technical Academics graduate — higher studies story",
            "AI Academy graduate — first completing batch",
          ].map((label, i) => (
            <Reveal key={label} delay={0.07 * i}>
              <div className="flex h-full flex-col justify-between gap-8 rounded-tile border border-dashed border-ivory-300 bg-ivory-50/60 p-7">
                <div>
                  <Quote aria-hidden className="size-6 text-ivory-400" />
                  <p className="mt-4 text-[0.92rem] italic leading-relaxed text-navy-400">
                    A verified alumni story — with written permission — will
                    appear here.
                  </p>
                </div>
                <div className="flex items-center gap-3 border-t border-ivory-300 pt-5">
                  <span aria-hidden className="size-9 rounded-full bg-ivory-200" />
                  <div className="text-[0.78rem] text-navy-400">
                    <p className="font-semibold text-navy-500">{label.split(" — ")[0]}</p>
                    <p>{label.split(" — ")[1]}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Career journeys ------------------------------ */}
      <Section ariaLabel="Career journeys">
        <SectionHeading
          kicker="Career Journeys"
          title="The three paths our students most often take."
          lead="Across years of teaching, three arcs recur — each supported differently by our programmes and placement assistance."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {journeyArchetypes.map((journey, i) => (
            <Reveal key={journey.title} delay={0.06 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-7">
                <journey.icon aria-hidden className="size-6 text-accent-600" />
                <h3 className="mt-4 font-heading text-[1.05rem] font-semibold text-navy-900">
                  {journey.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-navy-600">
                  {journey.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Highlights ------------------------------ */}
      <Section tone="navy" ariaLabel="Company and career highlights">
        <SectionHeading
          tone="dark"
          kicker="Company & Career Highlights"
          title="Where alumni land — published as it is verified."
          lead="No invented company lists, no unverifiable numbers. Highlights appear here as records and permissions allow."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {alumniHighlights.map((item, i) => (
            <Reveal key={item.id} delay={0.06 * i}>
              <div className="h-full border border-white/10 p-7">
                <div className="flex items-center gap-3">
                  <MapPin aria-hidden className="size-5 text-accent-300" />
                  <h3 className="font-heading text-[1.02rem] font-semibold text-ivory-50">
                    {item.role}
                  </h3>
                </div>
                <p className="mt-3 text-[0.85rem] leading-relaxed text-navy-300">
                  {item.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        kicker="Are You an E-School Alumnus?"
        title="Your story helps the next student choose well."
        lead="If E-School was part of your path — as a student, intern or client-project participant — share your story. Verified, permitted stories appear on this page."
        primaryCta={{ label: "Share Your Story", href: "/contact" }}
        secondaryCta={{ label: "Explore Programmes", href: "/academics" }}
      />
    </>
  );
}
