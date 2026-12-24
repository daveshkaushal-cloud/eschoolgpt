import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { projects, projectCategories } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

const tileImages: Record<string, string> = {
  "Web Application": "/images/projects/project-web-app.svg",
  "Mobile Application": "/images/projects/project-mobile-app.svg",
  "Software Project": "/images/projects/project-software.svg",
  "AI Experiment": "/images/projects/project-ai-experiment.svg",
};

export const metadata = pageMetadata({
  title: "Project Showcase — Student & Development Work",
  description:
    "Web applications, mobile applications, software systems and AI experiments built at E-School — a showcase of student capstones, AI Academy experiments and development work.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        kicker="Project Showcase"
        title="Work you can click, read and judge."
        lead="The showcase spans four kinds of build — web applications, mobile apps, software systems and AI experiments — from student capstones to the development organisation's own work."
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        primaryCta={{ label: "Enquire About Learning Here", href: "/contact" }}
        secondaryCta={{ label: "Explore Programmes", href: "/academics" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Browse"
                title="Four categories of work."
                lead="Each entry opens a detail page with the project's stack, features and learning context."
              />
              <nav aria-label="Project categories" className="mt-8 border-t border-navy-200/70 pt-6">
                <ul className="mt-3 space-y-2">
                  {projectCategories.map((cat) => (
                    <li key={cat}>
                      <Link href={`#${cat.toLowerCase().replace(/ /g, "-")}`} className="link-underline text-[0.92rem] text-navy-700">
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <InfoNote className="mt-8" tone="note">
                Entries below are clearly labelled illustrative examples —
                they demonstrate the kind of work students build, and are
                replaced by verified student and client projects as media
                and permissions arrive.
              </InfoNote>
            </div>
          </div>
          <div className="lg:col-span-8 space-y-14">
            {projectCategories.map((category) => {
              const items = projects.filter((p) => p.category === category);
              if (items.length === 0) return null;
              return (
                <section key={category} id={category.toLowerCase().replace(/ /g, "-")} className="scroll-mt-24">
                  <Reveal>
                    <div className="flex items-baseline justify-between gap-4 border-b border-navy-300 pb-3">
                      <h2 className="font-heading text-[1.35rem] font-semibold text-navy-950">
                        {category}
                      </h2>
                      <span className="kicker text-navy-400">
                        {items.length} {items.length === 1 ? "entry" : "entries"}
                      </span>
                    </div>
                  </Reveal>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    {items.map((project, i) => (
                      <Reveal key={project.slug} delay={0.06 * i}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="group block border border-navy-200/70 transition-colors hover:border-accent-400"
                        >
                          <div className="relative aspect-[8/5] overflow-hidden bg-navy-950">
                            <Image
                              src={tileImages[project.category]}
                              alt={`Placeholder artwork for the ${project.title} project example`}
                              fill
                              sizes="(min-width: 1024px) 33vw, 50vw"
                              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                            />
                          </div>
                          <div className="p-5">
                            <div className="flex items-center justify-between gap-3">
                              <p className="text-[0.7rem] uppercase tracking-[0.14em] text-accent-600">
                                {project.division}
                              </p>
                              <Tag tone="muted">Illustrative example</Tag>
                            </div>
                            <h3 className="mt-2.5 font-heading text-[1.05rem] font-semibold text-navy-900 group-hover:text-accent-600">
                              {project.title}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-[0.85rem] leading-relaxed text-navy-600">
                              {project.summary}
                            </p>
                            <span className="mt-4 flex items-center gap-2 text-[0.8rem] font-semibold text-accent-600">
                              View project
                              <ArrowRight aria-hidden className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </span>
                          </div>
                        </Link>
                      </Reveal>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Build With Us"
        title="The next entry in this showcase could be yours."
        lead="Every E-School programme ends in buildable, presentable, defensible work. Choose a division, join a batch, and add your project to this page."
        primaryCta={{ label: "Enquire About Admission", href: "/contact" }}
        secondaryCta={{ label: "Discover AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
