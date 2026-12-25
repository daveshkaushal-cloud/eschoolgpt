import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Check, Lightbulb, Wrench } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { InfoNote } from "@/components/ui/InfoNote";
import { projects, getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })); }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({ title: project.title + " — Project Notes", description: project.summary, path: "/projects/" + project.slug });
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== project.slug && item.category === project.category).slice(0, 2);
  const number = String(projects.indexOf(project) + 1).padStart(2, "0");

  return <main>
    <header className="bg-[#14232d] text-[#f4f1e8]">
      <div className="container-page py-12 md:py-16">
        <div className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2">/</span><Link href="/projects" className="hover:text-white">Projects</Link><span className="mx-2">/</span><span className="text-slate-200">{project.title}</span></div>
        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8"><p className="kicker text-[#b5c6b6]">Practice file / {number} · {project.category}</p><h1 className="mt-5 max-w-4xl font-heading text-4xl font-semibold leading-[1.04] sm:text-6xl">{project.title}</h1><p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{project.summary}</p></div>
          <div className="lg:col-span-4 lg:justify-self-end"><Link href="/projects" className="inline-flex items-center gap-2 border border-white/20 px-4 py-3 text-sm text-slate-200 hover:bg-white/5"><ArrowLeft className="size-4" /> All project notes</Link></div>
        </div>
      </div>
    </header>

    <Section>
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="border border-[#d8d9d0] bg-[#f8f6ef]">
            <div className="flex items-center justify-between border-b border-[#dedfd6] px-5 py-3"><span className="text-[10px] uppercase tracking-[.18em] text-[#718276]">Learner-style project note</span><span className="text-[10px] text-[#92988d]">Sample / {number}</span></div>
            <div className="p-6 sm:p-9">
              <p className="font-heading text-2xl leading-snug text-[#2b4038] sm:text-3xl">“{project.title}”</p>
              <div className="mt-6 h-px w-16 bg-[#8da18f]" />
              <div className="mt-7 space-y-5 text-base leading-[1.85] text-navy-700">{project.description.map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
              <div className="mt-8 border-t border-[#dedfd6] pt-5"><p className="text-[10px] uppercase tracking-[.16em] text-[#718276]">What I would focus on</p><div className="mt-4 grid gap-3 sm:grid-cols-2">{project.features.map((feature) => <div key={feature} className="flex items-start gap-2.5 text-sm leading-relaxed text-navy-700"><Check className="mt-0.5 size-4 shrink-0 text-accent-700" />{feature}</div>)}</div></div>
            </div>
          </div>
          <div className="mt-8 border-l-2 border-[#9caf9e] pl-5"><div className="flex items-center gap-2"><Lightbulb className="size-4 text-accent-700" /><p className="kicker text-navy-500">A useful question to ask</p></div><p className="mt-3 text-sm leading-relaxed text-navy-600">If someone used this for the first time, where might they get confused? That is a good place to begin testing and improving the project.</p></div>
        </div>

        <aside className="space-y-5 lg:col-span-4">
          <div className="border border-navy-200 bg-ivory-50 p-6"><div className="flex items-center gap-2"><Wrench className="size-4 text-accent-700" /><p className="kicker text-navy-500">Tools to explore</p></div><div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tool) => <span key={tool} className="border border-navy-200 bg-white px-3 py-2 text-xs text-navy-700">{tool}</span>)}</div></div>
          <div className="border border-navy-200 p-6"><p className="kicker text-navy-500">Project area</p><p className="mt-3 font-heading text-xl font-semibold text-navy-950">{project.division}</p><p className="mt-2 text-sm leading-relaxed text-navy-600">{project.category}</p></div>
          <InfoNote>This is an illustrative practice brief written in a learner-style voice. It is not a real student submission. Real project notes will be added when learner work is available and approved for publication.</InfoNote>
        </aside>
      </div>
    </Section>

    {related.length > 0 && <Section tone="ivoryAlt"><div className="flex items-end justify-between gap-4"><div><p className="kicker text-accent-700">Keep exploring</p><h2 className="mt-3 font-heading text-3xl font-semibold text-navy-950">More in this area.</h2></div><Link href="/projects" className="inline-flex items-center gap-2 text-sm font-semibold text-navy-800">All projects <ArrowUpRight className="size-4" /></Link></div><div className="mt-7 grid gap-4 sm:grid-cols-2">{related.map((item) => <Link key={item.slug} href={"/projects/" + item.slug} className="border border-navy-200 bg-white p-6 transition-colors hover:border-accent-500"><span className="text-[10px] uppercase tracking-widest text-accent-700">{item.category}</span><h3 className="mt-3 font-heading text-xl font-semibold text-navy-950">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{item.summary}</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-navy-800">Read project note <ArrowUpRight className="size-3.5" /></span></Link>)}</div></Section>}
    <CTASection kicker="Make your own" title="Build something you can call your work." lead="Explore the programmes and start with a problem you would genuinely like to solve." primaryCta={{ label: "Explore Academics", href: "/academics" }} secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }} />
  </main>;
}
