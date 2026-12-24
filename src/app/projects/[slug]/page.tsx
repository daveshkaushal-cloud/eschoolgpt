import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight, Layers } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { projects, getProject } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

const heroImages: Record<string, string> = {
  "Web Application": "/images/projects/project-web-app.svg",
  "Mobile Application": "/images/projects/project-mobile-app.svg",
  "Software Project": "/images/projects/project-software.svg",
  "AI Experiment": "/images/projects/project-ai-experiment.svg",
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title} — Project Showcase`,
    description: project.summary,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageHero
        kicker={`${project.category} · ${project.division}`}
        title={project.title}
        lead={project.summary}
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        primaryCta={{ label: "Build Something Like This", href: "/contact" }}
        secondaryCta={{ label: "All Projects", href: "/projects" }}
      >
        <Reveal delay={0.25} className="mt-8 flex flex-wrap gap-2.5">
          <Tag tone="dark">Illustrative example</Tag>
          <Tag tone="dark">{project.division}</Tag>
        </Reveal>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="relative aspect-[8/5] overflow-hidden rounded-tile border border-navy-200/70 bg-navy-950">
                <Image
                  src={heroImages[project.category]}
                  alt={`Placeholder artwork for the ${project.title} example project`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="mt-6">
              <InfoNote tone="note">
                This entry is an illustrative example of the kind of work
                E-School students build — the visual above is a placeholder
                awaiting the real project&apos;s screenshots and
                publication permissions.
              </InfoNote>
            </Reveal>

            <Reveal delay={0.14} className="mt-10">
              <SectionHeading kicker="About This Entry" title="The project, explained." />
            </Reveal>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              {project.description.map((para, i) => (
                <Reveal key={i} delay={0.06 * i}>
                  <p>{para}</p>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 lg:space-y-8">
              <Reveal>
                <div className="border border-navy-200/70 p-7">
                  <p className="flex items-center gap-2 kicker text-navy-400">
                    <Layers aria-hidden className="size-4" /> Stack
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Tag key={tech} tone="muted">{tech}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="border border-navy-200/70 p-7">
                  <p className="kicker text-navy-400">Feature outline</p>
                  <ul className="mt-4 space-y-3">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-navy-700">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-lime-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="border border-navy-200/70 p-7">
                  <p className="kicker text-navy-400">More entries</p>
                  <ul className="mt-4 space-y-3">
                    {others.map((other) => (
                      <li key={other.slug}>
                        <Link
                          href={`/projects/${other.slug}`}
                          className="group flex items-center justify-between gap-3 text-[0.92rem] text-navy-700 transition-colors hover:text-accent-600"
                        >
                          {other.title}
                          <ArrowRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href="/projects" className="text-[0.85rem] font-semibold text-accent-600 link-underline">
                        Browse all projects
                      </Link>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Your Turn"
        title="Want to build work like this?"
        lead={
          project.division === "AI Academy"
            ? "The AI Academy teaches the practical AI skills behind experiments like this one — join a batch and build your own."
            : "Our programmes end in projects exactly like this — reviewed, documented and defensible. Join a batch and build yours."
        }
        primaryCta={{ label: "Enquire About Admission", href: "/contact" }}
        secondaryCta={{ label: "Explore Programmes", href: "/academics" }}
      />
    </>
  );
}
