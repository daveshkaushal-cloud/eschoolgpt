import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, Code2, FlaskConical, Palette, Video, Workflow } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/ui/CTASection";
import { aiCourses } from "@/data/ai-courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "E-School AI Academy — Practical AI Education in Bareilly",
  description:
    "Explore E-School AI Academy, a dedicated learning division with separate classes and teachers for practical AI across coding, research, design, content and automation.",
  path: "/ai-academy",
});

const disciplines = [
  { icon: Code2, number: "01", title: "Build with AI", text: "Use AI as a capable programming partner: understand generated code, debug it and make sound technical decisions." },
  { icon: FlaskConical, number: "02", title: "Research with AI", text: "Find, compare and organise information while checking sources and keeping your own judgement in the work." },
  { icon: Palette, number: "03", title: "Create with AI", text: "Explore visual ideas, design assets and creative workflows without losing sight of craft and direction." },
  { icon: Video, number: "04", title: "Produce with AI", text: "Bring research, scripting, editing and publishing together in more efficient content workflows." },
  { icon: Workflow, number: "05", title: "Automate with AI", text: "Connect tools and tasks, and understand how chatbots and agents can support real processes." },
];

export default function AiAcademyPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <Container className="relative pt-9 pb-16 md:pt-12 md:pb-24">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI Academy" }]} tone="dark" />
          <div className="mt-12 grid items-end gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="kicker text-lime-400">E-School · A dedicated learning division</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 max-w-4xl font-heading text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ivory-50 sm:text-6xl lg:text-[5.2rem]">
                  Learn to work<br />with <span className="text-lime-400">intelligence.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-200 md:text-xl">
                  A dedicated AI learning division from E-School. Separate classes and dedicated teachers help students explore how AI can be applied to coding, research, design, content creation and automation.
                </p>
              </Reveal>
              <Reveal delay={0.22} className="mt-9 flex flex-wrap gap-3">
                <Button href="#programmes" variant="lime" size="lg" withArrow>Explore the programmes</Button>
                <Button href="/contact" variant="onDark" size="lg">Talk to the Academy</Button>
              </Reveal>
            </div>
            <div className="lg:col-span-4 lg:pb-2">
              <Reveal delay={0.18}>
                <div className="border-l border-lime-400/50 pl-6">
                  <p className="font-heading text-5xl font-semibold tracking-tight text-lime-400">AI</p>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-navy-300">
                    Not a replacement for fundamentals. A new set of tools, methods and ways to solve problems.
                  </p>
                  <div className="mt-7 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-navy-400">
                    <span className="h-px w-8 bg-lime-400" /> The E-School approach
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="mt-16 grid gap-8 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div><p className="text-xs uppercase tracking-[0.15em] text-navy-400">01 / Structure</p><p className="mt-2 text-sm text-ivory-100">A separate AI education division</p></div>
            <div><p className="text-xs uppercase tracking-[0.15em] text-navy-400">02 / Teaching</p><p className="mt-2 text-sm text-ivory-100">Dedicated teachers and classes</p></div>
            <div><p className="text-xs uppercase tracking-[0.15em] text-navy-400">03 / Application</p><p className="mt-2 text-sm text-ivory-100">Practical use across different fields</p></div>
          </div>
        </Container>
      </header>

      <Section tone="ivoryAlt">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">A new kind of literacy</p>
              <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy-950 sm:text-4xl">
                AI is a toolset.<br />Knowing how to use it is a skill.
              </h2>
              <div className="mt-8 h-px w-16 bg-lime-600" />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-1">
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-relaxed text-navy-700">
                Artificial intelligence is moving into everyday work: writing and reviewing code, exploring ideas, analysing information, producing media and connecting digital tasks. The value is not simply knowing which tool to open. It is learning how to ask better questions, assess the result and decide what should happen next.
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-600">
                That is the focus of E-School AI Academy: practical learning with human judgement at the centre.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-px border border-navy-200 bg-navy-200 md:grid-cols-6">
          {disciplines.map((item, i) => (
            <Reveal key={item.number} delay={0.04 * i} className={i === 3 || i === 4 ? "md:col-span-3" : "md:col-span-2"}>
              <div className="group relative flex h-full min-h-[250px] flex-col bg-ivory-50 p-6 transition-colors duration-300 hover:bg-white md:min-h-[270px] md:p-7">
                <div className="flex items-start justify-between">
                  <span className="font-heading text-sm font-semibold tracking-[0.12em] text-lime-700">{item.number}<span className="text-navy-300"> / 05</span></span>
                  <item.icon aria-hidden className="size-5 text-navy-500 transition-colors group-hover:text-lime-700" />
                </div>
                <div className="mt-auto pt-12">
                  <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 md:text-[1.35rem]">{item.title}</h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-600">{item.text}</p>
                </div>
                <span aria-hidden className="absolute bottom-0 left-6 h-[2px] w-0 bg-lime-600 transition-all duration-300 group-hover:w-12 md:left-7" />
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 text-[0.68rem] uppercase tracking-[0.14em] text-navy-400">
          <span>Five practical areas of application</span>
          <span className="hidden sm:block">Learn · Apply · Evaluate</span>
        </div>
      </Section>

      <Section tone="navy" id="programmes" ariaLabel="AI Academy programmes">
        <div className="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="kicker text-lime-400">The programme catalogue <span className="ml-2 text-navy-500">/ 01—06</span></p>
              <h2 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ivory-50 sm:text-5xl lg:text-6xl">
                Six ways into<br /><span className="text-lime-400">practical AI.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Reveal delay={0.1}>
              <p className="max-w-sm text-base leading-relaxed text-navy-300">
                From understanding the tools to building useful systems. Explore a programme to see its learning focus, practice areas and who it may suit.
              </p>
              <p className="mt-5 text-[0.68rem] uppercase tracking-[0.16em] text-navy-500">Six proposed learning programmes</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 grid gap-px border border-white/15 bg-white/15 md:grid-cols-2">
          {aiCourses.map((course, i) => (
            <Reveal key={course.slug} delay={0.035 * i} className={i === 0 || i === 5 ? "md:col-span-2" : ""}>
              <Link
                href={`/ai-academy/${course.slug}`}
                className={`group relative flex h-full min-h-[270px] flex-col overflow-hidden p-7 transition-colors duration-300 md:p-9 ${i === 0 || i === 5 ? "bg-[#202d3a] md:min-h-[260px] md:flex-row md:items-end md:justify-between md:gap-12" : "bg-[#172330] hover:bg-[#202d3a]"}`}
              >
                <span aria-hidden className="pointer-events-none absolute -right-3 -top-12 font-heading text-[9rem] font-semibold leading-none tracking-[-0.08em] text-white/[0.035] md:text-[11rem]">
                  {course.number}
                </span>
                <div className={i === 0 || i === 5 ? "relative z-10 md:max-w-[42%]" : "relative z-10"}>
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-sm font-semibold tracking-[0.14em] text-lime-400">{course.number}</span>
                    <span className="h-px w-8 bg-lime-400/60" />
                    <span className="text-[0.65rem] uppercase tracking-[0.15em] text-navy-400">AI Academy programme</span>
                  </div>
                  <h3 className="mt-8 max-w-xl font-heading text-2xl font-semibold leading-tight tracking-tight text-ivory-50 transition-colors group-hover:text-lime-200 md:text-3xl">
                    {course.title}
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-navy-300">{course.tagline}</p>
                </div>
                <div className={i === 0 || i === 5 ? "relative z-10 mt-8 md:max-w-[42%]" : "relative z-10 mt-8"}>
                  <p className="max-w-xl text-sm leading-relaxed text-navy-300">{course.summary}</p>
                  <span className="mt-7 inline-flex items-center gap-3 border-b border-lime-400/50 pb-2 text-sm font-semibold text-lime-300">
                    Explore programme <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                </div>
                <span aria-hidden className="absolute bottom-0 left-0 h-[2px] w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
              </Link>
            </Reveal>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <InfoNote toneDark title="Programme information">
            These are proposed programme areas. Final curriculum, schedules, fees, duration, certification and enrolment availability must be confirmed by E-School management before publication.
          </InfoNote>
          <span className="shrink-0 text-[0.65rem] uppercase tracking-[0.15em] text-navy-500">Select a programme to continue ↗</span>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative aspect-[5/4] overflow-hidden border border-navy-200 bg-navy-900">
                <Image src="/images/ai-academy/ai-classroom.svg" alt="Placeholder for a real photograph of an E-School AI Academy classroom" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <span className="absolute bottom-4 left-4 bg-navy-975 px-3 py-2 text-[0.65rem] uppercase tracking-[0.14em] text-lime-300">Classroom photograph · Placeholder</span>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="kicker text-lime-700">How the Academy is organised</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">Its own classes.<br />Its own teaching focus.</h2>
              <p className="mt-6 text-base leading-relaxed text-navy-600">
                AI Academy is a distinct E-School division, not a renamed section of the existing technical course catalogue. Students who choose an AI programme learn in dedicated classes with dedicated teachers.
              </p>
              <p className="mt-4 text-base leading-relaxed text-navy-600">
                The emphasis is on understanding the tools, applying them to useful tasks and checking the quality of what they produce.
              </p>
              <div className="mt-8 border-l-2 border-lime-500 pl-5">
                <p className="font-heading text-lg font-semibold text-navy-900">Strong fundamentals. Useful tools. Human judgement.</p>
                <p className="mt-2 text-sm text-navy-600">The principles behind the learning experience.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading kicker="Part of E-School" title="Two learning divisions. One institute." lead="The AI Academy complements E-School's existing technical education; it does not replace or rename those programmes." />
          </div>
          <div className="grid gap-px bg-navy-200 sm:grid-cols-2 lg:col-span-7">
            <div className="bg-ivory-50 p-7 md:p-8">
              <p className="kicker text-navy-500">E-School Academics</p>
              <h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">Technical foundations</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-600">Programming, web and mobile development, computer science and cloud technologies.</p>
              <Link href="/academics" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-lime-700">Explore Academics <ArrowRight aria-hidden className="size-4" /></Link>
            </div>
            <div className="bg-navy-975 p-7 text-ivory-50 md:p-8">
              <p className="kicker text-lime-400">E-School AI Academy</p>
              <h3 className="mt-4 font-heading text-2xl font-semibold">Applied AI skills</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-300">AI for coding, research, design, content, automation and building AI-powered applications.</p>
              <a href="#programmes" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-lime-300 hover:text-lime-200">Explore AI programmes <ArrowDownRight aria-hidden className="size-4" /></a>
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        lime
        kicker="E-School AI Academy"
        title="Find the right place to begin."
        lead="Tell us what you want to learn or build with AI. The E-School team can share the latest programme and enrolment information."
        primaryCta={{ label: "Enquire About AI Academy", href: "/contact" }}
        secondaryCta={{ label: "Explore Technical Academics", href: "/academics" }}
      />
    </>
  );
}
