import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BrainCircuit, Cloud,
  Code2, Globe2, Smartphone, Terminal
} from "lucide-react";
import { Section } from "@/components/ui/Section";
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

const categoryVisuals = [
  { number: "01", label: "Think in code", detail: "Logic · syntax · problem solving", icon: Code2, tone: "from-[#263d5b] to-[#101d31]" },
  { number: "02", label: "Build for the web", detail: "Interfaces · systems · applications", icon: Globe2, tone: "from-[#314b50] to-[#172b30]" },
  { number: "03", label: "Create for mobile", detail: "Android · iOS · cross-platform", icon: Smartphone, tone: "from-[#514638] to-[#29251f]" },
  { number: "04", label: "Ship with confidence", detail: "Cloud · deployment · operations", icon: Cloud, tone: "from-[#3b4260] to-[#1b2037]" },
  { number: "05", label: "Understand the core", detail: "Algorithms · data · machine learning", icon: BrainCircuit, tone: "from-[#46503a] to-[#222b1d]" },
];

const learningSteps = [
  { number: "01", title: "Understand the principle", text: "Build a clear grasp of the concepts and the reasoning behind a technology." },
  { number: "02", title: "Practise the craft", text: "Work through tools, techniques and exercises that turn theory into working knowledge." },
  { number: "03", title: "Apply what you know", text: "Use your learning in practical tasks and project work suited to the course." },
];

export default function AcademicsPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-navy-975 text-ivory-50">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-50 [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:54px_54px]" />
        <div aria-hidden className="absolute -right-32 top-12 -z-10 size-[34rem] rounded-full bg-accent-400/10 blur-[110px]" />
        <div className="container-page pb-16 pt-9 md:pb-24 md:pt-12 lg:pb-28">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-300">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden className="mx-2 text-navy-500">/</span>
            <span aria-current="page" className="text-ivory-100">Technical Academics</span>
          </nav>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="kicker flex items-center gap-3 text-accent-300"><span aria-hidden className="h-px w-8 bg-current" />The technical division <span className="text-navy-500">/</span> E-School Bareilly</p>
                <h1 className="mt-6 max-w-4xl font-heading text-[2.8rem] font-semibold leading-[.98] tracking-[-.05em] sm:text-6xl lg:text-[4.7rem]">
                  Learn how technology works. <span className="text-accent-300">Then make it work for you.</span>
                </h1>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-200">
                  A considered range of technical learning pathways — from the first lines of code to web and mobile applications, cloud platforms and computer science fundamentals.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a href="#course-catalogue" className="inline-flex items-center gap-2 bg-accent-300 px-5 py-3 text-sm font-semibold text-navy-975 transition-colors hover:bg-accent-200">Explore the catalogue <ArrowDownRight aria-hidden className="size-4" /></a>
                  <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-ivory-100 transition-colors hover:text-accent-300">Talk to the team <ArrowUpRight aria-hidden className="size-4" /></Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto w-full max-w-[34rem]">
                <div className="absolute -inset-5 rounded-[2rem] border border-white/10" />
                <div className="relative overflow-hidden border border-white/15 bg-[#111d2c] shadow-2xl shadow-black/30">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#e58c75]" /><span className="size-2 rounded-full bg-[#d6b56d]" /><span className="size-2 rounded-full bg-[#8da978]" /></div>
                    <span className="font-mono text-[10px] uppercase tracking-[.2em] text-navy-300">Learning pathways / 2026</span>
                    <Terminal aria-hidden className="size-4 text-accent-300" />
                  </div>
                  <div className="grid grid-cols-[1fr_5.5rem] gap-5 p-5 sm:p-7">
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[.18em] text-accent-300">Start with a question</p>
                      <div className="mt-5 space-y-3 font-mono text-xs sm:text-sm">
                        <p className="text-navy-400"><span className="mr-3 text-accent-300">01</span><span className="text-[#9bb5d2]">learn</span> the fundamentals</p>
                        <p className="text-navy-400"><span className="mr-3 text-accent-300">02</span><span className="text-[#9bb5d2]">practice</span> with purpose</p>
                        <p className="text-navy-400"><span className="mr-3 text-accent-300">03</span><span className="text-[#9bb5d2]">build</span> something useful</p>
                      </div>
                      <div className="mt-7 border-t border-white/10 pt-4">
                        <p className="text-[11px] leading-relaxed text-navy-300">A strong technical foundation is built one clear concept and one practical exercise at a time.</p>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between border-l border-white/10 pl-4">
                      <div className="space-y-3">
                        {["01","02","03","04","05"].map((n, i) => <div key={n} className={`flex aspect-square items-center justify-center border text-xs font-mono ${i === 0 ? "border-accent-300/60 bg-accent-300 text-navy-975" : "border-white/15 text-navy-300"}`}>{n}</div>)}
                      </div>
                      <span className="font-mono text-[9px] uppercase leading-relaxed tracking-[.15em] text-navy-400">Five areas<br />to explore</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-white/10 bg-white/[.03] px-5 py-3 text-[10px] uppercase tracking-[.16em] text-navy-400"><span>Learn · practise · apply</span><span className="text-accent-300">E-School / Tech</span></div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[
              ["05", "Learning areas"],
              [String(courses.length).padStart(2, "0"), "Listed courses"],
              ["01", "Technical division"],
              ["01", "Next step: your enquiry"],
            ].map(([value, label]) => <div key={label}><p className="font-heading text-3xl font-semibold tracking-tight text-ivory-50">{value}</p><p className="mt-1 text-[10px] uppercase tracking-[.16em] text-navy-400">{label}</p></div>)}
          </div>
        </div>
      </header>

      <Section tone="ivoryAlt">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="kicker text-accent-600">Choose your direction / 01—05</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-navy-950 sm:text-4xl">Five ways into the world of technology.</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-navy-600">Start with the area that interests you. Each pathway opens into its own course list and indicative curriculum.</p>
        </div>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {coursesByCategory.map((cat, i) => {
            const visual = categoryVisuals[i];
            const Icon = visual.icon;
            return (
              <a key={cat.id} href={`#${cat.id}`} className="group flex min-h-[15.5rem] flex-col justify-between overflow-hidden border border-navy-200/80 bg-ivory-50 transition-all duration-300 hover:-translate-y-1 hover:border-accent-500/60 hover:shadow-xl hover:shadow-navy-900/5">
                <div className={`relative flex h-28 items-center justify-between overflow-hidden bg-gradient-to-br ${visual.tone} px-5 text-white`}>
                  <span className="absolute -right-3 -top-8 font-heading text-[8rem] font-semibold leading-none text-white/[.06]">{visual.number}</span>
                  <Icon aria-hidden className="relative size-9 stroke-[1.25] text-accent-300" />
                  <span className="relative font-mono text-[10px] tracking-[.18em] text-white/60">AREA {visual.number}</span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-heading text-lg font-semibold leading-tight text-navy-950">{cat.name}</p>
                  <p className="mt-2 text-xs leading-relaxed text-navy-500">{visual.detail}</p>
                  <div className="mt-auto flex items-center justify-between pt-6">
                    <span className="text-[10px] uppercase tracking-[.14em] text-navy-400">{cat.courses.length} courses</span>
                    <span className="flex size-8 items-center justify-center border border-navy-200 text-navy-700 transition-all group-hover:border-accent-500 group-hover:bg-accent-300 group-hover:text-navy-975"><ArrowUpRight aria-hidden className="size-4" /></span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </Section>

      <Section id="course-catalogue">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-28">
              <p className="kicker text-accent-600">The course directory</p>
              <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-navy-950">Find the subject that moves you forward.</h2>
              <p className="mt-4 text-sm leading-relaxed text-navy-600">Browse by area, compare the focus of each course and open a detailed curriculum.</p>
              <nav aria-label="Course categories" className="mt-8 border-t border-navy-200 pt-5">
                <ul className="space-y-1">
                  {coursesByCategory.map((cat, i) => (
                    <li key={cat.id}><a href={`#${cat.id}`} className="group flex items-center justify-between gap-3 py-2 text-sm text-navy-700 transition-colors hover:text-accent-600"><span>{cat.name}</span><span className="font-mono text-[10px] text-navy-400">{String(i+1).padStart(2,"0")}</span></a></li>
                  ))}
                </ul>
              </nav>
              <InfoNote className="mt-8">Course details are indicative. Contact E-School to confirm current batches, prerequisites, duration and fees.</InfoNote>
            </div>
          </aside>

          <div className="lg:col-span-8 lg:col-start-5">
            {coursesByCategory.map((cat, ci) => {
              const visual = categoryVisuals[ci];
              const Icon = visual.icon;
              return (
                <section key={cat.id} id={cat.id} className={ci > 0 ? "mt-16 scroll-mt-28" : "scroll-mt-28"}>
                  <Reveal>
                    <div className="flex items-start gap-4 border-b-2 border-navy-900 pb-5 sm:items-end sm:justify-between">
                      <div className="flex items-start gap-4">
                        <div className="flex size-12 shrink-0 items-center justify-center bg-navy-950 text-accent-300"><Icon aria-hidden className="size-5" /></div>
                        <div><p className="kicker text-accent-600">Learning area / {String(ci+1).padStart(2,"0")}</p><h2 className="mt-2 font-heading text-2xl font-semibold tracking-[-.03em] text-navy-950 sm:text-3xl">{cat.name}</h2></div>
                      </div>
                      <span className="shrink-0 pt-2 font-mono text-[10px] uppercase tracking-[.14em] text-navy-400">{String(cat.courses.length).padStart(2,"0")} courses</span>
                    </div>
                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-navy-600">{cat.blurb}</p>
                  </Reveal>
                  <div className="mt-4">
                    {cat.courses.map((course, i) => (
                      <Reveal key={course.slug} delay={.035*i}>
                        <Link href={`/academics/${course.slug}`} className="group grid gap-3 border-b border-navy-200/80 py-5 transition-colors hover:border-accent-500 sm:grid-cols-[2.5rem_1fr_auto] sm:items-center sm:gap-5">
                          <span className="font-mono text-xs tabular-nums text-navy-400">{String(i+1).padStart(2,"0")}</span>
                          <div><h3 className="font-heading text-lg font-semibold tracking-[-.02em] text-navy-950 transition-colors group-hover:text-accent-700 sm:text-xl">{course.title}</h3><p className="mt-1 text-sm leading-relaxed text-navy-500">{course.tagline}</p></div>
                          <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[.14em] text-accent-700 sm:justify-self-end">View course <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></span>
                        </Link>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="kicker text-accent-600">A practical learning approach</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-navy-950 sm:text-4xl">Knowledge becomes useful when you put it to work.</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-600">The exact teaching format and project work can vary by course. The aim is to move from understanding a concept to using it with confidence.</p>
          </div>
          <div className="border-y border-navy-300">
            {learningSteps.map((step) => (
              <Reveal key={step.number}>
                <article className="grid gap-3 border-b border-navy-300 py-6 last:border-0 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7">
                  <p className="font-mono text-xs font-semibold tabular-nums text-accent-700">{step.number}</p>
                  <div><h3 className="font-heading text-xl font-semibold text-navy-950">{step.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{step.text}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Course guidance"
        title="A good place to start is a conversation."
        lead="Tell the team what you already know, what you want to learn and what you hope to work towards. E-School can help you understand which technical programme to explore."
        primaryCta={{ label: "Discuss a course", href: "/contact" }}
        secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
