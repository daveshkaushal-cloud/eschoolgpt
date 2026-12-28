import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight, Check, Clock3, Layers3, Users2 } from "lucide-react";
import { notFound } from "next/navigation";
import { aiCourses, getAiCourse } from "@/data/ai-courses";
import { pageMetadata } from "@/lib/seo";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aiCourses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = getAiCourse(slug);
  if (!course) return {};
  return pageMetadata({
    title: `${course.title} — E-School Summer AI Internship, Bareilly`,
    description: course.summary,
    path: `/ai-academy/${course.slug}`,
    keywords: ["Summer AI Internship Bareilly", course.title.toLowerCase(), "E-School AI Academy"],
  });
}

function CourseVisual({ slug }: { slug: string }) {
  if (slug === "smart-coding-with-ai") return (
    <div className="relative h-full min-h-[330px] overflow-hidden bg-[#101b26] p-5 sm:min-h-[440px] sm:p-8">
      <div className="absolute -right-20 -top-20 size-72 rounded-full border border-sky-300/10" />
      <div className="absolute -right-8 -top-8 size-48 rounded-full border border-sky-300/15" />
      <div className="relative flex items-center justify-between border-b border-white/10 pb-4"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-sky-300">Build session / 02</span><span className="text-[9px] uppercase tracking-widest text-slate-500">AI pair programming</span></div>
      <div className="relative mt-7 grid gap-3 sm:grid-cols-[1fr_118px]">
        <div className="border border-white/10 bg-[#0a111a] p-4 shadow-2xl">
          <div className="mb-5 flex items-center gap-2"><i className="size-2 rounded-full bg-rose-300/70"/><i className="size-2 rounded-full bg-amber-200/70"/><i className="size-2 rounded-full bg-emerald-300/70"/><span className="ml-auto text-[8px] uppercase tracking-widest text-slate-500">page.tsx</span></div>
          {["const brief = 'Build a useful page';","const plan = await think(brief);","// review the suggested code","testInBrowser(plan);","improveUntilClear();"].map((line,i)=><div key={line} className="flex gap-3 py-1.5 font-mono text-[9px] sm:text-[11px]"><span className="w-4 text-right text-slate-600">{i+1}</span><span className={i===2?"text-slate-500":i===4?"text-emerald-300":"text-sky-200"}>{line}</span></div>)}
          <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4"><span className="size-1.5 rounded-full bg-emerald-300"/><span className="text-[8px] uppercase tracking-widest text-slate-400">Human review required</span></div>
        </div>
        <div className="flex flex-col justify-between gap-3">
          <div className="border border-sky-300/25 bg-sky-300/[.06] p-3"><p className="text-[8px] uppercase tracking-widest text-sky-300">Ask</p><p className="mt-2 font-heading text-sm text-white">Explain this error</p></div>
          <div className="border border-white/10 bg-white/[.04] p-3"><p className="text-[8px] uppercase tracking-widest text-slate-400">Inspect</p><div className="mt-3 space-y-1.5"><i className="block h-1 bg-slate-500"/><i className="block h-1 w-3/4 bg-slate-600"/><i className="block h-1 w-1/2 bg-slate-700"/></div></div>
          <div className="border border-emerald-300/25 bg-emerald-300/[.06] p-3"><p className="text-[8px] uppercase tracking-widest text-emerald-300">Improve</p><p className="mt-2 font-heading text-sm text-white">Test the result</p></div>
        </div>
      </div>
      <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[8px] uppercase tracking-[.18em] text-slate-500"><span>Prompt / code / test / refine</span><span className="text-sky-300">02 — 04</span></div>
    </div>
  );
  if (slug === "viral-lab-ai-creator-studio") return (
    <div className="relative h-full min-h-[330px] overflow-hidden bg-[#d8c8ae] p-5 text-[#17252a] sm:min-h-[440px] sm:p-8">
      <div className="absolute -right-12 -top-16 size-64 rounded-full bg-[#a9b58a]"/>
      <div className="absolute -bottom-20 -left-16 size-64 rounded-full bg-[#bd7053]"/>
      <div className="relative flex items-center justify-between border-b border-[#17252a]/20 pb-4"><span className="text-[9px] font-bold uppercase tracking-[.2em]">Creator desk / 03</span><span className="text-[9px] uppercase tracking-widest">Concept to cut</span></div>
      <div className="relative mt-6 grid grid-cols-[1.1fr_.9fr] gap-3">
        <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden bg-[#263b3a] p-4 text-[#f2eadb] sm:min-h-[250px] sm:p-6"><div className="absolute -right-8 top-8 size-36 rounded-full border border-[#d9dfbd]/70"/><div className="absolute right-7 top-16 size-24 rounded-full bg-[#d5dfae]"/><p className="relative text-[8px] uppercase tracking-widest text-[#d5dfbd]">Frame study / A</p><div className="relative"><p className="font-heading text-3xl font-semibold leading-[.95] sm:text-4xl">Make<br/>it move.</p><p className="mt-3 text-[9px] text-white/60">Image direction · motion · story</p></div></div>
        <div className="flex flex-col gap-3"><div className="flex-1 border border-[#17252a]/20 bg-[#eee5d5] p-3"><p className="text-[8px] uppercase tracking-widest text-[#68766a]">Prompt notes</p><p className="mt-3 font-heading text-base leading-tight">Light, texture, point of view.</p><div className="mt-4 h-px bg-[#17252a]/20"/><div className="mt-3 space-y-1.5"><i className="block h-1 w-full bg-[#a8a18e]"/><i className="block h-1 w-4/5 bg-[#c1b8a5]"/><i className="block h-1 w-2/3 bg-[#c1b8a5]"/></div></div><div className="bg-[#a4513d] p-3 text-[#fff1df]"><p className="text-[8px] uppercase tracking-widest">Edit timeline</p><div className="mt-4 space-y-1.5"><div className="flex gap-1"><i className="h-2 w-[35%] bg-[#f0c98d]"/><i className="h-2 flex-1 bg-[#f0e4d0]/60"/></div><div className="flex gap-1"><i className="h-2 w-[55%] bg-[#d6dfb0]"/><i className="h-2 flex-1 bg-[#f0e4d0]/50"/></div><div className="flex gap-1"><i className="h-2 w-[25%] bg-[#f0e4d0]/60"/><i className="h-2 flex-1 bg-[#d6dfb0]"/></div></div></div></div>
      </div>
      <div className="relative mt-5 flex justify-between border-t border-[#17252a]/20 pt-3 text-[8px] font-bold uppercase tracking-widest"><span>Brief / prompt / create / edit</span><span>Studio 03</span></div>
    </div>
  );
  if (slug === "smart-digital-marketing-internship") return (
    <div className="relative h-full min-h-[330px] overflow-hidden bg-[#101d29] p-5 sm:min-h-[440px] sm:p-8">
      <div className="absolute -right-16 -top-20 size-64 rounded-full border border-lime-300/15"/>
      <div className="relative flex items-center justify-between border-b border-white/10 pb-4"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-lime-300">Campaign room / 04</span><span className="text-[9px] uppercase tracking-widest text-slate-500">Learn the numbers</span></div>
      <div className="relative mt-6 grid gap-3 sm:grid-cols-[.85fr_1.15fr]">
        <div className="grid grid-cols-2 gap-2">
          {[["CPC","Cost per click"],["CTR","Click-through"],["CPM","Cost / 1,000"],["CPA","Cost / action"]].map(([k,v])=><div key={k} className="border border-white/10 bg-white/[.04] p-3"><p className="font-heading text-xl font-semibold text-lime-300">{k}</p><p className="mt-2 text-[8px] leading-relaxed text-slate-400">{v}</p></div>)}
        </div>
        <div className="border border-white/10 bg-[#172735] p-4"><div className="flex items-center justify-between"><p className="text-[8px] uppercase tracking-widest text-slate-400">Sample performance view</p><span className="size-2 rounded-full bg-lime-300"/></div><div className="mt-5 flex h-28 items-end gap-2 border-b border-l border-white/10 px-2">{[30,48,40,66,54,78,62,94,72,100,82,91].map((h,i)=><i key={i} style={{height:h+"%"}} className="flex-1 bg-lime-300/65"/>)}</div><div className="mt-3 flex justify-between text-[8px] uppercase tracking-widest text-slate-500"><span>Week 01</span><span>Week 04</span></div><div className="mt-5 grid grid-cols-3 gap-2"><div className="h-1 bg-sky-300/70"/><div className="h-1 bg-lime-300/70"/><div className="h-1 bg-amber-200/70"/></div><p className="mt-2 text-[8px] text-slate-400">Illustrative learning dashboard · not live campaign data</p></div>
      </div>
      <div className="relative mt-5 flex flex-wrap gap-2 text-[8px] font-bold uppercase tracking-widest text-slate-400"><span className="border border-white/15 px-2 py-1">Google</span><span className="border border-white/15 px-2 py-1">Microsoft / Bing</span><span className="border border-white/15 px-2 py-1">Meta</span><span className="border border-lime-300/30 px-2 py-1 text-lime-300">AI-assisted</span></div>
    </div>
  );
  return (
    <div className="relative h-full min-h-[330px] overflow-hidden bg-[#152331] p-5 sm:min-h-[440px] sm:p-8">
      <div className="absolute -right-10 -top-16 size-72 rounded-full border border-lime-300/15"/><div className="absolute -right-2 -top-8 size-56 rounded-full border border-lime-300/15"/>
      <div className="relative flex items-center justify-between border-b border-white/10 pb-4"><span className="text-[9px] font-bold uppercase tracking-[.2em] text-lime-300">AI field guide / 01</span><span className="text-[9px] uppercase tracking-widest text-slate-500">Explore the possibilities</span></div>
      <div className="relative mt-8 grid grid-cols-2 gap-3">
        {[["01","Ask","Language & ideas"],["02","Imagine","Images & media"],["03","Explore","Research & learning"],["04","Assist","Everyday tasks"]].map(([n,t,d],i)=><div key={n} className={"min-h-28 border p-4 "+(i===0?"border-lime-300/40 bg-lime-300/[.08]":"border-white/10 bg-white/[.035]")}><span className="text-[8px] tracking-widest text-lime-300">{n}</span><p className="mt-3 font-heading text-xl font-semibold text-white">{t}</p><p className="mt-1 text-[9px] text-slate-400">{d}</p></div>)}
      </div>
      <div className="relative mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[8px] uppercase tracking-[.18em] text-slate-500"><span>Question / tool / judgement</span><span className="text-lime-300">01 — 04</span></div>
    </div>
  );
}

export default async function AiCoursePage({ params }: Params) {
  const { slug } = await params;
  const course = getAiCourse(slug);
  if (!course) notFound();
  const others = aiCourses.filter((item) => item.slug !== course.slug);
  const accent = slug === "viral-lab-ai-creator-studio" ? "text-[#a4513d]" : "text-lime-700";
  return (
    <>
      <header className="overflow-hidden bg-navy-975 text-ivory-50">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-8 sm:px-8 sm:pb-24 lg:px-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[.13em] text-navy-400"><Link href="/" className="hover:text-white">Home</Link><span>/</span><Link href="/ai-academy" className="hover:text-white">AI Academy</Link><span>/</span><span className="text-lime-300">{course.title}</span></nav>
          <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-[.82fr_1.18fr] lg:gap-14">
            <div><Reveal><p className="text-[10px] font-bold uppercase tracking-[.2em] text-lime-300">E-School / Summer AI Internship / {course.number}</p><h1 className="mt-6 max-w-2xl font-heading text-5xl font-semibold leading-[.98] tracking-[-.045em] sm:text-6xl lg:text-[4.8rem]">{course.title}</h1><p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200">{course.tagline}</p><p className="mt-4 max-w-lg text-sm leading-relaxed text-navy-400">{course.summary}</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 bg-lime-300 px-5 text-sm font-bold text-navy-950 transition hover:bg-lime-200">Register your interest <ArrowUpRight className="size-4"/></Link><Link href="/ai-academy" className="inline-flex min-h-12 items-center gap-3 border border-white/20 px-5 text-sm font-semibold text-white transition hover:border-lime-300/70">All four tracks <ArrowRight className="size-4"/></Link></div><div className="mt-10 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-[9px] uppercase tracking-[.15em] text-navy-400"><span>Dedicated classes</span><span>Practical exercises</span><span>Human-led learning</span></div></Reveal></div>
            <Reveal delay={.12}><CourseVisual slug={slug}/><p className="mt-3 text-right text-[8px] uppercase tracking-[.16em] text-navy-500">Programme visual / illustrative learning environment</p></Reveal>
          </div>
        </div>
      </header>
      <section className="bg-ivory-100 py-14 sm:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-20 lg:px-12"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-700">The idea / {course.number}</p><h2 className="mt-5 max-w-md font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">Learn the thinking behind the tool.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-700">{course.overview.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></div></section>
      <section className="bg-[#eeeae0] py-14 sm:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:gap-20 lg:px-12"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-700">01 / Skills and capabilities</p><h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-navy-950 sm:text-5xl">What you will learn.</h2><p className="mt-6 max-w-sm text-sm leading-relaxed text-navy-600">A focused set of practical capabilities, built through explanation, guided exercises and review.</p><div className="mt-10 border-y border-navy-200 py-5"><p className="text-[9px] font-bold uppercase tracking-widest text-navy-400">Your internship format</p><p className="mt-2 font-heading text-2xl font-semibold text-navy-950">6 weeks / 2 classes a week</p><p className="mt-2 text-xs text-navy-500">Up to six weeks · approximately twelve classes</p></div></div><div className="border-t border-navy-300">{course.whatYouLearn.map((item,index)=><Reveal key={item} delay={index*.035}><article className="grid gap-3 border-b border-navy-300 py-5 sm:grid-cols-[54px_1fr] sm:gap-5 sm:py-6"><span className="font-heading text-2xl font-semibold text-lime-700">0{index+1}</span><p className="max-w-2xl text-base leading-relaxed text-navy-800">{item}</p></article></Reveal>)}</div></div></section>
      <section className="bg-ivory-100 py-14 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-end"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-700">02 / Practical studio</p><h2 className="mt-5 max-w-md font-heading text-3xl font-semibold leading-tight text-navy-950 sm:text-4xl">Try it. Review it. Make it better.</h2></div><p className="max-w-xl text-sm leading-relaxed text-navy-600">Practice is where the concepts become useful. These are examples of the kind of guided exercises learners will work through during the internship.</p></div><div className="mt-10 grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2">{course.practice.map((item,index)=><div key={item} className="bg-ivory-100 p-6 sm:p-8"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">Studio exercise / 0{index+1}</p><p className="mt-4 max-w-md font-heading text-xl font-semibold leading-snug text-navy-950">{item}</p><div className="mt-7 h-px w-12 bg-lime-600"/></div>)}</div></div></section>
      <section className="bg-navy-975 py-14 text-ivory-50 sm:py-20"><div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20 lg:px-12"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-300">03 / The working toolkit</p><h2 className="mt-5 max-w-md font-heading text-3xl font-semibold leading-tight sm:text-4xl">Tools are part of the process. Not the whole story.</h2><p className="mt-5 max-w-md text-sm leading-relaxed text-navy-300">Tool choices may evolve. Learners focus on understanding what each category is for and how to assess the output.</p></div><div className="grid gap-3 sm:grid-cols-2">{course.tools.map((tool,index)=><div key={tool} className="flex items-center gap-4 border border-white/15 bg-white/[.035] p-5"><span className="font-heading text-xl text-lime-300">0{index+1}</span><span className="text-sm font-medium text-ivory-100">{tool}</span></div>)}</div></div></section>
      <section className="bg-[#eeeae0] py-12"><div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-12"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-700">Internship details</p><h2 className="mt-3 font-heading text-2xl font-semibold text-navy-950">A short, focused summer programme.</h2><p className="mt-2 text-sm text-navy-600">Up to 1.5 months · 2 classes each week · approximately 12 classes in total.</p></div><div className="flex flex-wrap gap-3 text-xs font-semibold text-navy-700"><span className="flex items-center gap-2 border border-navy-200 px-4 py-3"><Clock3 className="size-4 text-lime-700"/>Up to 6 weeks</span><span className="flex items-center gap-2 border border-navy-200 px-4 py-3"><Users2 className="size-4 text-lime-700"/>2 classes / week</span></div></div></section>
      <section className="bg-ivory-100 py-14 sm:py-20"><div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-lime-700">Keep exploring</p><h2 className="mt-4 font-heading text-3xl font-semibold text-navy-950 sm:text-4xl">Four tracks. Different ways forward.</h2></div><Link href="/ai-academy" className="inline-flex items-center gap-2 text-sm font-bold text-navy-800 hover:text-lime-700">View the Academy <ArrowRight className="size-4"/></Link></div><div className="mt-8 grid gap-3 md:grid-cols-3">{others.map(other=><Link key={other.slug} href={`/ai-academy/${other.slug}`} className="group border border-navy-200 p-5 transition hover:border-lime-600"><span className="text-[9px] font-bold uppercase tracking-widest text-lime-700">Track {other.number}</span><p className="mt-3 font-heading text-xl font-semibold text-navy-950">{other.title}</p><p className="mt-2 text-xs leading-relaxed text-navy-600">{other.tagline}</p><span className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-navy-800 group-hover:text-lime-700">Explore programme <ArrowUpRight className="size-4"/></span></Link>)}</div></div></section>
      <CTASection lime kicker="E-School / Summer AI Internship" title={`Ready to explore ${course.title}?`} lead="Tell us what interests you. The E-School team can confirm upcoming batch dates, fees and enrolment details." primaryCta={{label:"Register your interest",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}}/>
    </>
  );
}
