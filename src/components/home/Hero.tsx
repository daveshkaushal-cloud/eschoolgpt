import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, AudioWaveform, Braces, CircleDot, Layers3, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aiCourses } from "@/data/ai-courses";

const tracks = [
  { number: "01", title: "AI for Everyone", note: "Understand the possibilities" },
  { number: "02", title: "Smart Coding with AI", note: "Build with an AI partner" },
  { number: "03", title: "The Viral Lab: AI Creator Studio", note: "Create image, video & content" },
  { number: "04", title: "Smart Digital Marketing Internship", note: "Plan, launch & measure" },
];

function Workbench() {
  return (
    <div className="relative mx-auto w-full max-w-[690px] pb-8 pt-3 sm:pb-10">
      <div aria-hidden className="absolute inset-x-[8%] top-[8%] h-[78%] rounded-full bg-[#b5d95b]/[.10] blur-[80px]" />
      <div className="relative overflow-hidden border border-white/15 bg-[#172a3a] shadow-[0_35px_100px_-35px_rgba(0,0,0,.85)]">
        <div className="flex h-11 items-center justify-between border-b border-white/10 px-4 sm:px-5">
          <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#f08f76]" /><span className="size-2 rounded-full bg-[#e7c56b]" /><span className="size-2 rounded-full bg-[#a9d56c]" /><span className="ml-3 text-[9px] font-semibold uppercase tracking-[.2em] text-[#a7b6c0]">E-School / AI workbench</span></div>
          <span className="flex items-center gap-1.5 text-[9px] uppercase tracking-[.16em] text-[#b8d979]"><CircleDot className="size-2.5" /> Learning in motion</span>
        </div>
        <div className="grid min-h-[335px] grid-cols-[1.08fr_.92fr] sm:min-h-[405px]">
          <div className="relative flex flex-col border-r border-white/10 bg-[#101f2d] p-4 sm:p-6">
            <div className="flex items-center justify-between"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-[#8fa2ad]">02 / Build with AI</span><Braces className="size-4 text-[#b9db75]" /></div>
            <div className="mt-7 space-y-2 font-mono text-[9px] leading-[1.9] sm:mt-9 sm:text-[11px]">
              <p className="text-[#8195a3]">{"// a thought becomes a prototype"}</p>
              <p><span className="text-[#c5a6f2]">const</span> <span className="text-[#dce7e9]">idea</span> <span className="text-[#8fa2ad]">=</span> <span className="text-[#d9c17a]">"make it useful"</span></p>
              <p><span className="text-[#c5a6f2]">const</span> <span className="text-[#dce7e9]">prompt</span> <span className="text-[#8fa2ad]">=</span> <span className="text-[#d9c17a]">refine(idea)</span></p>
              <p className="text-[#8fa2ad]">{"// explore · test · improve"}</p>
              <div className="mt-4 h-px w-full bg-white/10" />
              <p className="text-[#9bb0bb]">01 <span className="ml-3 text-[#b9db75]">Design the experience</span></p>
              <p className="text-[#9bb0bb]">02 <span className="ml-3 text-[#b9db75]">Build the first version</span></p>
              <p className="text-[#9bb0bb]">03 <span className="ml-3 text-[#b9db75]">Review every detail</span></p>
            </div>
            <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-4 text-[9px] uppercase tracking-[.16em] text-[#92a4ad]"><span className="size-1.5 rounded-full bg-[#b9db75]" /> Human thinking / AI assistance</div>
          </div>
          <div className="relative flex flex-col gap-3 p-3 sm:gap-4 sm:p-5">
            <div className="relative min-h-[168px] flex-1 overflow-hidden border border-white/10 bg-[#d8d3c4] sm:min-h-[210px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_35%,rgba(234,177,123,.9),transparent_34%),radial-gradient(ellipse_at_25%_80%,rgba(79,108,100,.85),transparent_38%),linear-gradient(135deg,#d9d0b9,#879a8a_52%,#293e46)]" />
              <div className="absolute inset-x-4 top-4 flex items-center justify-between text-[8px] font-bold uppercase tracking-[.18em] text-[#182c31]"><span>03 / Create</span><ScanLine className="size-4" /></div>
              <div className="absolute bottom-4 left-4 right-4 border-l-2 border-[#f5e9cb] pl-3 text-[#fff9e9]"><p className="font-heading text-xl font-semibold leading-none sm:text-2xl">Make an idea</p><p className="mt-1 font-heading text-xl font-semibold italic leading-none sm:text-2xl">visible.</p></div>
              <div className="absolute right-3 top-[42%] size-14 rounded-full border border-white/60 sm:size-20" /><div className="absolute right-[18%] top-[28%] size-7 rounded-full bg-[#e8bd87]/80 blur-[1px] sm:size-10" />
            </div>
            <div className="grid grid-cols-[1fr_auto] items-center border border-white/10 bg-[#203647] p-3 sm:p-4"><div><p className="text-[8px] uppercase tracking-[.18em] text-[#93a6b1]">04 / Campaign studio</p><p className="mt-1 font-heading text-sm font-semibold text-white sm:text-base">Ideas meet audiences.</p></div><div className="flex h-10 items-end gap-1.5 px-1"><span className="h-3 w-2 bg-[#b9db75]/50" /><span className="h-6 w-2 bg-[#b9db75]/70" /><span className="h-4 w-2 bg-[#b9db75]/60" /><span className="h-9 w-2 bg-[#b9db75]" /></div></div>
            <div className="flex items-center justify-between border border-white/10 px-3 py-2 text-[8px] uppercase tracking-[.16em] text-[#a4b4bd]"><span className="flex items-center gap-2"><AudioWaveform className="size-3.5 text-[#d99a80]" /> Research / create / reach</span><Layers3 className="size-3.5 text-[#b9db75]" /></div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 sm:px-5"><span className="text-[8px] uppercase tracking-[.2em] text-[#91a4ae]">Four practical directions. One new way to learn.</span><span className="text-[8px] font-bold uppercase tracking-[.2em] text-[#c2dc8a]">Explore / Experiment / Make</span></div>
      </div>
      <div className="absolute -bottom-1 right-3 border border-[#d8e6b5]/25 bg-[#b9d979] px-4 py-2.5 text-[#152432] shadow-xl sm:right-7 sm:px-5"><p className="text-[8px] font-bold uppercase tracking-[.18em]">Summer AI Internship</p><p className="mt-0.5 font-heading text-lg font-semibold leading-none sm:text-xl">Up to 6 weeks</p></div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d1925] text-[#f5f3e9]">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.18] [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div aria-hidden className="pointer-events-none absolute -left-48 top-20 size-[34rem] rounded-full bg-[#42616a]/20 blur-[110px]" />
      <Container className="relative pb-12 pt-7 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12">
        <div className="mb-9 flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4"><p className="flex items-center gap-3 text-[.62rem] font-bold uppercase tracking-[.19em] text-[#b3c0c4]"><span className="h-px w-8 bg-[#bddc7b]" />E-School Bareilly <span className="text-white/30">/</span> A new chapter</p><p className="text-[.6rem] font-bold uppercase tracking-[.19em] text-[#c5df8d]">Technology education, looking forward</p></div>
        <div className="grid items-center gap-5 lg:grid-cols-[.88fr_1.12fr] lg:gap-7">
          <div className="relative z-10 py-5 lg:py-10">
            <Reveal><p className="flex items-center gap-2 text-[.65rem] font-bold uppercase tracking-[.2em] text-[#c5df8d]"><span className="inline-block size-1.5 rounded-full bg-[#c5df8d]" />Introducing the Summer AI Internship</p><h1 className="mt-6 max-w-[620px] font-heading text-[3.55rem] font-semibold leading-[.91] tracking-[-.06em] sm:text-7xl lg:text-[5.65rem]">Don't just watch<br />the future<span className="text-[#c5df8d]">.</span><br /><span className="text-[#c5df8d]">Learn to shape it.</span></h1></Reveal>
            <Reveal delay={.08}><p className="mt-7 max-w-[470px] text-[.98rem] leading-[1.85] text-[#bdc9ce] sm:text-lg">AI is opening new ways to code, research, create and grow ideas. Discover how to use it with curiosity, skill and a human point of view.</p></Reveal>
            <Reveal delay={.14} className="mt-8 flex flex-wrap gap-3"><Button href="/ai-academy" variant="lime" size="lg" withArrow>Explore the AI Academy</Button><Button href="/contact" variant="onDark" size="lg" withArrow>Register your interest</Button></Reveal>
            <Reveal delay={.2} className="mt-10 grid max-w-[450px] grid-cols-2 border-y border-white/15 py-4"><div className="pr-4"><p className="font-heading text-3xl font-semibold text-[#c5df8d]">02<span className="ml-1 text-base">×</span></p><p className="mt-1 text-[.59rem] font-bold uppercase tracking-[.16em] text-[#9cabb3]">Classes each week</p></div><div className="border-l border-white/15 pl-5"><p className="font-heading text-3xl font-semibold text-[#c5df8d]">06<span className="ml-1 text-base">wk</span></p><p className="mt-1 text-[.59rem] font-bold uppercase tracking-[.16em] text-[#9cabb3]">Maximum duration</p></div></Reveal>
            <p className="mt-4 text-[.68rem] leading-relaxed text-[#8497a2]">A separate AI learning division, with dedicated classes and teachers.</p>
          </div>
          <Reveal delay={.1} className="relative"><Workbench /></Reveal>
        </div>
        <div className="mt-10 border-t border-white/15 pt-5 sm:mt-14">
          <div className="mb-4 flex items-center justify-between gap-3"><p className="text-[.6rem] font-bold uppercase tracking-[.2em] text-[#c5df8d]">Four ways to get started with AI</p><Link href="/ai-academy" className="flex items-center gap-1 text-[.62rem] font-semibold text-[#dce6d2] transition hover:text-[#c5df8d]">View all programmes <ArrowUpRight className="size-3.5" /></Link></div>
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{tracks.map((track, index) => { const course = aiCourses[index]; return <Link key={track.number} href={course ? `/ai-academy/${course.slug}` : "/ai-academy"} className="group flex items-center justify-between gap-3 border-t border-white/15 py-4 transition hover:bg-white/[.035] sm:px-3 lg:border-l lg:first:border-l-0"><span className="flex min-w-0 items-start gap-3"><span className="pt-0.5 text-[.58rem] font-bold tracking-[.14em] text-[#9aaa9f]">{track.number}</span><span className="min-w-0"><span className="block font-heading text-[.96rem] font-semibold text-white transition group-hover:text-[#c5df8d]">{course?.title ?? track.title}</span><span className="mt-1 block text-[.65rem] text-[#9cabb3]">{track.note}</span></span></span><ArrowDownRight className="size-4 shrink-0 text-[#9aaa9f] transition group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#c5df8d]" /></Link>; })}</div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[.6rem] uppercase tracking-[.15em] text-[#82939d]"><span>Also at E-School</span><Link href="/academics" className="text-[#c5d0d3] transition hover:text-[#c5df8d]">Technical programmes <ArrowUpRight className="ml-1 inline size-3" /></Link><Link href="/software-development" className="text-[#c5d0d3] transition hover:text-[#c5df8d]">Software development <ArrowUpRight className="ml-1 inline size-3" /></Link></div>
      </Container>
    </section>
  );
}
