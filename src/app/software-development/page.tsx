import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Code2, Database,
  Smartphone, Workflow, Layers3, ShieldCheck, Search, GitBranch,
  Monitor, Server, Check, MoveUpRight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { Tag } from "@/components/ui/Tag";
import { services, techExpertise, devProcess } from "@/data/software";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development — Web, Mobile & Custom Software | E-School",
  description:
    "E-School's software development organisation builds web applications, mobile apps, custom business software and workflow automation around real business needs.",
  path: "/software-development",
});

const serviceMeta = [
  { icon: Monitor, label: "WEB PLATFORMS", visual: "web", note: "Interfaces, portals and dashboards" },
  { icon: Smartphone, label: "MOBILE PRODUCTS", visual: "mobile", note: "Android, iOS and cross-platform apps" },
  { icon: Database, label: "CUSTOM SYSTEMS", visual: "systems", note: "Purpose-built business software" },
  { icon: Workflow, label: "CONNECTED WORKFLOWS", visual: "workflow", note: "Integrations and useful automation" },
];

function BrowserProductVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[610px]">
      <div className="absolute -inset-5 bg-accent-500/10 blur-3xl" />
      <div className="relative border border-white/15 bg-[#101c2b] p-2 shadow-2xl shadow-black/30 sm:p-3">
        <div className="flex items-center gap-2 border-b border-white/10 px-2 pb-3">
          <span className="size-2 rounded-full bg-[#e28e77]" /><span className="size-2 rounded-full bg-[#d9bd72]" /><span className="size-2 rounded-full bg-[#8da98c]" />
          <div className="ml-3 flex-1 border border-white/10 bg-white/[0.04] px-3 py-1 text-[0.55rem] tracking-[0.12em] text-navy-400">workspace / overview</div>
          <span className="hidden text-[0.55rem] uppercase tracking-[0.14em] text-accent-300 sm:block">Product interface study</span>
        </div>
        <div className="grid min-h-[300px] grid-cols-[74px_1fr] sm:grid-cols-[112px_1fr]">
          <div className="border-r border-white/10 p-2 sm:p-3">
            <div className="mb-5 flex items-center gap-1.5"><span className="size-4 bg-accent-400/80" /><span className="hidden text-[0.55rem] font-semibold tracking-wide text-ivory-100 sm:block">WORKSPACE</span></div>
            {["Overview","Projects","People","Reports","Settings"].map((v,i)=><div key={v} className={`mb-2 px-1.5 py-2 text-[0.52rem] sm:px-2 ${i===0?"border-l-2 border-accent-300 bg-white/[0.06] text-ivory-100":"text-navy-500"}`}>{v}</div>)}
          </div>
          <div className="p-3 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div><p className="text-[0.52rem] uppercase tracking-[0.18em] text-navy-500">Overview / workspace</p><p className="mt-1 font-heading text-base font-semibold text-ivory-50 sm:text-xl">Good morning.</p></div>
              <span className="border border-accent-300/30 px-2 py-1 text-[0.48rem] uppercase tracking-wider text-accent-200">Illustrative UI</span>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {["Projects","Tasks","Updates"].map((v,i)=><div key={v} className="border border-white/10 bg-white/[0.035] p-2"><p className="text-[0.48rem] uppercase tracking-wider text-navy-500">{v}</p><p className="mt-2 font-heading text-base text-ivory-100 sm:text-lg">{["—","—","—"][i]}</p><div className="mt-2 h-1 bg-white/10"><div className={`h-full ${i===1?"w-2/3 bg-[#c5b48b]":"w-1/2 bg-accent-400/70"}`} /></div></div>)}
            </div>
            <div className="mt-3 grid grid-cols-[1.4fr_1fr] gap-2">
              <div className="border border-white/10 p-2.5 sm:p-3">
                <div className="flex justify-between"><span className="text-[0.52rem] text-navy-300">Activity overview</span><span className="text-[0.48rem] text-navy-500">Sample chart</span></div>
                <div className="mt-4 flex h-[86px] items-end gap-1.5 border-b border-l border-white/10 px-2">
                  {[30,48,38,66,52,78,61,88,70,96,76,84].map((h,i)=><span key={i} className={`flex-1 ${i===9?"bg-accent-300":"bg-accent-500/45"}`} style={{height:`${h}%`}} />)}
                </div>
                <div className="mt-2 flex justify-between text-[0.45rem] text-navy-600"><span>PHASE 01</span><span>PHASE 02</span><span>PHASE 03</span></div>
              </div>
              <div className="border border-white/10 p-2.5 sm:p-3">
                <span className="text-[0.52rem] text-navy-300">Recent activity</span>
                {["Brief reviewed","Design updated","Task assigned"].map((v,i)=><div key={v} className="mt-3 flex gap-2"><span className={`mt-1 size-1.5 shrink-0 rounded-full ${i===1?"bg-[#c5b48b]":"bg-accent-300"}`} /><span className="text-[0.48rem] leading-relaxed text-navy-400">{v}</span></div>)}
              </div>
            </div>
            <p className="mt-3 text-right text-[0.48rem] uppercase tracking-[0.15em] text-navy-600">Concept interface · Not a live client product</p>
          </div>
        </div>
      </div>
      <div className="absolute -bottom-5 -left-4 hidden border border-white/15 bg-[#e9e5d9] p-3 text-navy-900 shadow-xl sm:block">
        <div className="flex items-center gap-2"><Code2 className="size-4 text-accent-700" /><span className="text-[0.58rem] font-semibold uppercase tracking-[0.13em]">Designed to work</span></div>
        <p className="mt-1 text-[0.55rem] text-navy-600">From first brief to handover</p>
      </div>
    </div>
  );
}

function ServiceVisual({ type }: { type: string }) {
  if (type === "web") return (
    <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-[#e7e5dc] p-5">
      <div className="w-[82%] border border-navy-300 bg-[#f8f6ef] p-2 shadow-xl">
        <div className="flex items-center justify-between border-b border-navy-200 pb-2"><span className="h-1.5 w-14 bg-navy-800" /><span className="flex gap-1"><i className="size-1.5 rounded-full bg-navy-300"/><i className="size-1.5 rounded-full bg-navy-300"/><i className="size-1.5 rounded-full bg-navy-300"/></span></div>
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-2 pt-3"><div><div className="h-2 w-4/5 bg-navy-800"/><div className="mt-2 h-1 w-full bg-navy-200"/><div className="mt-1 h-1 w-3/4 bg-navy-200"/><div className="mt-4 h-5 w-16 bg-accent-600"/></div><div className="flex aspect-[4/3] items-end bg-[#c4cbbd] p-2"><div className="h-1/2 w-full bg-[#87977f]"/></div></div>
      </div>
      <span className="absolute bottom-3 right-3 text-[0.52rem] uppercase tracking-[0.15em] text-navy-500">01 / Interface structure</span>
    </div>
  );
  if (type === "mobile") return (
    <div className="relative flex min-h-[190px] items-center justify-center gap-5 overflow-hidden bg-[#dfe5e7] p-5">
      <div className="w-[94px] rounded-[18px] border-[4px] border-navy-800 bg-[#f8f7f1] p-2 shadow-xl"><div className="mx-auto mb-3 h-1 w-8 rounded-full bg-navy-800"/><div className="h-8 bg-accent-100 p-2"><div className="h-1 w-1/2 bg-accent-700"/></div><div className="mt-2 h-2 w-3/4 bg-navy-200"/><div className="mt-1 h-2 w-full bg-navy-100"/><div className="mt-3 grid grid-cols-2 gap-1"><i className="aspect-square bg-[#b5c1b0]"/><i className="aspect-square bg-[#d9c8aa]"/></div><div className="mt-3 h-5 bg-navy-800"/></div>
      <div className="max-w-[135px]"><p className="font-heading text-xl font-semibold leading-tight text-navy-900">Small screen.<br/>Big purpose.</p><p className="mt-2 text-xs leading-relaxed text-navy-600">Thoughtful flows, clear actions and useful feedback.</p></div>
      <span className="absolute bottom-3 right-3 text-[0.52rem] uppercase tracking-[0.15em] text-navy-500">02 / Mobile experience</span>
    </div>
  );
  if (type === "systems") return (
    <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-[#e8e3d7] p-5">
      <div className="grid w-[88%] grid-cols-[1fr_24px_1fr] items-center gap-2">
        <div className="space-y-2">{["Records","Inventory","People"].map(v=><div key={v} className="border border-navy-200 bg-ivory-50 px-3 py-2 text-[0.58rem] font-semibold text-navy-700">{v}</div>)}</div>
        <div className="flex justify-center text-accent-700"><ArrowRight className="size-5"/></div>
        <div className="border border-navy-300 bg-navy-900 p-3 text-ivory-50"><Database className="size-5 text-accent-300"/><p className="mt-3 text-[0.6rem] font-semibold">One connected system</p><div className="mt-2 h-px bg-white/20"/><p className="mt-2 text-[0.52rem] text-navy-300">Data · Rules · Reports</p></div>
      </div>
      <span className="absolute bottom-3 right-3 text-[0.52rem] uppercase tracking-[0.15em] text-navy-500">03 / Business logic</span>
    </div>
  );
  return (
    <div className="relative flex min-h-[190px] items-center justify-center overflow-hidden bg-[#dfe5e7] p-5">
      <div className="grid w-[90%] grid-cols-3 items-center gap-2">
        {["A request","A workflow","An outcome"].map((v,i)=><div key={v} className={`relative border p-3 text-center ${i===1?"border-accent-500 bg-navy-900 text-ivory-50":"border-navy-200 bg-ivory-50 text-navy-800"}`}><span className="mx-auto flex size-7 items-center justify-center">{i===0?<Search className="size-4"/>:i===1?<Workflow className="size-4 text-accent-300"/>:<Check className="size-4"/>}</span><span className="mt-2 block text-[0.55rem] font-semibold">{v}</span></div>)}
      </div>
      <span className="absolute bottom-3 right-3 text-[0.52rem] uppercase tracking-[0.15em] text-navy-500">04 / Process automation</span>
    </div>
  );
}

function DeliveryMap() {
  const stages = [
    { no:"01", title:"Discover", copy:"Understand the people, process and problem." },
    { no:"02", title:"Shape", copy:"Agree the experience, scope and technical plan." },
    { no:"03", title:"Develop", copy:"Build in clear stages and review working progress." },
    { no:"04", title:"Release", copy:"Test, deploy, document and hand over." },
    { no:"05", title:"Improve", copy:"Support the product as needs evolve." },
  ];
  return <div className="relative mt-12">
    <div className="absolute left-4 right-4 top-5 hidden h-px bg-navy-300 md:block"/>
    <div className="grid gap-7 sm:grid-cols-2 md:grid-cols-5">
      {stages.map((s,i)=><div key={s.no} className="relative">
        <span className="relative z-10 flex size-10 items-center justify-center border border-navy-300 bg-ivory-100 font-heading text-xs font-bold text-accent-700">{s.no}</span>
        <h3 className="mt-5 font-heading text-lg font-semibold text-navy-950">{s.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-navy-600">{s.copy}</p>
      </div>)}
    </div>
  </div>;
}

export default function SoftwareDevelopmentPage() {
  const developmentProjects = projects.filter((p) => p.division === "Software Development");
  const projectArt: Record<string,string> = {
    "inventory-management-system": "/images/projects/project-software.svg",
    "local-business-website": "/images/projects/project-web-app.svg",
  };

  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <div aria-hidden className="absolute inset-0 opacity-40" style={{backgroundImage:"linear-gradient(to right,rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px)",backgroundSize:"88px 88px"}}/>
        <Container className="relative pb-20 pt-9 md:pb-28 md:pt-12">
          <div className="text-xs text-navy-400"><Link href="/" className="hover:text-ivory-100">Home</Link><span className="mx-2">/</span><span className="text-navy-200">Software Development</span></div>
          <div className="mt-12 grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Reveal><p className="kicker text-accent-300">E-School / Software Development</p></Reveal>
              <Reveal delay={0.08}><h1 className="mt-6 max-w-2xl font-heading text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.045em] text-ivory-50 sm:text-6xl lg:text-[4.6rem]">Software that<br/>works the way<br/><span className="text-accent-300">your world does.</span></h1></Reveal>
              <Reveal delay={0.16}><p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200">We design and develop web platforms, mobile applications and custom software around the real work people need to get done.</p></Reveal>
              <Reveal delay={0.22} className="mt-9 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-3 bg-accent-500 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-400">Discuss a project <ArrowUpRight className="size-4"/></Link>
                <Link href="#what-we-build" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 text-sm font-semibold text-ivory-100 transition-colors hover:border-accent-300 hover:text-accent-200">Explore capabilities <ArrowDownRight className="size-4"/></Link>
              </Reveal>
              <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-5 text-[0.62rem] uppercase tracking-[0.16em] text-navy-400"><span>Web applications</span><span>Mobile products</span><span>Custom systems</span><span>Automation</span></div>
            </div>
            <div className="lg:col-span-6"><Reveal delay={0.12}><BrowserProductVisual/></Reveal><p className="mt-8 text-right text-[0.58rem] uppercase tracking-[0.16em] text-navy-500">A visual study of the products we set out to build</p></div>
          </div>
        </Container>
      </header>

      <Section tone="ivoryAlt">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal><p className="kicker text-accent-700">Our point of view</p><h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-navy-950 sm:text-4xl">Good software starts with understanding the work.</h2></Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}><p className="text-lg leading-relaxed text-navy-700">A business does not need technology for its own sake. It needs fewer friction points, clearer information and tools that fit the way its people operate. That is where every project should begin.</p><p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-600">E-School brings together technical education and a software development practice. Our work spans the same foundations we teach: programming, application development, databases and connected systems.</p></Reveal>
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal><div className="relative min-h-[300px] overflow-hidden bg-navy-900">
            <Image src="/images/software-development/development-team.jpg" alt="Development team working together" fill sizes="(min-width: 768px) 60vw, 100vw" className="object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-975/85 via-transparent to-transparent"/>
            <div className="absolute bottom-5 left-5 right-5"><p className="kicker text-accent-200">The work behind the screen</p><p className="mt-2 max-w-md font-heading text-xl font-semibold text-white sm:text-2xl">Thoughtful decisions, careful engineering, useful outcomes.</p></div>
          </div></Reveal>
          <Reveal delay={0.08}><div className="flex h-full flex-col justify-between border border-navy-200 bg-ivory-50 p-7 sm:p-9">
            <div><p className="kicker text-accent-700">A practical standard</p><h3 className="mt-5 font-heading text-2xl font-semibold leading-tight text-navy-950">Clear at every stage.</h3><p className="mt-4 text-sm leading-relaxed text-navy-600">We believe a development engagement should make its decisions visible—not leave the client guessing what is happening behind the scenes.</p></div>
            <ul className="mt-8 space-y-3 border-t border-navy-200 pt-6">{["A written understanding of the requirement","A shared view of scope and priorities","Regular review of working progress","A considered handover"].map(x=><li key={x} className="flex gap-3 text-sm text-navy-700"><Check className="mt-0.5 size-4 shrink-0 text-accent-700"/>{x}</li>)}</ul>
          </div></Reveal>
        </div>
      </Section>

      <Section id="what-we-build">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading kicker="What we build / 01—04" title="Different problems. Purpose-built solutions." lead="Choose the kind of system you need. We start with the job it must do, then shape the right experience and technical approach."/>
          <p className="max-w-xs pb-1 text-xs uppercase leading-relaxed tracking-[0.14em] text-navy-400">Four core areas of development</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service,i)=>{
            const meta=serviceMeta[i]; const Icon=meta.icon;
            return <Reveal key={service.id} delay={0.05*i}>
              <article className="group h-full border border-navy-200 bg-ivory-50 transition-colors hover:border-accent-400">
                <ServiceVisual type={meta.visual}/>
                <div className="p-6 sm:p-8">
                  <div className="flex items-center justify-between gap-4"><span className="flex items-center gap-2 text-[0.62rem] font-semibold tracking-[0.15em] text-accent-700"><Icon className="size-4"/>{meta.label}</span><span className="font-heading text-xs text-navy-400">0{i+1}</span></div>
                  <h3 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-navy-950">{service.title}</h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-600">{service.description}</p>
                  <ul className="mt-6 grid gap-2 border-t border-navy-200 pt-5 sm:grid-cols-2">{service.points.map(point=><li key={point} className="flex items-start gap-2 text-xs leading-relaxed text-navy-700"><span className="mt-1.5 size-1 shrink-0 bg-accent-500"/>{point}</li>)}</ul>
                </div>
              </article>
            </Reveal>;
          })}
        </div>
      </Section>

      <Section tone="navyDeep">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7"><Reveal><p className="kicker text-accent-300">From brief to release</p><h2 className="mt-5 max-w-2xl font-heading text-3xl font-semibold leading-[1.08] tracking-tight text-ivory-50 sm:text-5xl">A process you can follow.<br/><span className="text-accent-300">Progress you can see.</span></h2></Reveal></div>
          <div className="lg:col-span-5"><Reveal delay={0.1}><p className="max-w-md text-base leading-relaxed text-navy-300">Software projects work best when expectations are clear. Our development process is structured to make decisions, progress and responsibilities visible from the first conversation through handover.</p></Reveal></div>
        </div>
        <div className="mt-14 grid gap-4 border-t border-white/15 pt-8 md:grid-cols-5">
          {devProcess.map((step,i)=><Reveal key={step.step} delay={0.04*i}><div className="h-full border-l border-white/15 pl-5"><span className="font-heading text-sm font-semibold tracking-[0.14em] text-accent-300">{step.step}</span><h3 className="mt-5 font-heading text-xl font-semibold text-ivory-50">{step.title}</h3><p className="mt-3 text-sm leading-relaxed text-navy-300">{step.description}</p><div className="mt-6 h-px w-9 bg-accent-400/60"/></div></Reveal>)}
        </div>
        <div className="mt-12 grid gap-4 border border-white/10 bg-white/[0.035] p-5 sm:grid-cols-3 sm:p-7">
          <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-accent-300"/><div><p className="text-sm font-semibold text-ivory-100">Quality and review</p><p className="mt-1 text-xs leading-relaxed text-navy-400">Test the important paths before a release.</p></div></div>
          <div className="flex items-start gap-3"><GitBranch className="mt-0.5 size-5 shrink-0 text-accent-300"/><div><p className="text-sm font-semibold text-ivory-100">Visible progress</p><p className="mt-1 text-xs leading-relaxed text-navy-400">Review working stages and agreed changes.</p></div></div>
          <div className="flex items-start gap-3"><Layers3 className="mt-0.5 size-5 shrink-0 text-accent-300"/><div><p className="text-sm font-semibold text-ivory-100">Handover in mind</p><p className="mt-1 text-xs leading-relaxed text-navy-400">Documentation is part of the product.</p></div></div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5"><SectionHeading kicker="Technology choices" title="The right tools for the job." lead="Our technology experience spans established programming languages, modern application frameworks, databases and cloud services. The stack should serve the product—not the other way around."/></div>
          <div className="lg:col-span-7 space-y-4">
            {techExpertise.map((group,i)=><Reveal key={group.group} delay={0.05*i}><div className="border-t border-navy-300 py-6">
              <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="font-heading text-xl font-semibold text-navy-950">{group.group}</h3><span className="text-[0.6rem] uppercase tracking-[0.15em] text-navy-400">0{i+1}</span></div>
              <div className="mt-4 flex flex-wrap gap-2">{group.items.map(item=><Tag key={item} tone="outline">{item}</Tag>)}</div>
            </div></Reveal>)}
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6"><Reveal><div className="relative aspect-[5/4] overflow-hidden bg-navy-900"><Image src="/images/software-development/team-collaboration.jpg" alt="Team members collaborating during a software project" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover"/><div className="absolute bottom-4 left-4 bg-navy-975/90 px-3 py-2 text-[0.58rem] uppercase tracking-[0.15em] text-accent-200">Collaboration / review / delivery</div></div></Reveal></div>
          <div className="lg:col-span-6"><Reveal delay={0.1}><p className="kicker text-accent-700">Built through collaboration</p><h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">Good development is a conversation, not a hand-off.</h2><p className="mt-5 text-base leading-relaxed text-navy-600">The people who understand the business need to stay part of the process. We make room for questions, demonstrations and decisions so the finished software reflects the problem it was meant to solve.</p><Link href="/contact" className="mt-8 inline-flex items-center gap-3 border-b border-accent-600 pb-2 text-sm font-semibold text-navy-900 transition-colors hover:text-accent-700">Talk through your project <ArrowUpRight className="size-4"/></Link></Reveal></div>
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><p className="kicker text-accent-700">Selected project examples</p><h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-tight text-navy-950 sm:text-4xl">See the kinds of systems we work towards.</h2><p className="mt-4 max-w-xl text-sm leading-relaxed text-navy-600">These are illustrative project examples, not presented as verified client case studies. They show the type of problems and product structures the development team can explore.</p></div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-accent-700 hover:text-accent-800">Open project showcase <ArrowRight className="size-4"/></Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {developmentProjects.map((project,i)=><Reveal key={project.slug} delay={0.06*i}><Link href={`/projects/${project.slug}`} className="group grid h-full border border-navy-200 bg-ivory-50 transition-colors hover:border-accent-400 sm:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[220px] overflow-hidden bg-navy-900"><Image src={projectArt[project.slug]??"/images/projects/project-software.svg"} alt={`Concept visual for ${project.title}`} fill sizes="(min-width: 768px) 25vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"/></div>
            <div className="flex flex-col p-6"><div className="flex items-center justify-between gap-3"><span className="text-[0.6rem] uppercase tracking-[0.15em] text-accent-700">{project.category}</span><span className="text-[0.55rem] uppercase tracking-[0.12em] text-navy-400">Example</span></div><h3 className="mt-4 font-heading text-xl font-semibold leading-tight text-navy-950 group-hover:text-accent-700">{project.title}</h3><p className="mt-3 flex-1 text-sm leading-relaxed text-navy-600">{project.summary}</p><div className="mt-6 flex items-center justify-between border-t border-navy-200 pt-4"><span className="text-xs font-semibold text-navy-700">View project outline</span><MoveUpRight className="size-4 text-accent-700 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></div></div>
          </Link></Reveal>)}
        </div>
      </Section>

      <CTASection
        kicker="Start with the problem"
        title="Have an idea that needs to become a working product?"
        lead="Tell us what you are trying to improve, simplify or build. We can begin with a conversation about the requirement, the people who will use it and the right next step."
        primaryCta={{label:"Discuss a software project",href:"/contact"}}
        secondaryCta={{label:"Explore E-School Academics",href:"/academics"}}
      />
    </>
  );
}
