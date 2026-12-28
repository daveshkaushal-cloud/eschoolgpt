import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight, Wrench, Users, Target } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { aiCourses, getAiCourse } from "@/data/ai-courses";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aiCourses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = getAiCourse(slug);
  if (!course) return {};
  return pageMetadata({
    title: `${course.title} — E-School AI Academy, Bareilly`,
    description: course.summary,
    path: `/ai-academy/${course.slug}`,
    keywords: ["AI course Bareilly", course.title.toLowerCase(), "AI academy Bareilly"],
  });
}

export default async function AiCoursePage({ params }: Params) {
  const { slug } = await params;
  const course = getAiCourse(slug);
  if (!course) notFound();

  const others = aiCourses.filter((c) => c.slug !== course.slug);

  if (course.slug === "ai-for-research") {
    return <ResearchCoursePage course={course} others={others} />;
  }

  if (course.slug === "ai-for-design") {
    return <DesignCoursePage course={course} others={others} />;
  }

  if (course.slug === "ai-for-video-and-content-creation") {
    return <VideoContentCoursePage course={course} others={others} />;
  }

  if (course.slug === "ai-automation-and-agents") {
    return <AutomationAgentsCoursePage course={course} others={others} />;
  }

  return (
    <>
      <PageHero
        lime
        kicker={`AI Academy · Programme ${course.number}`}
        title={course.title}
        lead={course.tagline}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "AI Academy", href: "/ai-academy" },
          { label: course.title },
        ]}
        primaryCta={{ label: "Enquire About This Programme", href: "/contact" }}
        secondaryCta={{ label: "All AI Programmes", href: "/ai-academy" }}
      >
        <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2.5">
          <Tag tone="dark">E-School AI Academy</Tag>
          <Tag tone="dark">Dedicated AI division</Tag>
          <Tag tone="dark">Summer Internship</Tag>
        </Reveal>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ---- Main ---- */}
          <div className="lg:col-span-7">
            <SectionHeading
              lime
              kicker="Programme Overview"
              title="What this programme is."
            />
            <Reveal delay={0.1} className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              {course.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-12">
              <SectionHeading kicker="What You Learn" title="The capabilities this programme builds." />
            </Reveal>
            <ul className="mt-8 divide-y divide-navy-200/70 border-y border-navy-200/70">
              {course.whatYouLearn.map((item, i) => (
                <Reveal as="li" key={item} delay={0.04 * i}>
                  <div className="flex items-start gap-4 py-4">
                    <CheckCircle2 aria-hidden className="mt-1 size-5 shrink-0 text-lime-600" />
                    <p className="text-[0.95rem] leading-relaxed text-navy-700">{item}</p>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.16} className="mt-12">
              <SectionHeading kicker="Practice" title="How the learning is applied." />
            </Reveal>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {course.practice.map((item, i) => (
                <Reveal key={item} delay={0.05 * i}>
                  <div className="h-full border border-navy-200/70 bg-ivory-100/50 p-5">
                    <span className="kicker text-accent-600">Lab {String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-navy-700">{item}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* ---- Sidebar ---- */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 lg:space-y-8">
              <Reveal>
                <div className="border border-lime-600/40 bg-ivory-100/60 p-7">
                  <p className="kicker text-lime-700">Programme at a glance</p>
                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <Target aria-hidden className="mt-0.5 size-4.5 shrink-0 text-lime-600" />
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-navy-900">Division</dt>
                        <dd className="text-[0.85rem] text-navy-600">E-School AI Academy — dedicated classes &amp; faculty</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users aria-hidden className="mt-0.5 size-4.5 shrink-0 text-lime-600" />
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-navy-900">Suited to</dt>
                        <dd className="text-[0.85rem] leading-relaxed text-navy-600">{course.suitedTo}</dd>
                      </div>
                    </div>
                  </dl>
                  {course.duration ? <div className="mt-6 border-t border-ivory-300 pt-5"><p className="text-[0.8rem] font-semibold text-navy-900">Internship format</p><p className="mt-1 text-[0.85rem] text-navy-600">{course.duration} · {course.classesPerWeek} classes per week · approximately 12 classes</p></div> : null}
                  <div className="mt-6 border-t border-ivory-300 pt-5">
                    <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-navy-900">
                      <Wrench aria-hidden className="size-4 text-lime-600" />
                      Tools students work with
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {course.tools.map((tool) => (
                        <Tag key={tool} tone="muted">{tool}</Tag>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="border border-navy-200/70 p-7">
                  <p className="kicker text-navy-400">Continue the path</p>
                  <ul className="mt-4 space-y-3">
                    {others.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/ai-academy/${other.slug}`}
                          className="group flex items-center justify-between gap-3 text-[0.92rem] text-navy-700 transition-colors hover:text-lime-700"
                        >
                          <span>
                            <span className="mr-2 text-[0.72rem] font-bold text-lime-600">{other.number}</span>
                            {other.title}
                          </span>
                          <ArrowRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <InfoNote>
                This Summer Internship track is planned for up to six weeks with two classes per week. Exact dates, fees and enrolment availability are confirmed by E-School.
              </InfoNote>
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        lime
        kicker="AI Academy Enquiry"
        title={`Ask about ${course.title}.`}
        lead={`Tell us your background and what you want AI to do for you — we'll confirm the programme's current status, structure and next steps at enquiry.`}
        primaryCta={{ label: "Enquire Now", href: "/contact" }}
        secondaryCta={{ label: "Back to AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}


function DesignDirectionBoard() {
  return (
    <div className="relative mx-auto w-full max-w-[650px] py-4 sm:py-7">
      <div className="absolute -right-5 top-5 size-44 rounded-full bg-lime-300/10 blur-3xl" aria-hidden />
      <div className="relative border border-white/15 bg-[#e9e6dc] p-4 text-navy-950 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-navy-300 pb-3"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-navy-600">Creative direction / working board</p><p className="font-heading text-sm italic text-lime-800">Studio study 04</p></div>
        <div className="mt-4 grid grid-cols-[1.08fr_.92fr] gap-3 sm:gap-4">
          <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-[#263b36] p-4 text-[#f3eee2] sm:min-h-[270px] sm:p-5"><div className="absolute -right-8 top-10 size-40 rounded-full border border-[#d5dfb7]/50"/><div className="absolute -right-1 top-20 size-28 rounded-full bg-[#c5d48c] mix-blend-screen"/><div className="absolute right-12 top-28 h-28 w-20 -rotate-[22deg] border border-[#f3eee2]/70"/><div className="relative z-10 text-[8px] font-bold uppercase tracking-[.2em] text-[#d5dfb7]">Concept / 01</div><div className="relative z-10 max-w-[190px]"><p className="font-heading text-3xl font-semibold leading-[.98] sm:text-4xl">Make room for ideas.</p><p className="mt-3 max-w-[160px] text-[9px] leading-relaxed text-[#e2e4d7]/80">A visual direction shaped by message, mood and audience.</p></div><div className="relative z-10 flex items-center justify-between border-t border-white/20 pt-3 text-[8px] uppercase tracking-widest text-[#d5dfb7]"><span>Art direction</span><span>01 — 04</span></div></div>
          <div className="grid grid-rows-[1fr_auto] gap-3 sm:gap-4"><div className="relative min-h-[135px] overflow-hidden bg-[#d5b89a] p-3 sm:min-h-[160px]"><div className="absolute -right-5 top-5 size-32 rotate-12 border-[14px] border-[#f4eee2]"/><div className="absolute bottom-5 left-5 h-20 w-14 -rotate-12 bg-[#a54e38] shadow-lg"/><div className="absolute bottom-4 right-4 size-14 rounded-full bg-[#e8d7b8]"/><span className="relative text-[8px] font-bold uppercase tracking-widest text-[#503b31]">Image study</span></div><div className="border border-navy-300 bg-[#f8f6ef] p-3 sm:p-4"><p className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">Palette / material</p><div className="mt-3 flex gap-1.5"><span className="h-8 flex-1 bg-[#263b36]"/><span className="h-8 flex-1 bg-[#c5d48c]"/><span className="h-8 flex-1 bg-[#a54e38]"/><span className="h-8 flex-1 bg-[#d5b89a]"/><span className="h-8 flex-1 border border-navy-200 bg-[#f4eee2]"/></div><p className="mt-2 text-[8px] text-navy-500">Contrast · warmth · consistency</p></div></div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3"><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">01 / Type</p><p className="mt-2 font-heading text-xl leading-none">Aa</p><p className="mt-1 text-[8px] text-navy-500">Hierarchy &amp; voice</p></div><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">02 / Layout</p><div className="mt-2 grid grid-cols-3 gap-1"><span className="h-5 bg-navy-300"/><span className="col-span-2 h-5 bg-lime-700/60"/><span className="col-span-3 h-2 bg-navy-200"/></div><p className="mt-1 text-[8px] text-navy-500">Balance &amp; rhythm</p></div><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">03 / Finish</p><div className="mt-2 flex items-center gap-1"><span className="size-5 rounded-full border border-navy-300"/><span className="h-px flex-1 bg-navy-300"/><span className="size-3 bg-lime-700"/></div><p className="mt-1 text-[8px] text-navy-500">Polish &amp; export</p></div></div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy-300 pt-3"><span className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">AI explores. The designer decides.</span><span className="text-[9px] font-semibold text-lime-800">BRIEF → DESIGN SYSTEM</span></div>
      </div>
    </div>
  );
}

function DesignCoursePage({ course, others }: { course: ResearchCourse; others: ResearchCourse[] }) {
  const skills = [
    ["01", "Read the brief", "Identify the audience, message, constraints and the one thing the design must communicate."],
    ["02", "Build a visual direction", "Explore references, mood, colour and composition before generating assets."],
    ["03", "Direct image models", "Write precise prompts, control visual details and iterate towards a deliberate result."],
    ["04", "Design with hierarchy", "Use typography, spacing, contrast and layout to make information clear."],
    ["05", "Refine the output", "Edit, retouch, crop and correct generated assets instead of accepting the first result."],
    ["06", "Prepare usable files", "Keep visual consistency and organise assets for the format and platform they are made for."],
  ];
  const workflow = [
    ["01", "Brief", "Define the audience, objective and message. Decide what success should look like."],
    ["02", "Explore", "Use AI to explore references, art directions, image treatments and layout possibilities."],
    ["03", "Compose", "Bring the strongest ideas together with typography, colour, grid and visual hierarchy."],
    ["04", "Refine", "Edit details, check consistency and prepare a considered final asset."],
  ];
  return <>
    <header className="relative overflow-hidden bg-navy-975 text-ivory-50"><div aria-hidden className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100px 100%"}}/><div className="relative mx-auto max-w-7xl px-5 pb-20 pt-9 sm:px-8 lg:px-12 lg:pb-28">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[11px] text-navy-300"><Link href="/">Home</Link><span>/</span><Link href="/ai-academy">AI Academy</Link><span>/</span><span className="text-lime-300">{course.title}</span></nav>
      <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[.88fr_1.12fr]"><div><p className="kicker text-lime-300">AI ACADEMY / PROGRAMME 04</p><h1 className="mt-5 max-w-xl font-heading text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Give ideas<br/><span className="text-lime-300">a visual form.</span></h1><p className="mt-7 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">Learn to combine design fundamentals with AI-assisted concepting, image creation and editing. Build visual work with intention—not just better prompts.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 bg-lime-300 px-5 text-sm font-bold text-navy-950 hover:bg-lime-200">Enquire about this programme <ArrowRight className="size-4"/></Link><Link href="/ai-academy" className="inline-flex min-h-12 items-center border border-white/25 px-5 text-sm font-semibold">Explore all programmes</Link></div><div className="mt-10 flex flex-wrap gap-5 border-t border-white/15 pt-5 text-[9px] font-bold uppercase tracking-widest text-navy-300"><span>Design foundations</span><span>AI-assisted making</span><span>Human art direction</span></div></div><DesignDirectionBoard/></div>
    </div></header>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="kicker text-lime-700">The creative principle</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">AI can generate options. Design gives them a reason to exist.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-600">{course.overview.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20"><div className="lg:sticky lg:top-28 lg:self-start"><p className="kicker text-lime-700">01 / Skills and capabilities</p><h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">What you will learn.</h2><p className="mt-6 max-w-md text-base leading-relaxed text-navy-600">The strongest results come from a designer who can brief clearly, recognise visual quality and improve what the tools produce.</p><div className="mt-9 border-y border-navy-200 py-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-navy-400">A useful design lens</p><div className="mt-4 grid grid-cols-3 gap-2"><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">01</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Intent</p></div><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">02</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Form</p></div><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">03</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Finish</p></div></div></div><p className="mt-5 max-w-sm text-xs leading-relaxed text-navy-500">AI output is a starting material. Visual judgement, accessibility, originality and final quality still need a human designer.</p></div>
      <div className="border-t border-navy-300">{skills.map(([n,t,d])=><article key={n} className="group grid gap-4 border-b border-navy-300 py-6 sm:grid-cols-[64px_1fr] sm:items-start sm:gap-6 sm:py-7"><span className="font-heading text-3xl font-semibold tracking-tight text-lime-700/80 transition-colors group-hover:text-lime-700">{n}</span><div><h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl">{t}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{d}</p></div></article>)}</div>
    </div></Section>
    <Section><div className="flex flex-col gap-5 border-b border-navy-200 pb-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="kicker text-lime-700">02 / The working process</p><h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">From a rough brief to a resolved design.</h2></div><p className="max-w-sm text-sm leading-relaxed text-navy-600">A repeatable process helps students move beyond one-off generated images and create work that holds together.</p></div><div className="mt-8 grid gap-0 md:grid-cols-4">{workflow.map(([n,t,d],i)=><article key={n} className="relative border-l border-navy-200 py-5 pl-5 pr-5 md:min-h-[220px] md:border-l-0 md:border-t md:pl-5"><span className="font-heading text-4xl font-semibold text-lime-700/80">{n}</span><h3 className="mt-5 font-heading text-xl font-semibold text-navy-950">{t}</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">{d}</p>{i<3&&<span aria-hidden className="absolute right-4 top-8 hidden text-xl text-lime-700 md:block">↗</span>}</article>)}</div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16"><div><p className="kicker text-lime-700">03 / Studio assignments</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">Make work. Not just experiments.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Practice is built around realistic creative briefs. The exact assignments and tools can be confirmed by the Academy as the programme is finalised.</p></div><div className="grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2"><article className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">01 / Brand</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">A visual identity direction</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">Explore a brand mood, palette, typography and a consistent set of visual assets.</p></article><article className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">02 / Campaign</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">A social campaign set</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">Create a family of related posts with a clear message and recognisable visual language.</p></article><article className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">03 / Interface</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">A UI concept study</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">Explore interface layouts and visual directions before refining a considered mockup.</p></article><article className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">04 / Presentation</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">A story-led presentation</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">Turn information into a visual narrative with hierarchy, pacing and supporting imagery.</p></article></div></div></Section>
    <Section><div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]"><div><p className="kicker text-lime-700">Programme details</p><h2 className="mt-4 font-heading text-3xl font-semibold">Who this is for.</h2></div><div><p className="max-w-2xl text-base leading-relaxed text-navy-700">{course.suitedTo}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-navy-400">Tool categories explored</p><div className="mt-3 flex flex-wrap gap-2">{course.tools.map(t=><Tag key={t} tone="muted">{t}</Tag>)}</div></div></div><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="kicker text-navy-400">Continue exploring</p><div className="mt-4 space-y-3">{others.slice(0,3).map(o=><Link key={o.slug} href={`/ai-academy/${o.slug}`} className="flex items-center justify-between border-b border-navy-200 py-3 text-sm font-semibold text-navy-800 hover:text-lime-700"><span>{o.number} / {o.title}</span><ArrowRight className="size-4"/></Link>)}</div></div><div className="border-l-2 border-lime-500 pl-5"><p className="text-xs font-semibold text-navy-900">Programme status</p><p className="mt-2 text-sm leading-relaxed text-navy-600">This is a proposed AI Academy programme area. Fees, duration, certification and faculty allocation are confirmed by E-School management before enrolment opens.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-700">Ask for current details <ArrowRight className="size-4"/></Link></div></div></Section>
    <CTASection lime kicker="AI Academy / Enquiry" title="Turn your ideas into considered visual work." lead="Tell us what you want to create. E-School can confirm the programme's current status, structure and next steps at enquiry." primaryCta={{label:"Enquire Now",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}}/>
  </>;
}


function VideoProductionBoard() {
  return (
    <div className="relative mx-auto w-full max-w-[660px] py-4 sm:py-7">
      <div className="absolute -left-5 bottom-8 size-44 rounded-full bg-lime-300/10 blur-3xl" aria-hidden />
      <div className="relative border border-white/15 bg-[#e9e6dc] p-4 text-navy-950 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-navy-300 pb-3"><p className="text-[9px] font-bold uppercase tracking-[.18em] text-navy-600">Content studio / edit session</p><p className="font-heading text-sm italic text-lime-800">Sequence 05</p></div>
        <div className="mt-4 grid grid-cols-[1.2fr_.8fr] gap-3 sm:gap-4">
          <div className="relative min-h-[190px] overflow-hidden bg-[#263b36] sm:min-h-[230px]">
            <div className="absolute inset-0 opacity-70" style={{backgroundImage:"linear-gradient(135deg, transparent 48%, rgba(226,220,196,.28) 49%, transparent 50%), linear-gradient(25deg, transparent 58%, rgba(197,212,140,.55) 59%, transparent 60%)"}}/>
            <div className="absolute bottom-0 left-0 h-[48%] w-full bg-[#172a27]"/>
            <div className="absolute bottom-[22%] left-[12%] h-20 w-12 -rotate-6 border border-[#d5dfb7]/70 bg-[#a54e38] sm:h-28 sm:w-16"/>
            <div className="absolute bottom-[22%] right-[17%] h-16 w-16 rounded-full border-[8px] border-[#d5b89a] bg-[#263b36] sm:h-20 sm:w-20"/>
            <div className="absolute left-4 top-4 text-[8px] font-bold uppercase tracking-[.18em] text-[#e9e6dc]">Frame 08 / 24</div>
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between"><span className="font-heading text-2xl font-semibold text-[#f4eee2] sm:text-3xl">Tell it visually.</span><span className="text-[8px] uppercase tracking-widest text-[#d5dfb7]">Preview</span></div>
          </div>
          <div className="flex flex-col justify-between border border-navy-300 bg-[#f8f6ef] p-3 sm:p-4">
            <div><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">Story / 01</p><p className="mt-3 font-heading text-xl font-semibold leading-tight sm:text-2xl">One clear idea. A sequence that earns attention.</p></div>
            <div className="mt-4 space-y-2"><div className="h-1.5 w-full bg-navy-200"/><div className="h-1.5 w-4/5 bg-navy-200"/><div className="h-1.5 w-2/3 bg-navy-200"/></div>
            <p className="mt-4 text-[8px] font-bold uppercase tracking-widest text-navy-500">Script · shot · sound</p>
          </div>
        </div>
        <div className="mt-4 border border-navy-300 bg-[#f8f6ef] p-3 sm:p-4">
          <div className="flex items-center justify-between"><p className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">Edit timeline / illustrative</p><p className="text-[8px] text-navy-500">00:00 — 00:24</p></div>
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center gap-2"><span className="w-10 text-[8px] font-bold text-navy-500">VIDEO</span><div className="flex h-8 flex-1 gap-1"><span className="flex-1 bg-[#263b36]"/><span className="flex-[1.3] bg-[#a54e38]"/><span className="flex-1 bg-[#8d9b70]"/><span className="flex-[.8] bg-[#263b36]"/></div></div>
            <div className="flex items-center gap-2"><span className="w-10 text-[8px] font-bold text-navy-500">AUDIO</span><div className="flex h-8 flex-1 items-center gap-[2px] overflow-hidden bg-[#e4e1d7] px-2">{Array.from({length:46},(_,i)=><span key={i} className="w-[3px] shrink-0 bg-lime-800/80" style={{height:(5+((i*17+11)%19))+"px"}}/>)}</div></div>
            <div className="flex items-center gap-2"><span className="w-10 text-[8px] font-bold text-navy-500">TEXT</span><div className="flex h-6 flex-1 gap-1"><span className="flex-[1.2] bg-[#d5b89a]"/><span className="flex-1 bg-[#d5b89a]"/><span className="flex-[.7] bg-[#d5b89a]"/></div></div>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3"><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">01 / Story</p><p className="mt-1 font-heading text-base">Script</p></div><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">02 / Picture</p><p className="mt-1 font-heading text-base">Edit</p></div><div className="border border-navy-300 bg-[#f8f6ef] p-2.5"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">03 / Sound</p><p className="mt-1 font-heading text-base">Polish</p></div></div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy-300 pt-3"><span className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">A production pipeline, not a magic button</span><span className="text-[9px] font-semibold text-lime-800">IDEA → PUBLISHED STORY</span></div>
      </div>
    </div>
  );
}

function VideoContentCoursePage({ course, others }: { course: ResearchCourse; others: ResearchCourse[] }) {
  const skills = [
    ["01", "Find the story", "Choose an audience, purpose and angle before deciding on a format or tool."],
    ["02", "Plan and script", "Turn an idea into a clear outline, hook, sequence and script with AI as a drafting partner."],
    ["03", "Create the ingredients", "Explore visuals, voice, supporting footage and other media while checking quality and usage rights."],
    ["04", "Edit with intention", "Shape pacing, transitions, captions and sound so every element supports the message."],
    ["05", "Package for people", "Develop titles, thumbnails, descriptions and versions suited to the intended platform."],
    ["06", "Review responsibly", "Check facts, accessibility, consent and synthetic-media disclosure before publishing."],
  ];
  const stages = [
    ["01", "Plan", "Research the subject, define the audience and map the story before production begins."],
    ["02", "Produce", "Create or source the visual, spoken and written ingredients for the piece."],
    ["03", "Edit", "Assemble the sequence, refine sound and pacing, and make the message easy to follow."],
    ["04", "Publish", "Prepare captions and packaging, review the final work and adapt it for its destination."],
  ];
  const deliverables = [
    ["01 / Short video", "A story in under a minute", "Develop a focused idea into a short, well-paced video with a clear opening and finish."],
    ["02 / Audio", "A useful audio piece", "Create a concise spoken format with a script, clean voice track and supporting sound."],
    ["03 / Written", "A connected content series", "Plan a set of related posts or articles with a consistent voice and human editing."],
    ["04 / Campaign", "A multi-format release", "Adapt one central idea into video, copy and visual assets that feel like one campaign."],
  ];
  return <>
    <header className="relative overflow-hidden bg-navy-975 text-ivory-50"><div aria-hidden className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100px 100%"}}/><div className="relative mx-auto max-w-7xl px-5 pb-20 pt-9 sm:px-8 lg:px-12 lg:pb-28">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[11px] text-navy-300"><Link href="/">Home</Link><span>/</span><Link href="/ai-academy">AI Academy</Link><span>/</span><span className="text-lime-300">{course.title}</span></nav>
      <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[.88fr_1.12fr]"><div><p className="kicker text-lime-300">AI ACADEMY / PROGRAMME 05</p><h1 className="mt-5 max-w-xl font-heading text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Make content<br/><span className="text-lime-300">worth watching.</span></h1><p className="mt-7 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">Learn to plan, produce and refine video, audio and written content with AI supporting the workflow—from the first idea to the final edit.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 bg-lime-300 px-5 text-sm font-bold text-navy-950 hover:bg-lime-200">Enquire about this programme <ArrowRight className="size-4"/></Link><Link href="/ai-academy" className="inline-flex min-h-12 items-center border border-white/25 px-5 text-sm font-semibold">Explore all programmes</Link></div><div className="mt-10 flex flex-wrap gap-5 border-t border-white/15 pt-5 text-[9px] font-bold uppercase tracking-widest text-navy-300"><span>Story &amp; scripting</span><span>Video &amp; audio</span><span>Human-led editing</span></div></div><VideoProductionBoard/></div>
    </div></header>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="kicker text-lime-700">The production principle</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">AI can speed up production. A good story gives people a reason to stay.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-600">{course.overview.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20"><div className="lg:sticky lg:top-28 lg:self-start"><p className="kicker text-lime-700">01 / Skills and capabilities</p><h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">What you will learn.</h2><p className="mt-6 max-w-md text-base leading-relaxed text-navy-600">A strong content workflow connects the idea, the craft and the audience. Students learn to use AI at each stage without losing the human point of view.</p><div className="mt-9 border-y border-navy-200 py-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-navy-400">The content chain</p><div className="mt-4 flex items-center gap-2"><span className="flex-1 border border-navy-300 bg-ivory-50 p-2 text-center font-heading text-sm text-lime-700">Idea</span><span className="text-lime-700">→</span><span className="flex-1 border border-navy-300 bg-ivory-50 p-2 text-center font-heading text-sm text-lime-700">Make</span><span className="text-lime-700">→</span><span className="flex-1 border border-navy-300 bg-ivory-50 p-2 text-center font-heading text-sm text-lime-700">Share</span></div></div><p className="mt-5 max-w-sm text-xs leading-relaxed text-navy-500">Synthetic voices and imagery require care. Consent, accuracy, rights and disclosure matter as much as production speed.</p></div><div className="border-t border-navy-300">{skills.map(([n,t,d])=><article key={n} className="group grid gap-4 border-b border-navy-300 py-6 sm:grid-cols-[64px_1fr] sm:items-start sm:gap-6 sm:py-7"><span className="font-heading text-3xl font-semibold tracking-tight text-lime-700/80 transition-colors group-hover:text-lime-700">{n}</span><div><h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl">{t}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{d}</p></div></article>)}</div></div></Section>
    <Section><div className="flex flex-col gap-5 border-b border-navy-200 pb-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="kicker text-lime-700">02 / The production workflow</p><h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">From first thought to final publish.</h2></div><p className="max-w-sm text-sm leading-relaxed text-navy-600">A clear process keeps the content coherent, even when different AI tools support different parts of the work.</p></div><div className="mt-8 grid gap-0 md:grid-cols-4">{stages.map(([n,t,d],i)=><article key={n} className="relative border-l border-navy-200 py-5 pl-5 pr-5 md:min-h-[220px] md:border-l-0 md:border-t md:pl-5"><span className="font-heading text-4xl font-semibold text-lime-700/80">{n}</span><h3 className="mt-5 font-heading text-xl font-semibold text-navy-950">{t}</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">{d}</p>{i<3&&<span aria-hidden className="absolute right-4 top-8 hidden text-xl text-lime-700 md:block">↗</span>}</article>)}</div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16"><div><p className="kicker text-lime-700">03 / Studio assignments</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">One idea. More than one format.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Practice moves beyond isolated AI outputs. Students work towards complete pieces with a clear audience, purpose and editorial finish.</p></div><div className="grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2">{deliverables.map(([n,t,d])=><article key={n} className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">{n}</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">{t}</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">{d}</p></article>)}</div></div></Section>
    <Section><div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]"><div><p className="kicker text-lime-700">Programme details</p><h2 className="mt-4 font-heading text-3xl font-semibold">Who this is for.</h2></div><div><p className="max-w-2xl text-base leading-relaxed text-navy-700">{course.suitedTo}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-navy-400">Tool categories explored</p><div className="mt-3 flex flex-wrap gap-2">{course.tools.map(t=><Tag key={t} tone="muted">{t}</Tag>)}</div></div></div><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="kicker text-navy-400">Continue exploring</p><div className="mt-4 space-y-3">{others.slice(0,3).map(o=><Link key={o.slug} href={`/ai-academy/${o.slug}`} className="flex items-center justify-between border-b border-navy-200 py-3 text-sm font-semibold text-navy-800 hover:text-lime-700"><span>{o.number} / {o.title}</span><ArrowRight className="size-4"/></Link>)}</div></div><div className="border-l-2 border-lime-500 pl-5"><p className="text-xs font-semibold text-navy-900">Programme status</p><p className="mt-2 text-sm leading-relaxed text-navy-600">This is a proposed AI Academy programme area. Fees, duration, certification and faculty allocation are confirmed by E-School management before enrolment opens.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-700">Ask for current details <ArrowRight className="size-4"/></Link></div></div></Section>
    <CTASection lime kicker="AI Academy / Enquiry" title="Create something people want to watch, read or hear." lead="Tell us what kind of content you want to make. E-School can confirm the programme's current status, structure and next steps at enquiry." primaryCta={{label:"Enquire Now",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}}/>
  </>;
}


function AutomationFlowBoard() {
  return (
    <div className="relative mx-auto w-full max-w-[670px] py-4 sm:py-7">
      <div className="absolute -right-4 top-8 size-44 rounded-full bg-lime-300/10 blur-3xl" aria-hidden />
      <div className="relative overflow-hidden border border-white/15 bg-[#e9e6dc] p-4 text-navy-950 shadow-2xl sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy-300 pb-3">
          <p className="text-[9px] font-bold uppercase tracking-[.18em] text-navy-600">Workflow architecture / live concept</p>
          <span className="inline-flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-lime-800"><span className="size-2 rounded-full bg-lime-600"/> Human-approved flow</span>
        </div>
        <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
          <div className="border border-navy-300 bg-[#f8f6ef] p-3 sm:p-4">
            <p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">01 / Trigger</p>
            <div className="mt-3 flex size-9 items-center justify-center bg-navy-950 text-lime-300"><span className="font-heading text-xl">↳</span></div>
            <p className="mt-3 font-heading text-base font-semibold sm:text-lg">New request</p>
            <p className="mt-1 text-[9px] leading-relaxed text-navy-500">A form, message or scheduled event</p>
          </div>
          <div className="text-xl text-lime-700">→</div>
          <div className="border border-lime-700/40 bg-[#dce4c6] p-3 sm:p-4">
            <p className="text-[8px] font-bold uppercase tracking-widest text-lime-900">02 / AI step</p>
            <div className="mt-3 flex size-9 items-center justify-center bg-lime-800 text-ivory-50"><span className="font-heading text-xl">✳</span></div>
            <p className="mt-3 font-heading text-base font-semibold sm:text-lg">Interpret</p>
            <p className="mt-1 text-[9px] leading-relaxed text-navy-600">Understand, classify and prepare</p>
          </div>
        </div>
        <div className="mx-auto flex h-8 w-px bg-navy-400"/>
        <div className="mx-auto max-w-[390px] border border-navy-300 bg-[#f8f6ef] p-3 text-center sm:p-4">
          <p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">03 / Decision gate</p>
          <p className="mt-2 font-heading text-lg font-semibold">Is the result reliable?</p>
          <div className="mt-2 flex justify-center gap-2 text-[8px] font-bold uppercase tracking-widest"><span className="border border-lime-700/40 bg-lime-100 px-3 py-1 text-lime-900">Yes · continue</span><span className="border border-navy-300 px-3 py-1 text-navy-600">Review · ask</span></div>
        </div>
        <div className="mx-auto h-7 w-px bg-navy-400"/>
        <div className="grid grid-cols-2 gap-3">
          <div className="border border-navy-300 bg-[#f8f6ef] p-3 sm:p-4"><p className="text-[8px] font-bold uppercase tracking-widest text-lime-800">04 / Connect</p><div className="mt-3 flex gap-1.5"><span className="flex size-7 items-center justify-center bg-navy-950 text-[10px] text-white">D</span><span className="flex size-7 items-center justify-center border border-navy-300 text-[10px]">↔</span><span className="flex size-7 items-center justify-center bg-[#c5d48c] text-[10px]">T</span></div><p className="mt-2 font-heading text-base font-semibold">Use a tool</p><p className="mt-1 text-[9px] leading-relaxed text-navy-500">Retrieve, update or route information</p></div>
          <div className="border border-navy-300 bg-[#263b36] p-3 text-[#f3eee2] sm:p-4"><p className="text-[8px] font-bold uppercase tracking-widest text-[#d5dfb7]">05 / Outcome</p><div className="mt-3 flex size-7 items-center justify-center bg-[#c5d48c] text-navy-950">✓</div><p className="mt-2 font-heading text-base font-semibold">Human hand-off</p><p className="mt-1 text-[9px] leading-relaxed text-[#e2e4d7]/75">A clear result, ready to review</p></div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy-300 pt-3"><span className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">Automate the repeatable. Review the important.</span><span className="text-[9px] font-semibold text-lime-800">INPUT → DECISION → ACTION</span></div>
      </div>
    </div>
  );
}

function AutomationAgentsCoursePage({ course, others }: { course: ResearchCourse; others: ResearchCourse[] }) {
  const skills = [
    ["01", "Map a repeatable workflow", "Break a recurring task into a trigger, inputs, rules, actions and a useful finish."],
    ["02", "Connect tools and information", "Pass data between forms, documents, apps and services with clear permissions."],
    ["03", "Give an agent a job", "Write bounded instructions, define available tools and specify what a good result looks like."],
    ["04", "Build a grounded assistant", "Connect a chatbot to selected documents and knowledge, then check whether its answers are supported."],
    ["05", "Test the whole system", "Try normal, incomplete and unexpected inputs; inspect outputs, logs and failure paths."],
    ["06", "Keep people in control", "Add approval steps, access limits and escalation rules wherever a decision needs human judgement."],
  ];
  const stages = [
    ["01", "Observe", "Choose a real recurring task and understand its inputs, exceptions and intended outcome."],
    ["02", "Design", "Map the steps, decide what should be deterministic and where AI adds value."],
    ["03", "Build", "Connect the tools, instructions and data sources into a working automation or assistant."],
    ["04", "Test & govern", "Check edge cases, add human review and document how the system behaves when something fails."],
  ];
  const projects = [
    ["01 / Workflow", "A task that moves itself forward", "Automate a repeatable hand-off, such as collecting information, organising it and notifying the right person."],
    ["02 / Knowledge assistant", "Answers grounded in documents", "Create a small assistant that responds from a selected set of reference material and makes uncertainty visible."],
    ["03 / Agent pattern", "A sequence with checkpoints", "Build a multi-step task that can use tools, verify intermediate results and pause for approval."],
    ["04 / Capstone", "Solve a recurring real-world task", "Present the workflow, its boundaries, test cases and the points where a person stays in control."],
  ];
  return <>
    <header className="relative overflow-hidden bg-navy-975 text-ivory-50"><div aria-hidden className="absolute inset-0 opacity-25" style={{backgroundImage:"linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100px 100%"}}/><div className="relative mx-auto max-w-7xl px-5 pb-20 pt-9 sm:px-8 lg:px-12 lg:pb-28">
      <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[11px] text-navy-300"><Link href="/">Home</Link><span>/</span><Link href="/ai-academy">AI Academy</Link><span>/</span><span className="text-lime-300">{course.title}</span></nav>
      <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[.88fr_1.12fr]"><div><p className="kicker text-lime-300">AI ACADEMY / PROGRAMME 06</p><h1 className="mt-5 max-w-xl font-heading text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Make AI do<br/><span className="text-lime-300">useful work.</span></h1><p className="mt-7 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">Learn to connect tools, information and AI into practical workflows, chatbots and agent systems—with testing and human oversight built in.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 bg-lime-300 px-5 text-sm font-bold text-navy-950 hover:bg-lime-200">Enquire about this programme <ArrowRight className="size-4"/></Link><Link href="/ai-academy" className="inline-flex min-h-12 items-center border border-white/25 px-5 text-sm font-semibold">Explore all programmes</Link></div><div className="mt-10 flex flex-wrap gap-5 border-t border-white/15 pt-5 text-[9px] font-bold uppercase tracking-widest text-navy-300"><span>Workflow design</span><span>Chatbots &amp; agents</span><span>Human oversight</span></div></div><AutomationFlowBoard/></div>
    </div></header>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="kicker text-lime-700">The automation principle</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">Automation is not about removing people. It is about removing avoidable repetition.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-600">{course.overview.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20"><div className="lg:sticky lg:top-28 lg:self-start"><p className="kicker text-lime-700">01 / Skills and capabilities</p><h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">What you will learn.</h2><p className="mt-6 max-w-md text-base leading-relaxed text-navy-600">The goal is not to connect as many tools as possible. It is to design a dependable system around a real task, with clear limits and a sensible human checkpoint.</p><div className="mt-9 border-y border-navy-200 py-5"><p className="text-[10px] font-bold uppercase tracking-[.16em] text-navy-400">A reliable system has four parts</p><div className="mt-4 grid grid-cols-2 gap-2"><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">01</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Clear input</p></div><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">02</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Defined logic</p></div><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">03</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Checked action</p></div><div className="border border-navy-200 bg-ivory-50 p-3"><span className="font-heading text-2xl text-lime-700">04</span><p className="mt-1 text-[9px] font-bold uppercase tracking-wider text-navy-700">Human review</p></div></div></div><p className="mt-5 max-w-sm text-xs leading-relaxed text-navy-500">Agents can make mistakes or encounter unexpected inputs. Permissions, testing and approval gates are part of the design—not optional extras.</p></div><div className="border-t border-navy-300">{skills.map(([n,t,d])=><article key={n} className="group grid gap-4 border-b border-navy-300 py-6 sm:grid-cols-[64px_1fr] sm:items-start sm:gap-6 sm:py-7"><span className="font-heading text-3xl font-semibold tracking-tight text-lime-700/80 transition-colors group-hover:text-lime-700">{n}</span><div><h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl">{t}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{d}</p></div></article>)}</div></div></Section>
    <Section><div className="flex flex-col gap-5 border-b border-navy-200 pb-7 sm:flex-row sm:items-end sm:justify-between"><div><p className="kicker text-lime-700">02 / Build process</p><h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">From a manual task to a monitored system.</h2></div><p className="max-w-sm text-sm leading-relaxed text-navy-600">Students learn to map the work before choosing the tools, then test the complete flow rather than trusting a successful demo.</p></div><div className="mt-8 grid gap-0 md:grid-cols-4">{stages.map(([n,t,d],i)=><article key={n} className="relative border-l border-navy-200 py-5 pl-5 pr-5 md:min-h-[220px] md:border-l-0 md:border-t md:pl-5"><span className="font-heading text-4xl font-semibold text-lime-700/80">{n}</span><h3 className="mt-5 font-heading text-xl font-semibold text-navy-950">{t}</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">{d}</p>{i<3&&<span aria-hidden className="absolute right-4 top-8 hidden text-xl text-lime-700 md:block">↗</span>}</article>)}</div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-10 lg:grid-cols-[.7fr_1.3fr] lg:gap-16"><div><p className="kicker text-lime-700">03 / Practical builds</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">Build something that earns its place.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Each exercise starts with a real task and ends with a system that can be explained, tested and improved—not just a clever-looking demo.</p></div><div className="grid gap-px border border-navy-200 bg-navy-200 sm:grid-cols-2">{projects.map(([n,t,d])=><article key={n} className="bg-ivory-50 p-6 sm:p-7"><p className="text-[9px] font-bold uppercase tracking-widest text-lime-700">{n}</p><h3 className="mt-4 font-heading text-2xl font-semibold text-navy-950">{t}</h3><p className="mt-3 text-sm leading-relaxed text-navy-600">{d}</p></article>)}</div></div></Section>
    <Section><div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr]"><div><p className="kicker text-lime-700">Programme details</p><h2 className="mt-4 font-heading text-3xl font-semibold">Who this is for.</h2></div><div><p className="max-w-2xl text-base leading-relaxed text-navy-700">{course.suitedTo}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-navy-400">Tool categories explored</p><div className="mt-3 flex flex-wrap gap-2">{course.tools.map(t=><Tag key={t} tone="muted">{t}</Tag>)}</div></div></div><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="kicker text-navy-400">Continue exploring</p><div className="mt-4 space-y-3">{others.slice(0,3).map(o=><Link key={o.slug} href={`/ai-academy/${o.slug}`} className="flex items-center justify-between border-b border-navy-200 py-3 text-sm font-semibold text-navy-800 hover:text-lime-700"><span>{o.number} / {o.title}</span><ArrowRight className="size-4"/></Link>)}</div></div><div className="border-l-2 border-lime-500 pl-5"><p className="text-xs font-semibold text-navy-900">Programme status</p><p className="mt-2 text-sm leading-relaxed text-navy-600">This is a proposed AI Academy programme area. Fees, duration, certification and faculty allocation are confirmed by E-School management before enrolment opens.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-700">Ask for current details <ArrowRight className="size-4"/></Link></div></div></Section>
    <CTASection lime kicker="AI Academy / Enquiry" title="Build a system that does more than answer." lead="Tell us what you would like to automate. E-School can confirm the programme's current status, structure and next steps at enquiry." primaryCta={{label:"Enquire Now",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}}/>
  </>;
}

type ResearchCourse = NonNullable<ReturnType<typeof getAiCourse>>;

function ResearchEvidenceMap() {
  return (
    <div className="relative mx-auto w-full max-w-[650px] py-5 sm:py-8">
      <div className="absolute -right-2 top-0 h-40 w-40 rounded-full bg-lime-300/10 blur-3xl" aria-hidden />
      <div className="relative border border-white/15 bg-[#e9e6dc] p-4 text-navy-950 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between border-b border-navy-300 pb-3">
          <p className="text-[9px] font-bold uppercase tracking-[.18em] text-navy-600">A visual guide to research</p>
          <p className="font-heading text-sm italic text-lime-800">Field study / 01</p>
        </div>
        <div className="relative mt-5 min-h-[350px] sm:min-h-[390px]">
          <svg aria-hidden="true" viewBox="0 0 600 360" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M300 178 L125 74 M300 178 L480 75 M300 178 L110 286 M300 178 L488 286" stroke="#82906c" strokeWidth="1.5" strokeDasharray="4 5"/>
            <circle cx="300" cy="178" r="88" stroke="#a6b28d" strokeWidth="1" strokeDasharray="3 5"/>
            <circle cx="300" cy="178" r="66" stroke="#a6b28d" strokeWidth="1"/>
            <path d="M125 74 L151 74 M480 75 L453 75 M110 286 L140 286 M488 286 L460 286" stroke="#82906c" strokeWidth="2"/>
          </svg>
          <div className="absolute left-1/2 top-1/2 z-10 flex size-36 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-lime-700/40 bg-navy-950 px-4 text-center text-ivory-50 shadow-xl sm:size-40">
            <span className="text-[8px] font-bold uppercase tracking-[.2em] text-lime-300">Central question</span>
            <span className="mt-2 font-heading text-lg leading-tight sm:text-xl">What does the evidence tell us?</span>
          </div>
          <div className="absolute left-0 top-0 w-[43%] border border-navy-300 bg-[#f8f6ef] p-3 shadow-md sm:p-4">
            <p className="text-[8px] font-bold tracking-[.15em] text-lime-800">01 / DISCOVER</p>
            <p className="mt-2 font-heading text-sm font-semibold leading-tight sm:text-base">Find the original material.</p>
            <div className="mt-3 space-y-1.5"><div className="h-1 w-full bg-navy-200"/><div className="h-1 w-4/5 bg-navy-200"/><div className="h-1 w-2/3 bg-navy-200"/></div>
          </div>
          <div className="absolute right-0 top-0 w-[43%] border border-navy-300 bg-[#f8f6ef] p-3 shadow-md sm:p-4">
            <p className="text-[8px] font-bold tracking-[.15em] text-lime-800">02 / VERIFY</p>
            <p className="mt-2 font-heading text-sm font-semibold leading-tight sm:text-base">Check claims against sources.</p>
            <div className="mt-3 flex gap-1.5"><span className="size-3 border border-lime-700 bg-lime-200"/><span className="size-3 border border-navy-300"/><span className="size-3 border border-navy-300"/></div>
          </div>
          <div className="absolute bottom-0 left-0 w-[43%] border border-navy-300 bg-[#f8f6ef] p-3 shadow-md sm:p-4">
            <p className="text-[8px] font-bold tracking-[.15em] text-lime-800">03 / CONNECT</p>
            <p className="mt-2 font-heading text-sm font-semibold leading-tight sm:text-base">Compare ideas and patterns.</p>
            <div className="mt-3 flex items-end gap-1"><span className="h-3 w-4 bg-navy-300"/><span className="h-5 w-4 bg-lime-700/70"/><span className="h-7 w-4 bg-navy-400"/><span className="h-4 w-4 bg-navy-300"/></div>
          </div>
          <div className="absolute bottom-0 right-0 w-[43%] border border-navy-300 bg-[#f8f6ef] p-3 shadow-md sm:p-4">
            <p className="text-[8px] font-bold tracking-[.15em] text-lime-800">04 / COMMUNICATE</p>
            <p className="mt-2 font-heading text-sm font-semibold leading-tight sm:text-base">Present a reasoned conclusion.</p>
            <div className="mt-3 flex items-center gap-2"><span className="h-5 w-5 border border-navy-300"/><span className="h-px flex-1 bg-navy-300"/><span className="size-2 rounded-full bg-lime-700"/></div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-navy-300 pt-3">
          <span className="text-[8px] font-bold uppercase tracking-[.16em] text-navy-500">A connected process, not a one-click answer</span>
          <span className="text-[9px] font-semibold text-lime-800">QUESTION → UNDERSTANDING</span>
        </div>
      </div>
    </div>
  );
}

function ResearchCoursePage({ course, others }: { course: ResearchCourse; others: ResearchCourse[] }) {
  const skills = [
    ["01", "Ask better questions", "Shape a topic into useful research queries and refine them as evidence emerges."],
    ["02", "Read at scale", "Extract arguments, methods and structured notes from long documents."],
    ["03", "Check the evidence", "Trace claims back to original sources and compare references."],
    ["04", "Find connections", "Bring findings together without flattening important differences."],
    ["05", "Write with integrity", "Use AI for critique and editing while owning the argument and citations."],
    ["06", "Communicate findings", "Turn verified research into a concise briefing and presentation."],
  ];
  const stages = [
    ["01", "Gather", "Turn a broad topic into focused questions and find relevant material."],
    ["02", "Verify", "Check authors, dates, evidence and original sources before trusting a claim."],
    ["03", "Synthesise", "Connect ideas across documents and identify patterns or disagreement."],
    ["04", "Present", "Build a clear, properly cited briefing that communicates what evidence supports."],
  ];
  return <>
    <header className="relative overflow-hidden bg-navy-975 text-ivory-50">
      <div aria-hidden className="absolute inset-0 opacity-30" style={{backgroundImage:"linear-gradient(to right, rgba(255,255,255,.07) 1px, transparent 1px)",backgroundSize:"100px 100%"}} />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-9 sm:px-8 lg:px-12 lg:pb-28">
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[11px] text-navy-300"><Link href="/">Home</Link><span>/</span><Link href="/ai-academy">AI Academy</Link><span>/</span><span className="text-lime-300">{course.title}</span></nav>
        <div className="mt-12 grid items-center gap-14 lg:mt-16 lg:grid-cols-[.88fr_1.12fr]">
          <div><p className="kicker text-lime-300">AI ACADEMY / PROGRAMME 03</p><h1 className="mt-5 max-w-xl font-heading text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">Research deeper.<br/><span className="text-lime-300">Think clearer.</span></h1><p className="mt-7 max-w-lg text-base leading-relaxed text-navy-200 sm:text-lg">{course.tagline} Learn to explore information, interrogate evidence and communicate what you discover—with your judgement at the centre.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/contact" className="inline-flex min-h-12 items-center gap-3 bg-lime-300 px-5 text-sm font-bold text-navy-950 hover:bg-lime-200">Enquire about this programme <ArrowRight className="size-4"/></Link><Link href="/ai-academy" className="inline-flex min-h-12 items-center border border-white/25 px-5 text-sm font-semibold">Explore all programmes</Link></div><div className="mt-10 flex flex-wrap gap-5 border-t border-white/15 pt-5 text-[9px] font-bold uppercase tracking-widest text-navy-300"><span>Dedicated AI division</span><span>Practical learning</span><span>Integrity-led</span></div></div>
          <ResearchEvidenceMap />
        </div>
      </div>
    </header>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="kicker text-lime-700">The purpose</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">AI can help you find the signal. You decide what it means.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-600">{course.overview.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section tone="ivoryAlt">
      <div className="grid gap-14 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="kicker text-lime-700">01 / Skills and capabilities</p>
          <h2 className="mt-5 max-w-md font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-navy-950 sm:text-5xl">What you will learn.</h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-navy-600">Good research is more than collecting information. It is knowing what to ask, what to trust and how to make sense of what you find.</p>
          <div className="mt-10 border-y border-navy-200 py-6">
            <p className="text-[10px] font-bold uppercase tracking-[.16em] text-navy-400">The researcher’s toolkit</p>
            <div className="mt-5 flex items-center gap-2">
              <span className="flex size-10 items-center justify-center border border-navy-300 font-heading text-lg text-lime-700">Q</span>
              <span className="h-px flex-1 bg-navy-300" />
              <span className="flex size-10 items-center justify-center border border-navy-300 font-heading text-lg text-lime-700">E</span>
              <span className="h-px flex-1 bg-navy-300" />
              <span className="flex size-10 items-center justify-center border border-navy-300 font-heading text-lg text-lime-700">I</span>
            </div>
            <div className="mt-2 flex justify-between text-[9px] font-bold uppercase tracking-widest text-navy-500"><span>Question</span><span>Evidence</span><span>Insight</span></div>
          </div>
          <p className="mt-6 max-w-sm text-xs leading-relaxed text-navy-500">AI can speed up parts of the work. Critical thinking, verification and authorship remain human responsibilities.</p>
        </div>
        <div className="border-t border-navy-300">
          {skills.map(([n,t,d], i) => (
            <article key={n} className="group grid gap-4 border-b border-navy-300 py-6 sm:grid-cols-[64px_1fr_110px] sm:items-center sm:gap-6 sm:py-7">
              <span className="font-heading text-3xl font-semibold tracking-tight text-lime-700/80 transition-colors group-hover:text-lime-700">{n}</span>
              <div>
                <h3 className="font-heading text-xl font-semibold tracking-tight text-navy-950 sm:text-2xl">{t}</h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{d}</p>
              </div>
              <div aria-hidden className="hidden h-14 items-end justify-end gap-1.5 border-l border-navy-200 pl-5 sm:flex">
                {Array.from({length: 5}, (_, j) => <span key={j} className={"w-2 bg-lime-700/70 transition-all group-hover:bg-lime-600 " + (j <= i % 5 ? "h-10" : "h-3")} />)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </Section>
    <Section tone="ivoryAlt"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div><p className="kicker text-lime-700">02 / From source to understanding</p><h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Research is a process, not a prompt.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Move carefully through each stage, keeping a clear line between what a source says, what AI suggests and what the evidence supports.</p></div><div className="border-y border-navy-300">{stages.map(([n,t,d])=><div key={n} className="grid gap-3 border-b border-navy-200 py-6 last:border-0 sm:grid-cols-[70px_1fr_1.15fr] sm:items-center sm:gap-6"><span className="font-heading text-3xl font-semibold text-lime-700">{n}</span><h3 className="text-lg font-semibold text-navy-950">{t}</h3><p className="text-sm leading-relaxed text-navy-600">{d}</p></div>)}</div></div></Section>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div><p className="kicker text-lime-700">03 / Practical learning</p><h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Work with real material. Leave with a point of view.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Short exercises build towards a complete research briefing. The emphasis is on transparent reasoning and verifiable evidence—not simply producing more text.</p></div><div className="border-y border-navy-200">{course.practice.map((item,i)=><div key={item} className="grid gap-3 border-b border-navy-200 py-5 last:border-0 sm:grid-cols-[60px_1fr]"><span className="text-xs font-bold tracking-widest text-lime-700">LAB 0{i+1}</span><p className="text-sm leading-relaxed text-navy-700">{item}</p></div>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="kicker text-lime-700">04 / Research integrity</p><h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">Use AI openly. Cite carefully. Own your conclusions.</h2><p className="mt-5 max-w-2xl text-sm leading-relaxed text-navy-600">AI summaries and references are starting points, not proof. Students learn to return to original material, check quotations and citations, distinguish evidence from interpretation, and take responsibility for the final work.</p></div><aside className="border border-navy-200 bg-ivory-50 p-6 sm:p-8"><p className="text-[10px] font-bold uppercase tracking-widest text-lime-700">A principle to carry forward</p><p className="mt-4 font-heading text-2xl font-semibold leading-snug text-navy-950">“If you cannot trace a claim, you cannot rely on it.”</p><p className="mt-4 text-xs leading-relaxed text-navy-500">A learning principle—not a substitute for the citation rules of a student's institution.</p></aside></div></Section>
    <Section><div className="grid gap-10 border-b border-navy-200 pb-12 lg:grid-cols-[.72fr_1.28fr]"><div><p className="kicker text-lime-700">Programme details</p><h2 className="mt-4 font-heading text-3xl font-semibold">Who this is for.</h2></div><div><p className="max-w-2xl text-base leading-relaxed text-navy-700">{course.suitedTo}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-navy-400">Tool categories explored</p><div className="mt-3 flex flex-wrap gap-2">{course.tools.map(t=><Tag key={t} tone="muted">{t}</Tag>)}</div></div></div><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="kicker text-navy-400">Continue exploring</p><div className="mt-4 space-y-3">{others.slice(0,3).map(o=><Link key={o.slug} href={`/ai-academy/${o.slug}`} className="flex items-center justify-between border-b border-navy-200 py-3 text-sm font-semibold text-navy-800 hover:text-lime-700"><span>{o.number} / {o.title}</span><ArrowRight className="size-4"/></Link>)}</div></div><div className="border-l-2 border-lime-500 pl-5"><p className="text-xs font-semibold text-navy-900">Programme status</p><p className="mt-2 text-sm leading-relaxed text-navy-600">This is a proposed AI Academy programme area. Fees, duration, certification and faculty allocation are confirmed by E-School management before enrolment opens.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-700">Ask for current details <ArrowRight className="size-4"/></Link></div></div></Section>
    <CTASection lime kicker="AI Academy / Enquiry" title="Bring a question worth investigating." lead="Tell us what you want to research. E-School can confirm the programme's current status, structure and next steps at enquiry." primaryCta={{label:"Enquire Now",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}} />
  </>;
}
