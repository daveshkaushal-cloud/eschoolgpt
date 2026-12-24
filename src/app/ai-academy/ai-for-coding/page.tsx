import Link from "next/link";
import { ArrowRight, Braces, Bug, Check, Code2, GitBranch, ShieldCheck, Terminal, WandSparkles } from "lucide-react";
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

const course = getAiCourse("ai-for-coding")!;

export const metadata = pageMetadata({
  title: "AI for Coding — E-School AI Academy, Bareilly",
  description: course.summary,
  path: "/ai-academy/ai-for-coding",
  keywords: ["AI for coding", "AI coding course Bareilly", "AI programming", "E-School AI Academy"],
});

const workflow = [
  { icon: WandSparkles, step: "01", title: "Describe", text: "Explain the feature, context and constraints." },
  { icon: Braces, step: "02", title: "Generate", text: "Use an assistant to explore and draft an approach." },
  { icon: Bug, step: "03", title: "Debug", text: "Investigate errors and improve the implementation." },
  { icon: ShieldCheck, step: "04", title: "Review", text: "Test, inspect and take responsibility for the code." },
];

function CodeWorkbenchVisual() {
  return (
    <div className="overflow-hidden border border-white/15 bg-[#101923] shadow-2xl shadow-black/20">
      <div className="flex items-center justify-between border-b border-white/10 bg-[#172330] px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#e58b7b]" />
          <span className="size-2 rounded-full bg-[#e4c47b]" />
          <span className="size-2 rounded-full bg-[#8ebc8b]" />
          <span className="ml-3 text-[0.65rem] tracking-wide text-navy-300">feature.js</span>
        </div>
        <span className="flex items-center gap-2 text-[0.62rem] uppercase tracking-[0.14em] text-lime-300"><span className="size-1.5 rounded-full bg-lime-400" /> AI pair session</span>
      </div>
      <div className="grid sm:grid-cols-[1fr_0.82fr]">
        <div className="p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-2 text-xs text-navy-400"><Terminal className="size-3.5" /> Your editor</div>
          <div className="space-y-2 font-mono text-[0.7rem] leading-relaxed sm:text-xs">
            <p><span className="text-navy-500">01</span> <span className="text-[#c792ea]">function</span> <span className="text-[#82aaff]">calculateTotal</span><span className="text-ivory-100">(items) {"{"}</span></p>
            <p><span className="text-navy-500">02</span> <span className="pl-4 text-[#c792ea]">return</span> <span className="text-ivory-100">items.</span><span className="text-[#82aaff]">reduce</span><span className="text-ivory-100">((sum, item) =&gt;</span></p>
            <p><span className="text-navy-500">03</span> <span className="pl-8 text-ivory-100">sum + item.price, </span><span className="text-[#f78c6c]">0</span><span className="text-ivory-100">);</span></p>
            <p><span className="text-navy-500">04</span> <span className="text-ivory-100">{"}"}</span></p>
            <p className="pt-3 text-[0.62rem] text-navy-500">// Example snippet for learning purposes</p>
          </div>
          <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-4 text-[0.65rem] text-navy-400"><GitBranch className="size-3.5" /> Review changes before committing</div>
        </div>
        <div className="border-t border-white/10 bg-[#1b2a36] p-5 sm:border-l sm:border-t-0 sm:p-6">
          <div className="flex items-center gap-2 text-xs text-lime-300"><WandSparkles className="size-3.5" /> AI assistant</div>
          <p className="mt-5 text-sm font-medium leading-relaxed text-ivory-100">“Can you explain this function and suggest an edge-case test?”</p>
          <div className="mt-5 border-l border-lime-400/60 pl-3">
            <p className="text-xs leading-relaxed text-navy-200">It adds each item's price. Consider what should happen if an item has no price or the list is empty.</p>
          </div>
          <div className="mt-6 flex items-center gap-2 text-[0.65rem] text-lime-300"><Check className="size-3.5" /> Human reviews the suggestion</div>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#172330] px-5 py-3 text-[0.6rem] uppercase tracking-[0.14em] text-navy-400">
        <span>Illustrative learning interface</span><span>Generate · Understand · Verify</span>
      </div>
    </div>
  );
}

export default function AiForCodingPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <Container className="relative pb-16 pt-9 md:pb-24 md:pt-12">
          <Breadcrumbs tone="dark" items={[
            { label: "Home", href: "/" },
            { label: "AI Academy", href: "/ai-academy" },
            { label: "AI for Coding" },
          ]} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="font-heading text-sm font-semibold tracking-[0.16em] text-lime-400">02 / 06</span>
                  <span className="h-px w-10 bg-lime-400/70" />
                  <span className="kicker text-navy-300">E-School AI Academy · Developer programme</span>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-7 max-w-3xl font-heading text-[3.3rem] font-semibold leading-[0.96] tracking-[-0.05em] text-ivory-50 sm:text-6xl lg:text-[5rem]">
                  AI for<br /><span className="text-lime-400">Coding.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-7 max-w-xl text-xl leading-relaxed text-navy-200">
                  AI as a programming partner — without letting it think for you.
                </p>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-navy-300">{course.summary}</p>
              </Reveal>
              <Reveal delay={0.2} className="mt-9 flex flex-wrap gap-3">
                <Button href="/contact" variant="lime" size="lg" withArrow>Enquire about this programme</Button>
                <Button href="/ai-academy" variant="onDark" size="lg">All AI programmes</Button>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal delay={0.12}><CodeWorkbenchVisual /></Reveal>
              <div className="mt-4 flex flex-wrap gap-2">
                <Tag tone="dark">AI pair-programming</Tag><Tag tone="dark">Debugging</Tag><Tag tone="dark">Code review</Tag>
              </div>
            </div>
          </div>
          <div className="mt-16 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">Use AI to</p><p className="mt-2 text-sm text-ivory-100">Explore and generate code</p></div>
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">Learn to</p><p className="mt-2 text-sm text-ivory-100">Debug and test with care</p></div>
            <div><p className="text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">Stay</p><p className="mt-2 text-sm text-ivory-100">Accountable for the result</p></div>
          </div>
        </Container>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="kicker text-lime-700">The new developer workflow</p>
              <h2 className="mt-5 max-w-lg font-heading text-3xl font-semibold leading-[1.1] tracking-tight text-navy-950 sm:text-4xl">Work alongside AI. Keep your engineering judgement.</h2>
              <p className="mt-5 text-base leading-relaxed text-navy-600">AI can help draft a function, explain unfamiliar code or suggest a fix. But a working application still depends on understanding, testing and decisions made by the developer.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2">
                <div className="bg-ivory-50 p-6 sm:p-7"><Code2 className="size-5 text-lime-700" /><h3 className="mt-7 font-heading text-xl font-semibold text-navy-950">AI accelerates</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">First drafts, explanations, test ideas and alternative approaches.</p></div>
                <div className="bg-navy-975 p-6 sm:p-7"><ShieldCheck className="size-5 text-lime-400" /><h3 className="mt-7 font-heading text-xl font-semibold text-ivory-50">You stay responsible</h3><p className="mt-2 text-sm leading-relaxed text-navy-300">Correctness, security, maintainability and the final decision.</p></div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker text-lime-700">From prompt to pull request</p>
              <h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">A workflow you can use on real projects.</h2>
            </Reveal>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-600 lg:col-span-5 lg:justify-self-end">See how AI assistance can fit into the stages of software development — while review and testing remain essential.</p>
        </div>
        <div className="mt-12 grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2 xl:grid-cols-4">
          {workflow.map((item, i) => (
            <Reveal key={item.step} delay={0.05 * i}>
              <article className="group flex h-full min-h-[230px] flex-col bg-ivory-50 p-6 transition-colors hover:bg-white md:p-7">
                <div className="flex items-center justify-between"><span className="font-heading text-sm text-lime-700">{item.step}</span><item.icon className="size-5 text-navy-500 transition-colors group-hover:text-lime-700" /></div>
                <h3 className="mt-auto pt-12 font-heading text-2xl font-semibold text-navy-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy-600">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="navyDeep">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Reveal>
              <p className="kicker text-lime-400">01 / Skills and capabilities</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-ivory-50 sm:text-4xl">What you will learn.</h2>
              <p className="mt-5 text-base leading-relaxed text-navy-300">Go beyond asking AI to write code. Learn how to use it at different stages of building software — and how to judge the results.</p>
              <div className="mt-8 border-l-2 border-lime-400 pl-5"><p className="font-heading text-lg font-semibold text-ivory-50">Become a better problem-solver, not just a faster typist.</p></div>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <div className="grid gap-px border border-white/15 bg-white/15 sm:grid-cols-2">
              {[
                {icon:WandSparkles,title:"Prompt with purpose",desc:"Give coding assistants clear requirements, context and constraints."},
                {icon:Braces,title:"Understand generated code",desc:"Read, interpret and adapt suggested functions and components."},
                {icon:Bug,title:"Find and fix errors",desc:"Investigate bugs, understand error messages and explore fixes."},
                {icon:GitBranch,title:"Improve existing projects",desc:"Refactor, document and extend code while keeping changes controlled."},
                {icon:ShieldCheck,title:"Test and review",desc:"Check edge cases, security, correctness and maintainability."},
                {icon:Code2,title:"Build with confidence",desc:"Combine programming knowledge with AI assistance on practical tasks."},
              ].map((item,i)=>(
                <Reveal key={item.title} delay={0.04*i}>
                  <article className="group relative flex h-full min-h-[185px] flex-col bg-[#172330] p-6 transition-colors duration-300 hover:bg-[#223342] md:p-7">
                    <div className="flex items-center justify-between"><span className="font-heading text-xs tracking-[0.15em] text-lime-400">{String(i+1).padStart(2,"0")}</span><item.icon className="size-5 text-lime-300 transition-transform duration-300 group-hover:-translate-y-1" /></div>
                    <h3 className="mt-8 font-heading text-xl font-semibold text-ivory-50">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-navy-300">{item.desc}</p>
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-lime-400 transition-all duration-500 group-hover:w-full" />
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="kicker text-lime-700">02 / Hands-on practice</p>
              <h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">Learn by building, not by watching.</h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-navy-600">Work through practical developer situations where AI can help — from understanding a codebase to tracking down a bug and reviewing a change.</p>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Reveal delay={0.1}>
              <div className="border border-navy-200 bg-ivory-50 p-5 sm:p-6">
                <p className="text-[0.65rem] uppercase tracking-[0.16em] text-lime-700">Practice mindset</p>
                <div className="mt-4 flex items-center gap-2">
                  {["Try","Inspect","Improve"].map((word,i)=><div key={word} className="flex flex-1 items-center gap-2"><span className="flex size-8 items-center justify-center border border-lime-600/40 text-[0.65rem] font-semibold text-lime-700">{i+1}</span><span className="text-xs font-semibold text-navy-800">{word}</span></div>)}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {course.practice.map((item,i)=>(
            <Reveal key={item} delay={0.05*i}>
              <article className="group flex h-full min-h-[150px] gap-5 border-t border-navy-200 py-6 transition-colors hover:border-lime-600">
                <span className="font-heading text-3xl font-semibold tracking-tight text-lime-700/70">{String(i+1).padStart(2,"0")}</span>
                <div className="min-w-0"><p className="text-base leading-relaxed text-navy-800">{item}</p><span className="mt-5 inline-block h-px w-8 bg-navy-300 transition-all duration-300 group-hover:w-16 group-hover:bg-lime-600" /></div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="navy">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5"><Reveal><p className="kicker text-lime-400">03 / Who it is for</p><h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-ivory-50 sm:text-4xl">For curious coders and working developers.</h2><p className="mt-5 text-base leading-relaxed text-navy-300">{course.suitedTo}</p></Reveal></div>
          <div className="lg:col-span-7">
            <div className="border border-white/15 p-7 md:p-9">
              <h3 className="font-heading text-xl font-semibold text-ivory-50">Tools and environments</h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-300">The programme explores categories of developer tools. Specific products and versions can be confirmed by the Academy before enrolment.</p>
              <div className="mt-5 flex flex-wrap gap-2">{course.tools.map(tool => <Tag key={tool} tone="dark">{tool}</Tag>)}</div>
              <div className="mt-8 border-t border-white/15 pt-7"><div className="flex gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime-400" /><div><h4 className="font-semibold text-ivory-50">Understand every line you ship.</h4><p className="mt-2 text-sm leading-relaxed text-navy-300">Generated code should be reviewed for correctness, security and maintainability before it is used in a real project.</p></div></div></div>
            </div>
          </div>
        </div>
        <InfoNote toneDark className="mt-8" title="Programme information">This is a proposed programme outline. Final curriculum, tools, schedules, fees, duration, certification and enrolment availability must be confirmed by E-School management.</InfoNote>
      </Section>

      <Section>
        <div className="flex flex-col gap-6 border-y border-navy-200 py-8 md:flex-row md:items-center md:justify-between">
          <div><p className="kicker text-lime-700">Continue exploring</p><h2 className="mt-3 font-heading text-2xl font-semibold text-navy-950">Build on your AI skills.</h2></div>
          <div className="flex flex-wrap gap-5"><Link href="/ai-academy/ai-for-research" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-lime-700">AI for Research <ArrowRight className="size-4" /></Link><Link href="/ai-academy" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800 hover:text-lime-700">All programmes <ArrowRight className="size-4" /></Link></div>
        </div>
      </Section>
      <CTASection lime kicker="E-School AI Academy · Programme 02" title="Let AI assist your code. Keep your skills in control." lead="Ask the E-School team about the current structure and availability of AI for Coding." primaryCta={{ label: "Enquire about AI for Coding", href: "/contact" }} secondaryCta={{ label: "Explore the AI Academy", href: "/ai-academy" }} />
    </>
  );
}
