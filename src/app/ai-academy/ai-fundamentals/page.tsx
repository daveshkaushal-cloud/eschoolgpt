import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { InfoNote } from "@/components/ui/InfoNote";
import { getAiCourse } from "@/data/ai-courses";
import { pageMetadata } from "@/lib/seo";

const course = getAiCourse("ai-fundamentals")!;

export const metadata = pageMetadata({
  title: "AI Fundamentals — E-School AI Academy, Bareilly",
  description: course.summary,
  path: "/ai-academy/ai-fundamentals",
  keywords: ["AI fundamentals", "AI course Bareilly", "E-School AI Academy"],
});

const principles = [
  { number: "01", title: "Understand before using", text: "Build a clear mental model of what AI systems do, how they respond and why their answers need evaluation." },
  { number: "02", title: "Ask with intention", text: "Learn to give useful instructions, context and examples — then improve the result through iteration." },
  { number: "03", title: "Check the result", text: "Develop habits for verifying claims, spotting weak outputs and protecting personal or confidential information." },
];

function AiThinkingVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[390px] border border-white/15 bg-[#172330] p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <span className="text-[0.62rem] uppercase tracking-[0.18em] text-navy-300">A simple AI interaction</span>
        <span className="size-2 rounded-full bg-lime-400" />
      </div>
      <div className="relative py-5">
        <div className="absolute bottom-8 left-[1.05rem] top-8 w-px bg-gradient-to-b from-lime-400/80 via-lime-400/40 to-lime-400/10" />
        {[
          { n: "01", label: "Human input", detail: "A question, task and useful context", accent: "border-lime-400/60" },
          { n: "02", label: "AI processes patterns", detail: "The model generates a likely response", accent: "border-white/20" },
          { n: "03", label: "Generated output", detail: "Text, ideas, code or another result", accent: "border-white/20" },
          { n: "04", label: "Human judgement", detail: "Check, refine and decide what happens next", accent: "border-lime-400/60" },
        ].map((step, i) => (
          <div key={step.n} className="relative flex gap-4 pb-5 last:pb-0">
            <span className={`relative z-10 flex size-[2.15rem] shrink-0 items-center justify-center border bg-[#172330] font-heading text-[0.65rem] font-semibold ${step.accent} ${i === 0 || i === 3 ? "text-lime-300" : "text-navy-300"}`}>{step.n}</span>
            <div className="min-w-0 pt-0.5">
              <p className="font-heading text-sm font-semibold text-ivory-50">{step.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-navy-300">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-4">
        <span className="text-[0.62rem] uppercase tracking-[0.14em] text-navy-400">People stay in control</span>
        <span className="font-heading text-xs font-semibold text-lime-300">Think · Check · Decide</span>
      </div>
    </div>
  );
}

export default function AiFundamentalsPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <Container className="relative pb-16 pt-9 md:pb-24 md:pt-12">
          <Breadcrumbs tone="dark" items={[
            { label: "Home", href: "/" },
            { label: "AI Academy", href: "/ai-academy" },
            { label: "AI Fundamentals" },
          ]} />
          <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-sm font-semibold tracking-[0.16em] text-lime-400">01 / 06</span>
                  <span className="h-px w-10 bg-lime-400/70" />
                  <span className="kicker text-navy-300">E-School AI Academy · Foundation programme</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-7 max-w-4xl font-heading text-[3.2rem] font-semibold leading-[0.98] tracking-[-0.045em] text-ivory-50 sm:text-6xl lg:text-[5.4rem]">
                  AI Fundamentals<span className="text-lime-400">.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-7 max-w-2xl text-xl leading-relaxed text-navy-200">
                  Understand what modern AI actually is — and learn to use it with judgement.
                </p>
              </Reveal>
              <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
                <Button href="/contact" variant="lime" size="lg" withArrow>Enquire about this programme</Button>
                <Button href="/ai-academy" variant="onDark" size="lg">All AI programmes</Button>
              </Reveal>
            </div>
            <div className="lg:col-span-4">
              <Reveal delay={0.16}>
                <AiThinkingVisual />
                <div className="mt-4 flex flex-wrap gap-2">
                  <Tag tone="dark">Concept-first</Tag>
                  <Tag tone="dark">Tool-agnostic</Tag>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="mt-16 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">The focus</p><p className="mt-2 text-sm text-ivory-100">Understand AI systems</p></div>
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">The method</p><p className="mt-2 text-sm text-ivory-100">Guided, practical exercises</p></div>
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">The outcome</p><p className="mt-2 text-sm text-ivory-100">Confident, responsible use</p></div>
          </div>
        </Container>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">01 / Programme perspective</p>
              <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy-950 sm:text-4xl">
                Before you build with AI, understand what you are working with.
              </h2>
            </Reveal>
          </div>
          <div className="space-y-5 lg:col-span-7">
            {course.overview.map((paragraph, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <p className="text-lg leading-relaxed text-navy-700">{paragraph}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">The idea behind the fundamentals</p>
              <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-navy-950 sm:text-4xl">
                AI can generate an answer. Understanding tells you what to do with it.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-navy-600">
                Students begin by seeing the relationship between a human instruction, an AI-generated response and the judgement needed to use that response responsibly.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-3">
                <div className="bg-ivory-50 p-6">
                  <p className="font-heading text-3xl font-semibold text-lime-700">01</p>
                  <h3 className="mt-8 font-heading text-lg font-semibold text-navy-950">Ask</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">Set a clear task and provide context.</p>
                </div>
                <div className="bg-ivory-50 p-6">
                  <p className="font-heading text-3xl font-semibold text-lime-700">02</p>
                  <h3 className="mt-8 font-heading text-lg font-semibold text-navy-950">Evaluate</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">Review the answer, its limits and its sources.</p>
                </div>
                <div className="bg-ivory-50 p-6">
                  <p className="font-heading text-3xl font-semibold text-lime-700">03</p>
                  <h3 className="mt-8 font-heading text-lg font-semibold text-navy-950">Apply</h3>
                  <p className="mt-2 text-sm leading-relaxed text-navy-600">Improve it and make a considered decision.</p>
                </div>
              </div>
              <p className="mt-3 text-[0.65rem] uppercase tracking-[0.14em] text-navy-400">A repeatable habit for working with AI</p>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="navyDeep">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker text-lime-400">The learning approach</p>
              <h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-tight text-ivory-50 sm:text-4xl">
                Three habits that make AI useful.
              </h2>
            </Reveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-300 lg:col-span-5 lg:justify-self-end">
            This foundation programme puts understanding and judgement ahead of chasing the latest tool.
          </p>
        </div>
        <div className="mt-12 grid gap-px border border-white/15 bg-white/15 md:grid-cols-3">
          {principles.map((item, i) => (
            <Reveal key={item.number} delay={0.05 * i}>
              <article className="flex h-full min-h-[250px] flex-col bg-[#172330] p-7 md:p-8">
                <span className="font-heading text-sm tracking-[0.14em] text-lime-400">{item.number}</span>
                <h3 className="mt-auto pt-12 font-heading text-2xl font-semibold text-ivory-50">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-300">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">02 / Capabilities</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">
                What you will learn.
              </h2>
              <p className="mt-5 max-w-md text-base leading-relaxed text-navy-600">
                A practical foundation in the systems, habits and responsibilities behind everyday AI use.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="mt-8 border-l-2 border-lime-500 pl-5">
              <p className="font-heading text-lg font-semibold text-navy-900">The aim is not to memorise tools.</p>
              <p className="mt-2 text-sm leading-relaxed text-navy-600">It is to understand how to choose, question and evaluate them.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="border-y border-navy-200">
              {course.whatYouLearn.map((item, i) => (
                <Reveal key={item} delay={0.035 * i}>
                  <div className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-navy-200 py-5 last:border-b-0">
                    <span className="font-heading text-sm text-lime-700">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-base leading-relaxed text-navy-800">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">03 / Guided practice</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">
                Learn it. Test it. Explain it.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-navy-600">
                The programme pairs concepts with exercises so students practise evaluating AI output, not simply accepting it.
              </p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="space-y-0 border-t border-navy-200">
              {course.practice.map((item, i) => (
                <Reveal key={item} delay={0.05 * i}>
                  <div className="flex gap-5 border-b border-navy-200 py-6">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center border border-lime-600/40 text-xs font-semibold text-lime-700">{String(i + 1).padStart(2, "0")}</span>
                    <p className="pt-1 text-base leading-relaxed text-navy-700">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-400">04 / Programme details</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-ivory-50 sm:text-4xl">A foundation for every next step.</h2>
              <p className="mt-5 text-base leading-relaxed text-navy-300">AI Fundamentals is designed as the entry point to the Academy's wider set of practical learning areas.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <div className="border border-white/15 p-7 md:p-9">
              <div className="flex items-start gap-4">
                <Compass aria-hidden className="mt-1 size-5 shrink-0 text-lime-400" />
                <div>
                  <h3 className="font-heading text-xl font-semibold text-ivory-50">Who this may suit</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy-300">{course.suitedTo}</p>
                </div>
              </div>
              <div className="mt-7 border-t border-white/15 pt-7">
                <h3 className="font-heading text-lg font-semibold text-ivory-50">Tools and environments</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {course.tools.map((tool) => <Tag key={tool} tone="dark">{tool}</Tag>)}
                </div>
              </div>
              <div className="mt-7 border-t border-white/15 pt-7">
                <div className="flex items-start gap-3">
                  <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-lime-400" />
                  <div>
                    <h3 className="font-heading text-base font-semibold text-ivory-50">Responsible use is part of the foundation</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-300">Students are introduced to verification, data privacy and the limits of AI-generated information as part of learning to use these systems well.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <InfoNote toneDark className="mt-8" title="Programme information">
          This is a proposed programme outline. Final curriculum, tools, schedules, fees, duration, certification and enrolment availability must be confirmed by E-School management.
        </InfoNote>
      </Section>

      <Section>
        <div className="flex flex-col gap-6 border-y border-navy-200 py-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="kicker text-lime-700">Continue exploring</p>
            <h2 className="mt-3 font-heading text-2xl font-semibold text-navy-950">Where would you like to go next?</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/ai-academy/ai-for-coding" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-lime-700">AI for Coding <ArrowRight aria-hidden className="size-4" /></Link>
            <Link href="/ai-academy" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-lime-700">All programmes <ArrowRight aria-hidden className="size-4" /></Link>
          </div>
        </div>
      </Section>

      <CTASection
        lime
        kicker="E-School AI Academy · Programme 01"
        title="Start with a stronger understanding of AI."
        lead="Ask the E-School team about the current status and structure of AI Fundamentals."
        primaryCta={{ label: "Enquire about AI Fundamentals", href: "/contact" }}
        secondaryCta={{ label: "Explore the AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
