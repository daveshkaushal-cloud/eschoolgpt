import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight } from "lucide-react";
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

const capabilities = [
  { no: "01", title: "Build", detail: "Turn an idea into code, prototypes and working applications.", examples: "Coding · App building · Debugging" },
  { no: "02", title: "Investigate", detail: "Ask better questions, examine information and verify what you find.", examples: "Research · Analysis · Synthesis" },
  { no: "03", title: "Create", detail: "Shape visual and moving-image work with a clear creative point of view.", examples: "Design · Video · Content" },
  { no: "04", title: "Connect", detail: "Bring tools and repeatable tasks together into useful workflows.", examples: "Automation · Chatbots · Agents" },
];

function AcademyWorkflowVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[610px] border border-white/15 bg-[#111c28] p-4 shadow-2xl shadow-black/20 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.2em] text-navy-400">A practical way to work</p>
          <p className="mt-1 font-heading text-sm font-semibold text-ivory-100">From question to useful outcome</p>
        </div>
        <span className="border border-lime-400/40 px-2 py-1 text-[0.58rem] uppercase tracking-[0.16em] text-lime-300">Human-led</span>
      </div>
      <div className="relative mt-5 grid grid-cols-[1fr_34px_1fr] items-center gap-y-4 sm:grid-cols-[1fr_46px_1fr]">
        <div className="min-h-[112px] border border-white/10 bg-white/[0.035] p-4">
          <p className="text-[0.58rem] uppercase tracking-[0.16em] text-navy-400">01 / Start with intent</p>
          <p className="mt-3 font-heading text-lg font-semibold text-ivory-50">A real question</p>
          <p className="mt-1 text-xs leading-relaxed text-navy-400">What are we trying to solve?</p>
        </div>
        <div className="flex justify-center text-lime-400"><ArrowRight className="size-4" aria-hidden /></div>
        <div className="min-h-[112px] border border-lime-400/35 bg-lime-400/[0.07] p-4">
          <p className="text-[0.58rem] uppercase tracking-[0.16em] text-lime-300">02 / Work with AI</p>
          <p className="mt-3 font-heading text-lg font-semibold text-ivory-50">Explore options</p>
          <p className="mt-1 text-xs leading-relaxed text-navy-300">Generate, analyse, compare.</p>
        </div>
        <div className="col-span-3 flex justify-center py-1">
          <div className="h-7 w-px bg-gradient-to-b from-lime-400/70 to-white/15" />
        </div>
        <div className="min-h-[112px] border border-white/10 bg-white/[0.035] p-4">
          <p className="text-[0.58rem] uppercase tracking-[0.16em] text-navy-400">03 / Apply judgement</p>
          <p className="mt-3 font-heading text-lg font-semibold text-ivory-50">Check the work</p>
          <p className="mt-1 text-xs leading-relaxed text-navy-400">Test, refine, verify.</p>
        </div>
        <div className="flex justify-center text-lime-400"><ArrowRight className="size-4" aria-hidden /></div>
        <div className="min-h-[112px] border border-white/10 bg-white/[0.035] p-4">
          <p className="text-[0.58rem] uppercase tracking-[0.16em] text-navy-400">04 / Move forward</p>
          <p className="mt-3 font-heading text-lg font-semibold text-ivory-50">Useful outcome</p>
          <p className="mt-1 text-xs leading-relaxed text-navy-400">Something you can explain.</p>
        </div>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-[0.6rem] uppercase tracking-[0.16em] text-navy-500">Learn the method, not just the prompt</span>
        <span className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.16em] text-lime-300"><span className="size-1.5 rounded-full bg-lime-400" /> Applied learning</span>
      </div>
    </div>
  );
}

export default function AiAcademyPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <Container className="relative pt-9 pb-16 md:pt-12 md:pb-24">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI Academy" }]} tone="dark" />
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="kicker text-lime-400">E-School · A dedicated learning division</p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-6 max-w-3xl font-heading text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ivory-50 sm:text-6xl lg:text-[4.7rem]">
                  Learn to work<br />with <span className="text-lime-400">intelligence.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200 md:text-xl">
                  A dedicated AI learning division from E-School. Separate classes and dedicated teachers help students explore how AI can be applied to coding, research, design, content creation and automation.
                </p>
              </Reveal>
              <Reveal delay={0.22} className="mt-9 flex flex-wrap gap-3">
                <Button href="#programmes" variant="lime" size="lg" withArrow>Explore the programmes</Button>
                <Button href="/contact" variant="onDark" size="lg">Talk to the Academy</Button>
              </Reveal>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-5 text-[0.65rem] uppercase tracking-[0.15em] text-navy-400">
                <span>01 / Dedicated classes</span><span>02 / Practical learning</span><span>03 / Human judgement</span>
              </div>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.12}><AcademyWorkflowVisual /></Reveal>
              <p className="mt-3 text-right text-[0.62rem] uppercase tracking-[0.15em] text-navy-500">The E-School approach · Conceptual learning visual</p>
            </div>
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
        <div className="mt-14 border-y border-navy-200">
          {capabilities.map((item, i) => (
            <Reveal key={item.no} delay={0.04 * i}>
              <div className="grid gap-3 border-b border-navy-200 py-7 last:border-b-0 md:grid-cols-[70px_1.05fr_1.5fr_1fr] md:items-center md:gap-7 md:py-8">
                <span className="font-heading text-sm font-semibold tracking-[0.12em] text-lime-700">{item.no}</span>
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-navy-950">{item.title}</h3>
                <p className="max-w-lg text-sm leading-relaxed text-navy-600">{item.detail}</p>
                <p className="text-[0.65rem] uppercase leading-relaxed tracking-[0.12em] text-navy-400 md:text-right">{item.examples}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[0.65rem] uppercase tracking-[0.15em] text-navy-400">Four connected areas of applied AI learning</p>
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

        <div className="mt-8 border-t border-white/15">
          {aiCourses.map((course, i) => (
            <Reveal key={course.slug} delay={0.035 * i}>
              <Link href={`/ai-academy/${course.slug}`} className="group grid gap-4 border-b border-white/15 py-7 transition-colors hover:bg-white/[0.025] md:grid-cols-[72px_1.1fr_1.6fr_42px] md:items-center md:gap-7 md:py-8">
                <span className="font-heading text-sm font-semibold tracking-[0.14em] text-lime-400">{course.number}</span>
                <div>
                  <p className="text-[0.6rem] uppercase tracking-[0.15em] text-navy-500">AI Academy programme</p>
                  <h3 className="mt-2 font-heading text-xl font-semibold tracking-tight text-ivory-50 transition-colors group-hover:text-lime-200 md:text-2xl">{course.title}</h3>
                </div>
                <div>
                  <p className="max-w-2xl text-sm leading-relaxed text-navy-300">{course.tagline}</p>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-500">{course.summary}</p>
                </div>
                <span className="flex size-10 items-center justify-center border border-white/20 text-lime-300 transition-all group-hover:border-lime-400 group-hover:bg-lime-400 group-hover:text-navy-975"><ArrowUpRight aria-hidden className="size-5" /></span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-7">
          <InfoNote toneDark title="Programme information">
            These are proposed programme areas. Final curriculum, schedules, fees, duration, certification and enrolment availability must be confirmed by E-School management before publication.
          </InfoNote>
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
