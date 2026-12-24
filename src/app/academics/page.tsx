import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { coursesByCategory, courses } from "@/data/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Academics — Programming, Web, Mobile & Cloud Courses",
  description:
    "Explore E-School Bareilly's technical programmes in programming, web and mobile development, cloud and computer science fundamentals.",
  path: "/academics",
});

const learningSteps = [
  { number: "01", title: "Build the foundation", text: "Understand the concepts, vocabulary and problem-solving approach behind a technology." },
  { number: "02", title: "Work through the details", text: "Explore the tools, techniques and practical topics that make up the subject." },
  { number: "03", title: "Put knowledge to use", text: "Apply what you learn through exercises and project work appropriate to the course." },
];

export default function AcademicsPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-50">
        <div className="container-page pb-16 pt-9 md:pb-24 md:pt-12 lg:pb-28">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-300">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden className="mx-2 text-navy-500">/</span>
            <span aria-current="page" className="text-ivory-100">Technical Academics</span>
          </nav>
          <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="kicker flex items-center gap-3 text-accent-300"><span aria-hidden className="h-px w-8 bg-current" />The technical division</p>
                <h1 className="mt-6 max-w-5xl font-heading text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-[5rem]">
                  Learn the technology behind the things <span className="text-accent-300">you use.</span>
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-200">
                  Explore E-School's established technical learning areas — from programming fundamentals to web, mobile and cloud development. These programmes remain distinct from the E-School AI Academy.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.12} className="lg:col-span-3 lg:col-start-10">
              <div className="border-l border-white/20 pl-6">
                <p className="font-heading text-5xl font-semibold tracking-tight text-ivory-50">{courses.length.toString().padStart(2,"0")}</p>
                <p className="mt-2 text-sm leading-relaxed text-navy-300">course pathways currently listed in the technical catalogue</p>
                <a href="#course-catalogue" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 transition-colors hover:text-white">Browse the catalogue <ArrowDownRight aria-hidden className="size-4" /></a>
              </div>
            </Reveal>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-y-5 border-t border-white/15 pt-5 text-xs uppercase tracking-[0.15em] text-navy-300 sm:grid-cols-4">
            <span>Programming</span><span>Web development</span><span>Mobile development</span><span>Cloud & computer science</span>
          </div>
        </div>
      </header>

      <Section id="course-catalogue">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="kicker text-accent-600">Course directory</p>
              <h2 className="mt-4 font-heading text-2xl font-semibold leading-tight tracking-[-0.03em] text-navy-950">Find your area of interest.</h2>
              <p className="mt-4 text-sm leading-relaxed text-navy-600">Choose a subject area to explore its courses and indicative curriculum.</p>
              <nav aria-label="Course categories" className="mt-8 border-t border-navy-200 pt-5">
                <ul className="space-y-3">
                  {coursesByCategory.map((cat, i) => (
                    <li key={cat.id}>
                      <a href={`#${cat.id}`} className="group flex items-center justify-between gap-3 text-sm text-navy-700 transition-colors hover:text-accent-600">
                        <span>{cat.name}</span><span className="text-xs tabular-nums text-navy-400">{String(i+1).padStart(2,"0")}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <InfoNote className="mt-8">Course details are indicative. Please contact E-School to confirm current batches, prerequisites, duration and fees.</InfoNote>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            {coursesByCategory.map((cat, ci) => (
              <section key={cat.id} id={cat.id} className={ci > 0 ? "mt-16 scroll-mt-28" : "scroll-mt-28"}>
                <Reveal>
                  <div className="flex items-end justify-between gap-4 border-b-2 border-navy-900 pb-4">
                    <div>
                      <p className="kicker text-accent-600">Learning area / {String(ci+1).padStart(2,"0")}</p>
                      <h2 className="mt-3 font-heading text-2xl font-semibold tracking-[-0.03em] text-navy-950 sm:text-3xl">{cat.name}</h2>
                    </div>
                    <span className="shrink-0 text-xs tabular-nums text-navy-400">{String(cat.courses.length).padStart(2,"0")} courses</span>
                  </div>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-600">{cat.blurb}</p>
                </Reveal>
                <div className="mt-3">
                  {cat.courses.map((course, i) => (
                    <Reveal key={course.slug} delay={0.035*i}>
                      <Link href={`/academics/${course.slug}`} className="group grid gap-3 border-b border-navy-200/80 py-6 transition-colors hover:border-accent-400 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-5">
                        <span className="font-heading text-sm tabular-nums text-navy-400">{String(i+1).padStart(2,"0")}</span>
                        <div>
                          <h3 className="font-heading text-lg font-semibold tracking-[-0.02em] text-navy-950 transition-colors group-hover:text-accent-600 sm:text-xl">{course.title}</h3>
                          <p className="mt-1 text-sm leading-relaxed text-navy-500">{course.tagline}</p>
                        </div>
                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent-600 sm:justify-self-end">Course details <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <SectionHeading kicker="A practical learning approach" title="Understand it. Work with it. Build with it." lead="The exact teaching format and project work can vary by course. The catalogue gives you a starting point for a conversation with the institute." />
        <div className="mt-12 grid border-y border-navy-300 md:grid-cols-3 md:divide-x md:divide-navy-300">
          {learningSteps.map((step) => (
            <Reveal key={step.number}>
              <article className="h-full px-5 py-7 md:px-7 md:py-9">
                <p className="font-heading text-sm font-semibold tabular-nums text-accent-600">{step.number}</p>
                <h3 className="mt-7 font-heading text-xl font-semibold text-navy-950">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        kicker="Course guidance"
        title="A course should fit the direction you want to take."
        lead="Tell the team what you already know, what you want to learn and what you hope to work towards. E-School can help you understand which programme to explore."
        primaryCta={{ label: "Discuss a course", href: "/contact" }}
        secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
