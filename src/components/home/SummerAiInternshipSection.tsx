import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    number: "01",
    title: "Think with intent",
    text: "Start with a clear question, understand the problem and learn where AI can genuinely help.",
    label: "Curiosity before prompts",
  },
  {
    number: "02",
    title: "Build with confidence",
    text: "Use AI as a working partner to explore ideas, test solutions and turn concepts into useful outcomes.",
    label: "Experiment, then improve",
  },
  {
    number: "03",
    title: "Create with purpose",
    text: "Bring human judgement to research, design and content—so the result has a point of view, not just an output.",
    label: "Human direction matters",
  },
];

export function SummerAiInternshipSection() {
  return (
    <Section tone="ivoryAlt" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full border border-navy-200/50" />
      <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-[17rem] rounded-full border border-navy-200/40" />
      <div className="relative">
        <div className="grid gap-8 border-b border-navy-200 pb-9 lg:grid-cols-[.9fr_1.1fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="kicker text-lime-700">A different way to learn technology</p>
            <h2 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-navy-900 sm:text-5xl lg:text-[3.65rem]">AI is a tool.<br />Knowing how to direct it is the <span className="text-lime-700">real skill.</span></h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xl text-base leading-[1.85] text-navy-600 sm:text-lg">At E-School, learning AI is not about collecting tools or copying prompts. It is about developing the judgement to ask better questions, make things and decide what good work looks like.</p>
            <p className="mt-5 text-[.65rem] font-bold uppercase tracking-[.18em] text-navy-400">The mindset behind practical AI learning</p>
          </Reveal>
        </div>
        <div className="grid gap-px bg-navy-200 sm:grid-cols-3">
          {principles.map((item, index) => (
            <Reveal key={item.number} delay={index * 0.07} className="h-full">
              <article className="flex h-full min-h-[220px] flex-col bg-ivory-100 p-6 sm:p-7 lg:p-8">
                <div className="flex items-center justify-between">
                  <span className="font-heading text-sm font-semibold tabular-nums text-lime-700">{item.number}</span>
                  <span className="h-px w-10 bg-lime-700/50" />
                </div>
                <h3 className="mt-9 font-heading text-xl font-semibold tracking-tight text-navy-900 sm:text-2xl">{item.title}</h3>
                <p className="mt-3 max-w-sm text-sm leading-[1.8] text-navy-600">{item.text}</p>
                <p className="mt-auto pt-7 text-[.6rem] font-bold uppercase tracking-[.15em] text-lime-700">{item.label}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">
          <p className="max-w-2xl text-xs leading-relaxed text-navy-500">Technology will keep changing. The ability to learn, question and make something useful will keep its value.</p>
          <span className="text-[.62rem] font-bold uppercase tracking-[.16em] text-navy-400">Learn / Apply / Refine</span>
        </div>
      </div>
    </Section>
  );
}
