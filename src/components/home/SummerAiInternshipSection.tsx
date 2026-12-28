import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { aiCourses } from "@/data/ai-courses";

export function SummerAiInternshipSection() {
  return (
    <Section tone="navy" className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-[28rem] rounded-full border border-lime-300/10" />
      <div aria-hidden className="pointer-events-none absolute -right-8 -top-8 size-[17rem] rounded-full border border-lime-300/10" />
      <div className="relative grid gap-10 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
        <div><Reveal>
          <p className="kicker text-lime-400">E-School / Summer Internship</p>
          <h2 className="mt-5 max-w-xl font-heading text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-ivory-50 sm:text-5xl lg:text-[3.6rem]">Something big is taking shape in <span className="text-lime-400">AI.</span></h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">Four focused ways to explore artificial intelligence—from understanding the tools to creating content, building with code and learning digital advertising.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button href="/ai-academy" variant="lime" withArrow>Explore the four programmes</Button><Button href="/contact" variant="onDark">Register your interest</Button></div>
          <div className="mt-10 grid max-w-sm grid-cols-2 gap-4 border-t border-white/15 pt-5">
            <div><p className="font-heading text-3xl font-semibold text-lime-300">6</p><p className="mt-1 text-[0.65rem] uppercase tracking-[.15em] text-navy-400">Weeks maximum</p></div>
            <div><p className="font-heading text-3xl font-semibold text-lime-300">2</p><p className="mt-1 text-[0.65rem] uppercase tracking-[.15em] text-navy-400">Classes per week</p></div>
          </div>
        </Reveal></div>
        <div className="border-y border-white/15">
          <div className="flex items-center justify-between border-b border-white/15 py-4"><p className="text-[0.65rem] font-bold uppercase tracking-[.18em] text-lime-400">The summer programme / 01—04</p><p className="text-[0.6rem] uppercase tracking-[.15em] text-navy-500">Four learning tracks</p></div>
          {aiCourses.map((course,i)=><Reveal key={course.slug} delay={0.04*i}>
            <Link href={`/ai-academy/${course.slug}`} className="group grid gap-3 border-b border-white/15 py-5 last:border-b-0 sm:grid-cols-[42px_1fr_38px] sm:items-center sm:gap-5 sm:py-6">
              <span className="font-heading text-sm font-semibold tabular-nums text-lime-300">{course.number}</span>
              <span><span className="block font-heading text-xl font-semibold tracking-tight text-ivory-50 transition-colors group-hover:text-lime-200 sm:text-2xl">{course.title}</span><span className="mt-1.5 block max-w-xl text-sm leading-relaxed text-navy-300">{course.tagline}</span></span>
              <span className="grid size-9 place-items-center border border-white/20 text-lime-300 transition-all group-hover:border-lime-300 group-hover:bg-lime-300 group-hover:text-navy-975"><ArrowRight aria-hidden className="size-4"/></span>
            </Link>
          </Reveal>)}
        </div>
      </div>
      <p className="relative mt-9 border-t border-white/15 pt-5 text-xs text-navy-300">Up to 6 weeks · 2 instructor-led classes each week · approximately 12 classes</p>
    </Section>
  );
}
