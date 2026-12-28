import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, AudioWaveform, Braces, CircleDot, Layers3, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { aiCourses } from "@/data/ai-courses";

const tracks = [
  { number: "01", title: "AI for Everyone", note: "Understand AI" },
  { number: "02", title: "Smart Coding with AI", note: "Build with AI" },
  { number: "03", title: "The Viral Lab: AI Creator Studio", note: "Create with AI" },
  { number: "04", title: "Smart Digital Marketing Internship", note: "Market with AI" },
];

function Workbench() {
  return (
    <div className="relative mx-auto w-full max-w-[650px]">
      <div aria-hidden className="absolute inset-x-[10%] top-[10%] h-[75%] rounded-full bg-[#b5d95b]/[.10] blur-[75px]" />
      <div className="relative overflow-hidden border border-white/15 bg-[#172a3a] shadow-[0_28px_80px_-38px_rgba(0,0,0,.85)]">
        <div className="flex h-9 items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-[#f08f76]" /><span className="size-1.5 rounded-full bg-[#e7c56b]" /><span className="size-1.5 rounded-full bg-[#a9d56c]" /><span className="ml-2.5 text-[8px] font-semibold uppercase tracking-[.2em] text-[#a7b6c0]">E-School / AI workbench</span></div>
          <span className="flex items-center gap-1.5 text-[8px] uppercase tracking-[.15em] text-[#b8d979]"><CircleDot className="size-2" /> In practice</span>
        </div>
        <div className="grid min-h-[245px] grid-cols-[1.04fr_.96fr] sm:min-h-[300px]">
          <div className="flex flex-col border-r border-white/10 bg-[#101f2d] p-4 sm:p-5">
            <div className="flex items-center justify-between"><span className="text-[8px] font-bold uppercase tracking-[.2em] text-[#8fa2ad]">02 / Build with AI</span><Braces className="size-4 text-[#b9db75]" /></div>
            <div className="mt-5 space-y-1.5 font-mono text-[8px] leading-[1.8] sm:mt-7 sm:text-[10px]">
              <p className="text-[#8195a3]">{"// a thought becomes a prototype"}</p>
              <p><span className="text-[#c5a6f2]">const</span> <span className="text-[#dce7e9]">idea</span> <span className="text-[#8fa2ad]">=</span> <span className="text-[#d9c17a]">"make it useful"</span></p>
              <p><span className="text-[#c5a6f2]">const</span> <span className="text-[#dce7e9]">prompt</span> <span className="text-[#8fa2ad]">=</span> <span className="text-[#d9c17a]">refine(idea)</span></p>
              <p className="text-[#8fa2ad]">{"// explore · test · improve"}</p>
              <div className="mt-3 h-px w-full bg-white/10" />
              <p className="text-[#9bb0bb]">01 <span className="ml-2 text-[#b9db75]">Design the experience</span></p>
              <p className="text-[#9bb0bb]">02 <span className="ml-2 text-[#b9db75]">Build the first version</span></p>
              <p className="text-[#9bb0bb]">03 <span className="ml-2 text-[#b9db75]">Review every detail</span></p>
            </div>
            <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-3 text-[8px] uppercase tracking-[.14em] text-[#92a4ad]"><span className="size-1.5 rounded-full bg-[#b9db75]" /> Human thinking / AI assistance</div>
          </div>
          <div className="flex flex-col gap-2.5 p-2.5 sm:gap-3 sm:p-4">
            <div className="relative min-h-[145px] flex-1 overflow-hidden border border-white/10 bg-[#d8d3c4] sm:min-h-[180px]">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_35%,rgba(234,177,123,.9),transparent_34%),radial-gradient(ellipse_at_25%_80%,rgba(79,108,100,.85),transparent_38%),linear-gradient(135deg,#d9d0b9,#879a8a_52%,#293e46)]" />
              <div className="absolute inset-x-3 top-3 flex items-center justify-between text-[7px] font-bold uppercase tracking-[.18em] text-[#182c31]"><span>03 / Create</span><ScanLine className="size-3.5" /></div>
              <div className="absolute bottom-3 left-3 right-3 border-l-2 border-[#f5e9cb] pl-2.5 text-[#fff9e9]"><p className="font-heading text-lg font-semibold leading-none sm:text-xl">Make an idea</p><p className="mt-1 font-heading text-lg font-semibold italic leading-none sm:text-xl">visible.</p></div>
              <div className="absolute right-3 top-[42%] size-12 rounded-full border border-white/60 sm:size-16" /><div className="absolute right-[18%] top-[28%] size-6 rounded-full bg-[#e8bd87]/80 blur-[1px] sm:size-8" />
            </div>
            <div className="grid grid-cols-[1fr_auto] items-center border border-white/10 bg-[#203647] px-3 py-2.5"><div><p className="text-[7px] uppercase tracking-[.18em] text-[#93a6b1]">04 / Campaign studio</p><p className="mt-1 font-heading text-sm font-semibold text-white">Ideas meet audiences.</p></div><div className="flex h-8 items-end gap-1"><span className="h-3 w-1.5 bg-[#b9db75]/50" /><span className="h-5 w-1.5 bg-[#b9db75]/70" /><span className="h-4 w-1.5 bg-[#b9db75]/60" /><span className="h-7 w-1.5 bg-[#b9db75]" /></div></div>
            <div className="flex items-center justify-between px-1 text-[7px] uppercase tracking-[.15em] text-[#a4b4bd]"><span className="flex items-center gap-1.5"><AudioWaveform className="size-3 text-[#d99a80]" /> Research / create / reach</span><Layers3 className="size-3 text-[#b9db75]" /></div>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-3 right-3 border border-[#d8e6b5]/25 bg-[#b9d979] px-3.5 py-2 text-[#152432] shadow-xl sm:right-6"><p className="text-[7px] font-bold uppercase tracking-[.18em]">Summer AI Internship</p><p className="mt-0.5 font-heading text-base font-semibold leading-none">Up to 6 weeks</p></div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#0d1925] text-[#f5f3e9]">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[.14] [background-image:linear-gradient(rgba(255,255,255,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.06)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]" />
      <div aria-hidden className="pointer-events-none absolute -left-48 top-10 size-[30rem] rounded-full bg-[#42616a]/20 blur-[100px]" />
      <Container className="relative pb-8 pt-6 sm:pb-10 sm:pt-8 lg:pb-12 lg:pt-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3"><p className="flex items-center gap-2.5 text-[.58rem] font-bold uppercase tracking-[.19em] text-[#b3c0c4]"><span className="h-px w-7 bg-[#bddc7b]" />E-School Bareilly <span className="text-white/30">/</span> A new chapter</p><p className="text-[.55rem] font-bold uppercase tracking-[.18em] text-[#c5df8d]">Technology education, looking forward</p></div>
        <div className="grid items-center gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10">
          <div className="relative z-10 py-1 lg:py-4">
            <Reveal><p className="flex items-center gap-2 text-[.6rem] font-bold uppercase tracking-[.2em] text-[#c5df8d]"><span className="inline-block size-1.5 rounded-full bg-[#c5df8d]" />Introducing the Summer AI Internship</p><h1 className="mt-4 max-w-[590px] font-heading text-[2.9rem] font-semibold leading-[.94] tracking-[-.06em] sm:text-6xl lg:text-[4.65rem]">Don't just watch<br />the future<span className="text-[#c5df8d]">.</span> <span className="text-[#c5df8d]">Shape it.</span></h1></Reveal>
            <Reveal delay={.08}><p className="mt-5 max-w-[440px] text-[.9rem] leading-[1.75] text-[#bdc9ce] sm:text-base">Explore practical ways to use AI for coding, research, creative work and digital marketing — with curiosity, skill and a human point of view.</p></Reveal>
            <Reveal delay={.14} className="mt-6 flex flex-wrap gap-2.5"><Button href="/ai-academy" variant="lime" size="lg" withArrow>Explore the AI Academy</Button><Button href="/contact" variant="onDark" size="lg" withArrow>Register your interest</Button></Reveal>
            <Reveal delay={.2} className="mt-7 flex max-w-[430px] items-center gap-5 border-t border-white/15 pt-4"><div><p className="font-heading text-2xl font-semibold text-[#c5df8d]">02×</p><p className="mt-0.5 text-[.55rem] font-bold uppercase tracking-[.15em] text-[#9cabb3]">Classes each week</p></div><span className="h-9 w-px bg-white/15" /><div><p className="font-heading text-2xl font-semibold text-[#c5df8d]">06 wk</p><p className="mt-0.5 text-[.55rem] font-bold uppercase tracking-[.15em] text-[#9cabb3]">Maximum duration</p></div><span className="ml-auto hidden text-right text-[.58rem] leading-relaxed text-[#8497a2] sm:block">A separate AI learning division<br />with dedicated classes and teachers.</span></Reveal>
          </div>
          <Reveal delay={.1} className="relative"><Workbench /></Reveal>
        </div>
        <div className="mt-8 border-t border-white/15 pt-4">
          <div className="mb-2.5 flex items-center justify-between gap-3"><p className="text-[.56rem] font-bold uppercase tracking-[.2em] text-[#c5df8d]">Four ways to get started with AI</p><Link href="/ai-academy" className="flex items-center gap-1 text-[.58rem] font-semibold text-[#dce6d2] transition hover:text-[#c5df8d]">View programmes <ArrowUpRight className="size-3" /></Link></div>
          <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{tracks.map((track, index) => { const course = aiCourses[index]; return <Link key={track.number} href={course ? `/ai-academy/${course.slug}` : "/ai-academy"} className="group flex items-center justify-between gap-2 border-t border-white/15 py-3 transition hover:bg-white/[.035] sm:px-3 lg:border-l lg:first:border-l-0"><span className="flex min-w-0 items-start gap-2.5"><span className="pt-0.5 text-[.55rem] font-bold tracking-[.12em] text-[#9aaa9f]">{track.number}</span><span className="min-w-0"><span className="block font-heading text-[.84rem] font-semibold leading-snug text-white transition group-hover:text-[#c5df8d]">{course?.title ?? track.title}</span><span className="mt-0.5 block text-[.58rem] text-[#9cabb3]">{track.note}</span></span></span><ArrowDownRight className="size-3.5 shrink-0 text-[#9aaa9f] transition group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#c5df8d]" /></Link>; })}</div>
        </div>
      </Container>
    </section>
  );
}
