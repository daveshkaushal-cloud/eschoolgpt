import Link from "next/link";
import { ArrowRight, ArrowUpRight, Braces, Clapperboard, Megaphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aiCourses } from "@/data/ai-courses";

const trackVisuals = [
  { icon: Sparkles, code: "01", label: "AI literacy", note: "Understand the tools", tone: "lime" },
  { icon: Braces, code: "02", label: "AI-assisted coding", note: "Think · build · debug", tone: "blue" },
  { icon: Clapperboard, code: "03", label: "AI creator studio", note: "Prompt · create · edit", tone: "coral" },
  { icon: Megaphone, code: "04", label: "Digital marketing", note: "Plan · launch · measure", tone: "lime" },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#101c2a] text-[#f6f5ed]">
      <div aria-hidden className="pointer-events-none absolute -right-44 -top-48 size-[38rem] rounded-full border border-lime-300/[.09]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-[27rem] rounded-full border border-lime-300/[.09]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-[48%] h-px w-[52%] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <Container className="relative pb-12 pt-9 sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
          <p className="kicker flex items-center gap-3 text-[#c3d0d0]"><span className="inline-block h-px w-8 bg-lime-300" />E-School Bareilly / Technology education</p>
          <p className="text-[.62rem] font-bold uppercase tracking-[.18em] text-lime-300">A new chapter in practical learning</p>
        </div>
        <div className="grid items-center gap-12 lg:grid-cols-[.92fr_1.08fr] lg:gap-12">
          <div className="relative z-10">
            <Reveal>
              <p className="text-[.68rem] font-bold uppercase tracking-[.2em] text-lime-300">Introducing the Summer AI Internship</p>
              <h1 className="mt-5 max-w-[760px] font-heading text-[3.25rem] font-semibold leading-[.96] tracking-[-.055em] sm:text-6xl lg:text-[5.15rem]">
                AI is changing<br />
                <span className="text-lime-300">what's possible.</span><br />
                Learn to make it useful.
              </h1>
            </Reveal>
            <Reveal delay={.08}>
              <p className="mt-7 max-w-xl text-base leading-[1.8] text-[#c1cbd1] sm:text-lg">
                From understanding AI to coding, creating videos and running digital campaigns — explore four practical ways to put AI to work.
              </p>
            </Reveal>
            <Reveal delay={.14} className="mt-8 flex flex-wrap gap-3">
              <Button href="/ai-academy" variant="lime" size="lg" withArrow>Explore the four AI tracks</Button>
              <Button href="/contact" variant="onDark" size="lg" withArrow>Register your interest</Button>
            </Reveal>
            <Reveal delay={.2} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-5">
              <div><span className="font-heading text-2xl font-semibold text-lime-300">06</span><span className="ml-2 text-[.62rem] font-bold uppercase tracking-[.14em] text-[#a8b5bd]">Weeks maximum</span></div>
              <div className="hidden h-7 w-px bg-white/20 sm:block" />
              <div><span className="font-heading text-2xl font-semibold text-lime-300">02</span><span className="ml-2 text-[.62rem] font-bold uppercase tracking-[.14em] text-[#a8b5bd]">Classes each week</span></div>
              <p className="basis-full text-xs text-[#84949f]">A separate AI learning division with dedicated classes and teachers.</p>
            </Reveal>
          </div>
          <Reveal delay={.12} className="relative">
            <div className="relative border border-white/15 bg-[#172737] p-4 shadow-2xl sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div><p className="text-[.6rem] font-bold uppercase tracking-[.2em] text-lime-300">AI / In practice</p><p className="mt-1 font-heading text-xl font-semibold text-white">Four ways in.</p></div>
                <span className="border border-lime-300/30 px-2.5 py-1 text-[.55rem] font-bold uppercase tracking-widest text-lime-300">01 — 04</span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {trackVisuals.map((track, index) => {
                  const Icon = track.icon;
                  const course = aiCourses[index];
                  return (
                    <Link key={track.code} href={course ? "/ai-academy/" + course.slug : "/ai-academy"} className="group relative flex min-h-[170px] flex-col justify-between overflow-hidden border border-white/10 bg-[#1d3041] p-4 transition hover:border-lime-300/50 hover:bg-[#24394a] sm:min-h-[195px] sm:p-5">
                      <span aria-hidden className={"absolute -right-7 -top-8 size-28 rounded-full border " + (track.tone === "coral" ? "border-[#d68a70]/25" : track.tone === "blue" ? "border-sky-300/20" : "border-lime-300/20")} />
                      <div className="relative flex items-center justify-between">
                        <span className="text-[.58rem] font-bold tracking-[.16em] text-[#91a1ad]">{track.code} / FIELD</span>
                        <Icon aria-hidden className={"size-5 " + (track.tone === "coral" ? "text-[#e3a18a]" : track.tone === "blue" ? "text-sky-300" : "text-lime-300")} />
                      </div>
                      <div className="relative">
                        <p className="font-heading text-lg font-semibold leading-tight text-white sm:text-xl">{course?.title ?? track.label}</p>
                        <p className="mt-2 text-[.68rem] leading-relaxed text-[#a8b6c0]">{track.note}</p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[.62rem] font-bold uppercase tracking-widest text-lime-300">Explore <ArrowUpRight className="size-3.5" /></span>
                      </div>
                    </Link>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                <p className="text-[.6rem] uppercase tracking-[.15em] text-[#84949f]">Learn it / Try it / Build with it</p>
                <Link href="/ai-academy" className="text-[.65rem] font-bold text-lime-300 hover:text-lime-100">The AI Academy <ArrowRight className="ml-1 inline size-3.5" /></Link>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-[.62rem] uppercase tracking-[.14em] text-[#84949f]">
              <span>Also at E-School</span>
              <Link href="/academics" className="text-[#d2d9dc] transition hover:text-lime-300">Technical programmes <ArrowUpRight className="ml-1 inline size-3.5" /></Link>
              <Link href="/software-development" className="text-[#d2d9dc] transition hover:text-lime-300">Software development <ArrowUpRight className="ml-1 inline size-3.5" /></Link>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
