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
          <Tag tone="dark">Proposed programme</Tag>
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
                This is a proposed AI Academy programme area. Fees, duration,
                certification and faculty allocation are confirmed by
                E-School management before enrolment opens — enquire for the
                current status.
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

type ResearchCourse = NonNullable<ReturnType<typeof getAiCourse>>;

function ResearchDesk() {
  const docs = [
    ["JOURNAL ARTICLE", "Green space and mental health", "Peer reviewed · 2023"],
    ["RESEARCH REPORT", "Urban nature & young people", "Institutional · 2022"],
    ["OPEN DATA", "City wellbeing indicators", "Dataset · 2024"],
  ];
  return (
    <div className="mx-auto w-full max-w-[620px] border border-white/15 bg-[#f2f0e7] text-navy-950 shadow-2xl">
      <div className="flex items-center justify-between border-b border-navy-200 px-5 py-3">
        <span className="text-[9px] font-bold uppercase tracking-[.18em]">Research workspace / field note 001</span>
        <span className="size-2 rounded-full bg-lime-600" />
      </div>
      <div className="grid sm:grid-cols-2">
        <div className="border-b border-navy-200 p-5 sm:border-b-0 sm:border-r">
          <p className="text-[9px] font-bold tracking-[.16em] text-navy-500">01 — RESEARCH QUESTION</p>
          <h3 className="mt-3 font-heading text-2xl leading-tight">How does urban green space affect student wellbeing?</h3>
          <p className="mt-7 text-[9px] font-bold tracking-[.16em] text-navy-500">SOURCE COLLECTION</p>
          <div className="mt-3 space-y-2">
            {docs.map((d, i) => <div key={d[1]} className="flex gap-3 border border-navy-200 bg-white/70 p-3"><span className="font-heading text-lg text-lime-700">0{i + 1}</span><div><p className="text-[8px] font-bold tracking-widest text-navy-400">{d[0]}</p><p className="mt-1 text-[11px] font-semibold">{d[1]}</p><p className="mt-1 text-[9px] text-navy-500">{d[2]}</p></div></div>)}
          </div>
        </div>
        <div className="bg-[#e8e6dc] p-5">
          <p className="text-[9px] font-bold tracking-[.16em] text-navy-500">02 — EVIDENCE NOTES</p>
          <div className="mt-3 border-l-2 border-lime-600 bg-white/80 p-3"><p className="text-[11px] font-semibold leading-relaxed">“Access to green environments is associated with improved reported wellbeing...”</p><p className="mt-2 text-[9px] text-navy-500">Extracted passage · Source 01</p></div>
          <p className="mt-5 text-[9px] font-bold tracking-[.16em] text-navy-500">VERIFICATION STATUS</p>
          <div className="mt-3 space-y-3 text-[10px] font-semibold"><p className="flex items-center gap-2"><span className="size-2 rounded-full bg-lime-600" /> Source identified</p><p className="flex items-center gap-2"><span className="size-2 rounded-full border border-amber-600" /> Cross-check required</p></div>
          <p className="mt-6 border-t border-navy-300 pt-4 text-[9px] leading-relaxed text-navy-500">AI organises information. The researcher checks the source and decides what it means.</p>
        </div>
      </div>
      <div className="border-t border-navy-200 bg-white/60 px-5 py-3 text-[9px] font-bold uppercase tracking-widest text-lime-800">Human judgement stays in the loop</div>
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
          <ResearchDesk />
        </div>
      </div>
    </header>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-24"><div><p className="kicker text-lime-700">The purpose</p><h2 className="mt-4 max-w-sm font-heading text-3xl font-semibold leading-tight sm:text-4xl">AI can help you find the signal. You decide what it means.</h2></div><div className="space-y-5 text-base leading-[1.85] text-navy-600">{course.overview.map((p,i)=><p key={i}>{p}</p>)}</div></div></Section>
    <Section tone="navyDeep"><div className="grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:gap-20"><div><p className="kicker text-lime-300">01 / Skills and capabilities</p><h2 className="mt-4 max-w-md font-heading text-4xl font-semibold leading-tight text-ivory-50 sm:text-5xl">What you will learn.</h2><p className="mt-6 max-w-md text-sm leading-relaxed text-navy-200">A practical set of research habits—from the first question to a final, evidence-led piece of work.</p><div className="mt-10 border-l border-lime-400/60 pl-5"><p className="text-xs font-semibold text-ivory-100">The standard throughout</p><p className="mt-2 text-sm leading-relaxed text-navy-300">AI assists the process. It does not replace reading, reasoning, source checking or authorship.</p></div></div><div className="grid gap-0 sm:grid-cols-2 sm:border-l sm:border-t sm:border-white/15">{skills.map(([n,t,d])=><article key={n} className="border-b border-white/15 py-6 sm:border-r sm:border-t sm:border-white/15 sm:px-6 sm:py-7"><span className="text-xs font-bold text-lime-300">{n} / CAPABILITY</span><h3 className="mt-5 font-heading text-xl font-semibold text-ivory-50">{t}</h3><p className="mt-2 text-sm leading-relaxed text-navy-300">{d}</p><div aria-hidden className="mt-6 flex h-1.5 gap-1"><span className="w-1/3 bg-lime-300"/><span className="w-1/3 bg-white/15"/><span className="w-1/3 bg-white/15"/></div></article>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"><div><p className="kicker text-lime-700">02 / From source to understanding</p><h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Research is a process, not a prompt.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Move carefully through each stage, keeping a clear line between what a source says, what AI suggests and what the evidence supports.</p></div><div className="border-y border-navy-300">{stages.map(([n,t,d])=><div key={n} className="grid gap-3 border-b border-navy-200 py-6 last:border-0 sm:grid-cols-[70px_1fr_1.15fr] sm:items-center sm:gap-6"><span className="font-heading text-3xl font-semibold text-lime-700">{n}</span><h3 className="text-lg font-semibold text-navy-950">{t}</h3><p className="text-sm leading-relaxed text-navy-600">{d}</p></div>)}</div></div></Section>
    <Section><div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr] lg:gap-20"><div><p className="kicker text-lime-700">03 / Practical learning</p><h2 className="mt-4 font-heading text-3xl font-semibold leading-tight sm:text-4xl">Work with real material. Leave with a point of view.</h2><p className="mt-5 text-sm leading-relaxed text-navy-600">Short exercises build towards a complete research briefing. The emphasis is on transparent reasoning and verifiable evidence—not simply producing more text.</p></div><div className="border-y border-navy-200">{course.practice.map((item,i)=><div key={item} className="grid gap-3 border-b border-navy-200 py-5 last:border-0 sm:grid-cols-[60px_1fr]"><span className="text-xs font-bold tracking-widest text-lime-700">LAB 0{i+1}</span><p className="text-sm leading-relaxed text-navy-700">{item}</p></div>)}</div></div></Section>
    <Section tone="ivoryAlt"><div className="grid gap-10 lg:grid-cols-[1fr_.8fr]"><div><p className="kicker text-lime-700">04 / Research integrity</p><h2 className="mt-4 max-w-xl font-heading text-3xl font-semibold leading-tight sm:text-4xl">Use AI openly. Cite carefully. Own your conclusions.</h2><p className="mt-5 max-w-2xl text-sm leading-relaxed text-navy-600">AI summaries and references are starting points, not proof. Students learn to return to original material, check quotations and citations, distinguish evidence from interpretation, and take responsibility for the final work.</p></div><aside className="border border-navy-200 bg-ivory-50 p-6 sm:p-8"><p className="text-[10px] font-bold uppercase tracking-widest text-lime-700">A principle to carry forward</p><p className="mt-4 font-heading text-2xl font-semibold leading-snug text-navy-950">“If you cannot trace a claim, you cannot rely on it.”</p><p className="mt-4 text-xs leading-relaxed text-navy-500">A learning principle—not a substitute for the citation rules of a student's institution.</p></aside></div></Section>
    <Section><div className="grid gap-10 border-b border-navy-200 pb-12 lg:grid-cols-[.72fr_1.28fr]"><div><p className="kicker text-lime-700">Programme details</p><h2 className="mt-4 font-heading text-3xl font-semibold">Who this is for.</h2></div><div><p className="max-w-2xl text-base leading-relaxed text-navy-700">{course.suitedTo}</p><p className="mt-6 text-[10px] font-bold uppercase tracking-widest text-navy-400">Tool categories explored</p><div className="mt-3 flex flex-wrap gap-2">{course.tools.map(t=><Tag key={t} tone="muted">{t}</Tag>)}</div></div></div><div className="mt-10 grid gap-8 sm:grid-cols-2"><div><p className="kicker text-navy-400">Continue exploring</p><div className="mt-4 space-y-3">{others.slice(0,3).map(o=><Link key={o.slug} href={`/ai-academy/${o.slug}`} className="flex items-center justify-between border-b border-navy-200 py-3 text-sm font-semibold text-navy-800 hover:text-lime-700"><span>{o.number} / {o.title}</span><ArrowRight className="size-4"/></Link>)}</div></div><div className="border-l-2 border-lime-500 pl-5"><p className="text-xs font-semibold text-navy-900">Programme status</p><p className="mt-2 text-sm leading-relaxed text-navy-600">This is a proposed AI Academy programme area. Fees, duration, certification and faculty allocation are confirmed by E-School management before enrolment opens.</p><Link href="/contact" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime-700">Ask for current details <ArrowRight className="size-4"/></Link></div></div></Section>
    <CTASection lime kicker="AI Academy / Enquiry" title="Bring a question worth investigating." lead="Tell us what you want to research. E-School can confirm the programme's current status, structure and next steps at enquiry." primaryCta={{label:"Enquire Now",href:"/contact"}} secondaryCta={{label:"Back to AI Academy",href:"/ai-academy"}} />
  </>;
}
