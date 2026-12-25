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


function ProgrammeArtwork({ slug }: { slug: string }) {
  const isFundamentals = slug === "ai-fundamentals";
  const isCoding = slug === "ai-for-coding";
  const isResearch = slug === "ai-for-research";
  const isDesign = slug === "ai-for-design";
  const isVideo = slug === "ai-for-video-and-content-creation";

  return (
    <div aria-hidden="true" className="relative aspect-[16/9] overflow-hidden border border-white/10 bg-[#111c28] p-4 sm:p-5">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.045) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      {isFundamentals && (
        <div className="relative flex h-full items-center justify-center">
          <div className="relative flex aspect-square h-[82%] items-center justify-center rounded-full border border-lime-300/30">
            <div className="absolute inset-[13%] rounded-full border border-lime-300/35" />
            <div className="absolute inset-[27%] rounded-full border border-lime-300/50" />
            <div className="absolute inset-[40%] rounded-full bg-lime-300/15 shadow-[0_0_55px_rgba(190,242,100,.18)]" />
            <span className="relative font-heading text-2xl font-semibold tracking-tight text-lime-200">AI</span>
            <span className="absolute -right-8 top-[18%] h-2 w-2 rounded-full bg-lime-300" />
            <span className="absolute -left-5 bottom-[22%] h-1.5 w-1.5 rounded-full bg-ivory-100/70" />
          </div>
          <span className="absolute bottom-2 right-2 text-[0.55rem] uppercase tracking-[0.18em] text-navy-400">Understand the system</span>
        </div>
      )}
      {isCoding && (
        <div className="relative mx-auto flex h-full max-w-[430px] items-center">
          <div className="w-full border border-white/15 bg-[#0b141e]/90 p-3 shadow-xl sm:p-4">
            <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex gap-1.5"><i className="size-1.5 rounded-full bg-white/25" /><i className="size-1.5 rounded-full bg-white/25" /><i className="size-1.5 rounded-full bg-white/25" /></div>
              <span className="text-[0.52rem] uppercase tracking-[0.16em] text-navy-500">Build / test / refine</span>
            </div>
            <div className="space-y-2 font-mono text-[0.58rem] sm:text-[0.68rem]">
              <div className="flex gap-3"><span className="text-navy-600">01</span><span className="text-lime-300">const</span><span className="text-ivory-100">idea = <span className="text-[#d6b98b]">"make it work"</span>;</span></div>
              <div className="flex gap-3"><span className="text-navy-600">02</span><span className="pl-4 text-sky-300">askForHelp</span><span className="text-ivory-100">(idea);</span></div>
              <div className="flex gap-3"><span className="text-navy-600">03</span><span className="text-navy-400">// inspect every line</span></div>
              <div className="mt-2 h-1.5 w-[78%] bg-lime-300/60" /><div className="h-1.5 w-[54%] bg-sky-300/40" /><div className="h-1.5 w-[66%] bg-white/15" />
            </div>
          </div>
        </div>
      )}
      {isResearch && (
        <div className="relative flex h-full items-center justify-center gap-3 sm:gap-5">
          <div className="w-[27%] rotate-[-7deg] border border-white/15 bg-[#f1eee4] p-2 text-navy-900 shadow-lg sm:p-3">
            <div className="h-1 w-1/3 bg-lime-700" /><div className="mt-3 h-1 w-full bg-navy-300" /><div className="mt-1.5 h-1 w-4/5 bg-navy-200" /><div className="mt-1.5 h-1 w-full bg-navy-200" /><div className="mt-4 h-7 border-l-2 border-lime-700 bg-lime-700/10" />
          </div>
          <div className="z-10 w-[30%] border border-lime-300/40 bg-[#e9e6da] p-2 text-navy-900 shadow-2xl sm:p-3">
            <span className="text-[0.5rem] uppercase tracking-widest text-lime-800">Evidence</span><div className="mt-3 h-1.5 w-full bg-navy-700" /><div className="mt-2 h-1 w-4/5 bg-navy-300" /><div className="mt-1.5 h-1 w-full bg-navy-200" /><div className="mt-4 flex gap-1"><i className="h-5 flex-1 bg-lime-700/70" /><i className="h-5 flex-1 bg-navy-300" /><i className="h-5 flex-1 bg-navy-200" /></div>
          </div>
          <div className="w-[27%] rotate-[7deg] border border-white/15 bg-[#f1eee4] p-2 text-navy-900 shadow-lg sm:p-3">
            <div className="h-1 w-1/2 bg-navy-500" /><div className="mt-3 h-1 w-full bg-navy-200" /><div className="mt-1.5 h-1 w-3/4 bg-navy-200" /><div className="mt-1.5 h-1 w-full bg-navy-200" /><div className="mt-4 h-7 border border-navy-200" />
          </div>
          <span className="absolute bottom-1 right-1 text-[0.55rem] uppercase tracking-[0.18em] text-navy-400">Question → evidence → insight</span>
        </div>
      )}
      {isDesign && (
        <div className="relative flex h-full items-center justify-center gap-3 sm:gap-4">
          <div className="w-[43%] border border-white/15 bg-[#f1eee4] p-2 sm:p-3">
            <div className="flex items-center justify-between"><span className="text-[0.5rem] uppercase tracking-widest text-navy-700">Direction 01</span><span className="size-2 rounded-full bg-lime-600" /></div>
            <div className="mt-3 grid grid-cols-2 gap-1.5"><div className="aspect-square bg-[#c4d0ad]" /><div className="aspect-square bg-[#d7a98d]" /><div className="aspect-square bg-[#263748]" /><div className="aspect-square bg-[#e3ddcd]" /></div>
            <div className="mt-2 h-1 w-3/4 bg-navy-300" />
          </div>
          <div className="w-[35%]">
            <div className="font-heading text-2xl font-semibold leading-none tracking-tight text-ivory-100 sm:text-3xl">Make<br />a point.</div>
            <div className="mt-3 h-px w-full bg-lime-300/70" /><p className="mt-2 text-[0.52rem] uppercase tracking-[0.16em] text-navy-400">Concept · Compose · Refine</p>
            <div className="mt-4 flex gap-1"><i className="size-4 rounded-full bg-[#c4d0ad]" /><i className="size-4 rounded-full bg-[#d7a98d]" /><i className="size-4 rounded-full bg-[#263748]" /><i className="size-4 rounded-full bg-[#e3ddcd]" /></div>
          </div>
        </div>
      )}
      {isVideo && (
        <div className="relative flex h-full flex-col justify-center">
          <div className="mx-auto flex aspect-video w-[58%] items-center justify-center border border-white/20 bg-[#263747]">
            <div className="flex size-9 items-center justify-center rounded-full border border-lime-300/70 text-lime-200"><span className="ml-0.5 border-y-[6px] border-l-[9px] border-y-transparent border-l-current" /></div>
          </div>
          <div className="mx-auto mt-3 w-[78%] space-y-1.5">
            <div className="flex h-2 gap-1"><i className="w-[27%] bg-lime-300/70" /><i className="w-[42%] bg-sky-300/50" /><i className="flex-1 bg-white/20" /></div>
            <div className="flex h-2 gap-1"><i className="w-[18%] bg-white/20" /><i className="w-[34%] bg-lime-300/35" /><i className="flex-1 bg-sky-300/35" /></div>
          </div>
          <span className="absolute bottom-0 right-0 text-[0.55rem] uppercase tracking-[0.18em] text-navy-400">Story / sequence / finish</span>
        </div>
      )}
      {!isFundamentals && !isCoding && !isResearch && !isDesign && !isVideo && (
        <div className="relative flex h-full items-center justify-center">
          <div className="grid w-[78%] grid-cols-3 items-center gap-2">
            <div className="border border-white/15 bg-white/[0.04] p-2 text-center"><span className="block text-[0.5rem] uppercase tracking-widest text-navy-400">Input</span><span className="mt-2 block h-1 bg-sky-300/60" /></div>
            <div className="border border-lime-300/40 bg-lime-300/[0.08] p-2 text-center"><span className="block text-[0.5rem] uppercase tracking-widest text-lime-300">Agent</span><span className="mt-2 block h-1 bg-lime-300/70" /></div>
            <div className="border border-white/15 bg-white/[0.04] p-2 text-center"><span className="block text-[0.5rem] uppercase tracking-widest text-navy-400">Action</span><span className="mt-2 block h-1 bg-sky-300/60" /></div>
          </div>
          <div className="absolute left-[24%] right-[24%] top-1/2 h-px bg-lime-300/40" />
          <span className="absolute bottom-1 right-1 text-[0.55rem] uppercase tracking-[0.18em] text-navy-400">Connect tools into a workflow</span>
        </div>
      )}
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
        <div className="grid gap-8 border-b border-white/15 pb-9 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker text-lime-400">Choose your starting point <span className="ml-2 text-navy-500">/ 01—06</span></p>
              <h2 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ivory-50 sm:text-5xl lg:text-6xl">
                Six ways to put<br /><span className="text-lime-400">AI into practice.</span>
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Reveal delay={0.1}>
              <p className="max-w-md text-base leading-relaxed text-navy-300">
                Start with the area that interests you. Each programme connects AI knowledge to a different kind of practical work—from understanding the tools to creating and building with them.
              </p>
              <div className="mt-5 flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.16em] text-navy-500">
                <span className="h-px w-8 bg-lime-400/70" /> Six proposed learning programmes
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {aiCourses.map((course, i) => (
            <Reveal key={course.slug} delay={0.04 * i}>
              <Link href={`/ai-academy/${course.slug}`} className="group flex h-full flex-col border border-white/12 bg-[#172330] p-3 transition-colors duration-300 hover:border-lime-300/50 hover:bg-[#1d2b38] sm:p-4">
                <ProgrammeArtwork slug={course.slug} />
                <div className="flex flex-1 flex-col px-2 pb-3 pt-5 sm:px-3 sm:pb-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-heading text-xs font-semibold tracking-[0.16em] text-lime-400">{course.number} <span className="text-navy-500">/ 06</span></span>
                    <span className="text-[0.58rem] uppercase tracking-[0.15em] text-navy-500">Programme</span>
                  </div>
                  <h3 className="mt-4 min-h-[3.4rem] font-heading text-xl font-semibold leading-tight tracking-tight text-ivory-50 transition-colors group-hover:text-lime-200 sm:text-[1.35rem]">{course.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-300">{course.tagline}</p>
                  <div className="mt-5 flex flex-1 items-end justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-[0.62rem] uppercase tracking-[0.14em] text-navy-500">Explore programme</span>
                    <span className="flex size-9 items-center justify-center border border-white/20 text-lime-300 transition-all group-hover:border-lime-300 group-hover:bg-lime-300 group-hover:text-navy-975"><ArrowUpRight aria-hidden className="size-4" /></span>
                  </div>
                </div>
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
