import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { CTASection } from "@/components/ui/CTASection";
import { InfoNote } from "@/components/ui/InfoNote";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects & Practice Work — E-School",
  description: "Explore sample project briefs and learner-style build notes across software, web, mobile and applied AI.",
  path: "/projects",
});

const categories = [
  { name: "Web Application", number: "01", note: "Websites and useful browser-based tools" },
  { name: "Mobile Application", number: "02", note: "Small apps for everyday tasks" },
  { name: "Software Project", number: "03", note: "Practical records and business workflows" },
  { name: "AI Experiment", number: "04", note: "Careful, useful applications of AI" },
];

function ProjectCover({ number, category, title }: { number: string; category: string; title: string }) {
  return (
    <div className="relative flex min-h-[230px] flex-col justify-between overflow-hidden bg-[#e9e6dc] p-6 sm:p-8">
      <div className="absolute right-[-35px] top-[-55px] h-48 w-48 rounded-full border border-[#aeb9ad] sm:h-64 sm:w-64" />
      <div className="absolute right-[-4px] top-[-24px] h-48 w-48 rounded-full border border-[#aeb9ad]/70 sm:h-64 sm:w-64" />
      <div className="relative flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[.2em] text-[#64766b]">Practice file / {number}</span>
        <span className="border border-[#b8beb3] px-2 py-1 text-[9px] uppercase tracking-wider text-[#64766b]">Sample brief</span>
      </div>
      <div className="relative max-w-sm">
        <p className="text-[10px] uppercase tracking-[.18em] text-[#718276]">{category}</p>
        <h3 className="mt-3 max-w-xs font-heading text-3xl leading-[1.08] text-[#243b35] sm:text-4xl">{title}</h3>
        <div className="mt-5 h-px w-16 bg-[#718b78]" />
        <p className="mt-3 text-xs text-[#718276]">Problem · First version · What I would test</p>
      </div>
      <span className="absolute bottom-6 right-7 font-heading text-6xl text-[#c5c9bd]">{number}</span>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main>
      <header className="bg-[#14232d] text-[#f4f1e8]">
        <div className="container-page py-14 md:py-20">
          <div className="text-xs text-slate-400"><Link href="/" className="hover:text-white">Home</Link><span className="mx-2">/</span><span className="text-slate-200">Projects</span></div>
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="kicker text-[#b5c6b6]">The project notebook / E-School</p>
              <h1 className="mt-5 max-w-4xl font-heading text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl">Start with an idea.<br /><span className="text-[#b5c6b6]">Work it out.</span></h1>
              <p className="mt-7 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">A collection of practice briefs showing the kinds of problems learners can explore through software and AI. Each one looks at the thinking behind a first version — not just the finished screen.</p>
            </div>
            <div className="lg:col-span-4 lg:pb-1">
              <p className="border-l border-[#8da393]/60 pl-5 text-sm leading-relaxed text-slate-300">These are sample learning exercises written in a learner’s voice. They are not being presented as real student submissions. Actual student work will replace them as it becomes available.</p>
              <a href="#project-notes" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c8d7c8] hover:text-white">Browse project notes <ArrowUpRight className="size-4" /></a>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-2 border-t border-white/15 pt-5 sm:grid-cols-4">
            {categories.map((item) => <a key={item.name} href={"#" + item.name.toLowerCase().replace(/ /g, "-")} className="border-r border-white/10 py-3 pr-3 last:border-0 sm:px-4 first:sm:pl-0"><span className="text-[10px] text-[#b5c6b6]">{item.number}</span><span className="mt-2 block text-sm text-slate-200">{item.name}</span></a>)}
          </div>
        </div>
      </header>

      <Section tone="ivoryAlt">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4"><p className="kicker text-accent-700">A note about the work</p><h2 className="mt-4 font-heading text-3xl font-semibold leading-tight text-navy-950">Learning is rarely a straight line.</h2></div>
          <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
            {[{ n: "01", title: "Find a reason", copy: "Begin with a small problem someone can recognise." }, { n: "02", title: "Make a first version", copy: "Choose only the features that help solve that problem." }, { n: "03", title: "Try to break it", copy: "Test ordinary use, mistakes and the things that need improving." }].map((item) => <div key={item.n} className="border-t border-navy-300 pt-4"><span className="text-xs text-accent-700">{item.n}</span><h3 className="mt-3 font-heading text-lg font-semibold text-navy-950">{item.title}</h3><p className="mt-2 text-sm leading-relaxed text-navy-600">{item.copy}</p></div>)}
          </div>
        </div>
      </Section>

      <Section id="project-notes">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="kicker text-accent-700">Project notes / 01—06</p><h2 className="mt-4 font-heading text-3xl font-semibold text-navy-950 sm:text-5xl">A few ideas worth working on.</h2></div>
          <p className="max-w-xs text-sm leading-relaxed text-navy-500">Each note opens up the brief, the proposed approach and the skills involved.</p>
        </div>
        <div className="mt-10 space-y-14">
          {categories.map((category) => {
            const items = projects.filter((project) => project.category === category.name);
            if (!items.length) return null;
            return <section key={category.name} id={category.name.toLowerCase().replace(/ /g, "-")} className="scroll-mt-28">
              <div className="flex items-end justify-between border-b border-navy-300 pb-4"><div><span className="text-xs tracking-widest text-accent-700">{category.number} / PROJECT AREA</span><h3 className="mt-2 font-heading text-2xl font-semibold text-navy-950">{category.name}</h3><p className="mt-1 text-sm text-navy-500">{category.note}</p></div><span className="text-xs text-navy-400">{items.length} {items.length === 1 ? "brief" : "briefs"}</span></div>
              <div className="mt-6 grid gap-7 md:grid-cols-2">
                {items.map((project, index) => <article key={project.slug} className="group">
                  <Link href={"/projects/" + project.slug} className="block overflow-hidden border border-[#d6d8ce]">
                    <ProjectCover number={String(projects.indexOf(project) + 1).padStart(2, "0")} category={project.category} title={project.title} />
                  </Link>
                  <div className="flex items-center justify-between gap-3 pt-4 text-[10px] uppercase tracking-[.14em] text-accent-700"><span>{project.division}</span><span>Sample practice brief</span></div>
                  <h4 className="mt-2 font-heading text-2xl font-semibold text-navy-950"><Link href={"/projects/" + project.slug} className="hover:text-accent-700">{project.title}</Link></h4>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-navy-600">{project.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-2">{project.stack.map((tool) => <span key={tool} className="border border-navy-200 px-2.5 py-1.5 text-[11px] text-navy-600">{tool}</span>)}</div>
                  <Link href={"/projects/" + project.slug} className="mt-5 inline-flex items-center gap-2 border-b border-navy-800 pb-1.5 text-sm font-semibold text-navy-900">Read the project note <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></Link>
                </article>)}
              </div>
            </section>;
          })}
        </div>
        <InfoNote className="mt-14">The entries above are sample exercises created to demonstrate the style of project work learners may undertake. They are not actual student submissions or client projects. We will publish real work, with the learner’s permission, as it becomes available.</InfoNote>
      </Section>
      <CTASection kicker="Your turn to build" title="The next project could be yours." lead="Explore a programme, practise the fundamentals and work towards a project you can explain and show with confidence." primaryCta={{ label: "Explore Academics", href: "/academics" }} secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }} />
    </main>
  );
}
