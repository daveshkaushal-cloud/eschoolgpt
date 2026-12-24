import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Globe, Smartphone, Workflow, Cog } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { coursesByCategory } from "@/data/courses";
import { aiCourses } from "@/data/ai-courses";
import { timeline } from "@/data/timeline";
import { site } from "@/data/site";

/* ------------------------------------------------------------------ */
/* 1. Introduction to E-School                                        */
/* ------------------------------------------------------------------ */
export function IntroSection() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading
            kicker="Who We Are"
            title={
              <>
                An institute with a working software
                organisation behind it.
              </>
            }
          />
          <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-navy-600">
            <p>
              E-School Bareilly exists for one reason: to take students from
              curiosity to capability. We teach programming, web, mobile and
              cloud development the way the industry actually works — through
              structured theory, relentless practice and honest feedback.
            </p>
            <p>
              What sets us apart is that we are not only a training institute.
              We run a software development organisation alongside our
              classes — so the people teaching you also ship real software,
              and the projects you build are judged by professional
              standards, not classroom grades.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-8 grid gap-4 sm:grid-cols-3">
            {site.divisions.map((d) => (
              <Link
                key={d.name}
                href={d.href}
                className="group border-l-2 border-navy-200 pl-4 transition-colors hover:border-accent-500"
              >
                <p className="font-heading text-[0.95rem] font-bold text-navy-900 group-hover:text-accent-600">
                  {d.name}
                </p>
                <p className="mt-1.5 text-[0.82rem] leading-snug text-navy-500">
                  {d.blurb}
                </p>
              </Link>
            ))}
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <Figure
              src="/images/about/campus-learning.jpg"
              alt="Two E-School students examining an electronics project together in class"
              ratio="4/5"
              caption="Practical learning in progress — student project work at E-School."
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. History & experience timeline                                   */
/* ------------------------------------------------------------------ */
export function TimelineSection() {
  return (
    <Section tone="ivoryAlt">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              kicker="Our Journey"
              title="Years of teaching technology in Bareilly."
              lead="From foundational programming classes to a dedicated AI education division — a steady, deliberate expansion of what we teach."
            />
          </div>
        </div>
        <div className="lg:col-span-8">
          <ol className="relative border-l border-navy-200/80">
            {timeline.map((item, i) => (
              <Reveal as="li" key={item.title} delay={0.05 * i} className="relative pb-10 pl-8 last:pb-0">
                <span
                  aria-hidden
                  className={`absolute -left-[7px] top-[7px] size-[9px] rounded-full border-2 ${
                    i === timeline.length - 1
                      ? "border-lime-500 bg-lime-400"
                      : "border-accent-500 bg-ivory-100"
                  }`}
                />
                <p
                  className={`kicker ${
                    i === timeline.length - 1 ? "text-lime-700" : "text-accent-600"
                  }`}
                >
                  {item.year}
                </p>
                <h3 className="mt-2 font-heading text-[1.15rem] font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-navy-600">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
          <InfoNote className="mt-8" toneDark={false}>
            Milestone years and historical details on this timeline are
            placeholders pending verification by E-School management — send
            confirmed dates and events to update them.
          </InfoNote>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Technical academic programmes (editorial index)                  */
/* ------------------------------------------------------------------ */
export function ProgrammesSection() {
  return (
    <Section tone="navy">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          tone="dark"
          kicker="Technical Academics"
          title="Established programmes, taught like the industry works."
          lead="Our technical education division continues exactly as it has — deep, practical, batch-based training across languages, web, mobile, cloud and computer science core."
        />
        <Reveal delay={0.15}>
          <Button href="/academics" variant="onDark" withArrow>
            View All Programmes
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
        {coursesByCategory.map((cat, i) => (
          <Reveal key={cat.id} delay={0.05 * i}>
            <div className="grid gap-4 py-7 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <h3 className="font-heading text-[1.1rem] font-semibold text-ivory-50">
                  {cat.name}
                </h3>
                <p className="mt-2 max-w-sm text-[0.85rem] leading-relaxed text-navy-300">
                  {cat.blurb}
                </p>
              </div>
              <div className="lg:col-span-8">
                <ul className="flex flex-wrap gap-2.5">
                  {cat.courses.map((course) => (
                    <li key={course.slug}>
                      <Link
                        href={`/academics/${course.slug}`}
                        className="group inline-flex items-center gap-2 rounded-edge border border-white/15 px-3.5 py-2 text-[0.85rem] text-navy-100 transition-all duration-300 hover:border-accent-300/60 hover:bg-accent-500/15 hover:text-white"
                      >
                        {course.title}
                        <ArrowRight
                          aria-hidden
                          className="size-3.5 text-navy-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-accent-300"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mt-6 text-[0.8rem] text-navy-400">
          Programme list reflects E-School&apos;s training areas — batches,
          durations and fees are confirmed at enquiry.
        </p>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. AI Academy introduction                                          */
/* ------------------------------------------------------------------ */
export function AiAcademySection() {
  return (
    <Section tone="navyDeep">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_20%_100%,rgba(181,221,69,0.08),transparent_60%)]"
      />
      <div className="relative grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            tone="dark"
            lime
            kicker="E-School AI Academy"
            title="The Next Chapter of Learning Starts with AI."
            lead="A dedicated AI education division — separate classes, dedicated faculty — teaching students to use AI tools effectively across coding, research, design, content and automation."
          />
          <Reveal delay={0.12} className="mt-7 space-y-4 text-[1.02rem] leading-relaxed text-navy-200">
            <p>
              AI is reshaping how software is written, how research is done,
              how design and content are produced and how businesses run.
              The AI Academy teaches these capabilities as practical skills —
              not theory, not hype.
            </p>
          </Reveal>
          <Reveal delay={0.18} className="mt-7 flex flex-wrap gap-2">
            {aiCourses.map((course) => (
              <Link
                key={course.slug}
                href={`/ai-academy/${course.slug}`}
                className="rounded-edge border border-lime-400/25 bg-lime-400/8 px-3.5 py-2 text-[0.83rem] font-medium text-lime-200 transition-all duration-300 hover:border-lime-400/60 hover:bg-lime-400/15"
              >
                {course.title}
              </Link>
            ))}
          </Reveal>
          <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-3">
            <Button href="/ai-academy" variant="lime" withArrow>
              Discover AI Academy
            </Button>
            <Button href="/ai-academy/ai-fundamentals" variant="onDark">
              Start with AI Fundamentals
            </Button>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-tile border border-lime-400/20">
              <div className="relative aspect-[1344/768]">
                <Image
                  src="/images/ai-academy/ai-network-abstract.png"
                  alt="Abstract network visual — the E-School AI Academy's dedicated AI education identity"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-4 border-t border-white/10 bg-navy-975/80 px-5 py-3.5 backdrop-blur-sm">
                <p className="text-[0.72rem] uppercase tracking-[0.16em] text-lime-300">
                  Dedicated AI division
                </p>
                <p className="text-[0.72rem] text-navy-300">Separate classes · dedicated faculty</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Software development services                                  */
/* ------------------------------------------------------------------ */
const serviceHighlights = [
  { icon: Globe, title: "Web Applications", text: "Portals, dashboards and platforms built end-to-end." },
  { icon: Smartphone, title: "Mobile Applications", text: "Native and cross-platform apps, device-tested." },
  { icon: Workflow, title: "Custom Software", text: "Purpose-built systems where off-the-shelf stops." },
  { icon: Cog, title: "Business Automation", text: "AI-assisted workflows that remove repetitive work." },
];

export function SoftwareSection() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <Reveal delay={0.12}>
            <Figure
              src="/images/software-development/development-team.jpg"
              alt="E-School's software development team collaborating around laptops during a project session"
              ratio="16/10"
              caption="The development organisation behind the institute — project work in progress."
            />
          </Reveal>
        </div>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <SectionHeading
            kicker="Software Development"
            title="We don't just teach software — we build it."
            lead="E-School runs a working software development organisation alongside its classes: web applications, mobile apps, custom systems and business automation for real clients."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {serviceHighlights.map((s, i) => (
              <Reveal key={s.title} delay={0.06 * i} className="flex items-start gap-3.5">
                <s.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">{s.title}</p>
                  <p className="mt-1 text-[0.85rem] leading-snug text-navy-500">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-9">
            <Button href="/software-development" variant="secondary" withArrow>
              Explore Development Services
            </Button>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* Shared: illustrative example tag                                    */
/* ------------------------------------------------------------------ */
export function ExampleTag() {
  return <Tag tone="muted">Illustrative example</Tag>;
}
