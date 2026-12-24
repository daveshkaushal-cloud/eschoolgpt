import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { services, techExpertise, devProcess } from "@/data/software";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development — Web, Mobile & Custom Software",
  description:
    "E-School is also a software development organisation: web application development, mobile applications, custom software solutions and business automation — with a documented, client-facing development process.",
  path: "/software-development",
});

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <PageHero
        kicker="Software Development"
        title="We build the software we teach you to build."
        lead="Beyond education, E-School runs a working software development organisation — designing and shipping web applications, mobile apps, custom business software and AI-assisted automation for clients."
        crumbs={[{ label: "Home", href: "/" }, { label: "Software Development" }]}
        primaryCta={{ label: "Discuss a Project", href: "/contact" }}
        secondaryCta={{ label: "See Student Work", href: "/projects" }}
      />

      {/* ------------------------------ Overview ------------------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Overview"
              title="A development organisation, not just an institute."
              lead="Clients hire E-School for one reason: the team writes software it must itself live with — maintainable, documented, reviewed and supported after handover."
            />
            <Reveal delay={0.16} className="mt-8 grid gap-4">
              {[
                "Written scope and design sign-off before code is written",
                "Working software demonstrated at every stage",
                "Documentation and staff training at handover",
                "Post-delivery support and refinement",
              ].map((point) => (
                <p key={point} className="flex items-start gap-2.5 text-[0.92rem] leading-relaxed text-navy-700">
                  <span aria-hidden className="mt-2 size-1.5 shrink-0 bg-accent-500" />
                  {point}
                </p>
              ))}
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <Figure
                src="/images/software-development/development-team.jpg"
                alt="The E-School software development team collaborating during a project build session"
                ratio="16/10"
                caption="A build session in the development organisation — project work in progress."
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Services ------------------------------ */}
      <Section tone="ivoryAlt" ariaLabel="Development services">
        <SectionHeading
          kicker="What We Build"
          title="Four kinds of work, one engineering standard."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={0.05 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-heading text-[1.12rem] font-semibold text-navy-900">
                    {service.title}
                  </h3>
                  <span className="kicker text-accent-600">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-navy-600">
                  {service.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-[0.85rem] leading-relaxed text-navy-600">
                      <span aria-hidden className="mt-2 size-1 shrink-0 bg-accent-500" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Process ------------------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Development Process"
              title="Understand. Design. Build. Deliver. Support."
            />
            <ol className="mt-10 space-y-0 divide-y divide-navy-200/70 border-y border-navy-200/70">
              {devProcess.map((step, i) => (
                <Reveal as="li" key={step.step} delay={0.05 * i}>
                  <div className="grid gap-3 py-6 sm:grid-cols-12">
                    <span className="kicker text-accent-600 sm:col-span-1">{step.step}</span>
                    <div className="sm:col-span-11">
                      <h3 className="font-heading text-[1.08rem] font-semibold text-navy-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-xl text-[0.92rem] leading-relaxed text-navy-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal delay={0.12}>
                <Figure
                  src="/images/software-development/team-collaboration.jpg"
                  alt="Developers reviewing work together at a shared table during a project"
                  ratio="4/5"
                  caption="Collaboration and review — part of every delivery."
                />
              </Reveal>
            </div>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Expertise ------------------------------ */}
      <Section tone="navy" ariaLabel="Technology expertise">
        <SectionHeading
          tone="dark"
          kicker="Technology Expertise"
          title="The stack we work in."
          lead="Chosen for longevity and employability — and it is the same stack we teach, so client work and training stay in sync."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {techExpertise.map((group, i) => (
            <Reveal key={group.group} delay={0.06 * i}>
              <div className="border border-white/10 p-7">
                <p className="kicker text-accent-300">{group.group}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-edge border border-white/15 px-3 py-1.5 text-[0.82rem] text-navy-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Interface work ------------------------------ */}
      <Section>
        <SectionHeading
          kicker="Interface Work"
          title="How our software looks and feels."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <Figure
              src="/screenshots/applications/dashboard-ui-mockup.svg"
              alt="Illustrative dashboard interface mockup showing the kind of admin panels E-School builds"
              ratio="16/10"
              placeholderNote="Illustrative interface mockup — not an actual product screenshot"
              caption="Illustrative dashboard mockup — the standard of interface our teams design (not an actual product screenshot)."
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Figure
              src="/screenshots/coding/code-editor-wide.png"
              alt="A real code editor in daily use within the development team"
              ratio="16/10"
              caption="Inside the editors the team works in daily."
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </Reveal>
        </div>
      </Section>

      {/* ------------------------------ Showcase teaser ------------------------------ */}
      <Section tone="ivoryAlt" ariaLabel="Project showcase">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            kicker="Project Showcase"
            title="Recent client & build work."
            lead="Selected engagements and representative builds — detailed entries live in the project showcase."
          />
          <Reveal delay={0.15}>
            <Link
              href="/projects"
              className="group flex items-center gap-2 font-heading text-[0.95rem] font-semibold text-accent-600"
            >
              Open the showcase
              <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects
            .filter((p) => p.division === "Software Development")
            .map((project, i) => (
              <Reveal key={project.slug} delay={0.06 * i}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block border border-navy-200/70 bg-ivory-50 transition-colors hover:border-accent-400"
                >
                  <div className="p-7">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[0.7rem] uppercase tracking-[0.14em] text-navy-400">
                        {project.category}
                      </p>
                      <Tag tone="muted">Illustrative example</Tag>
                    </div>
                    <h3 className="mt-3 font-heading text-[1.1rem] font-semibold text-navy-900 group-hover:text-accent-600">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-navy-600">
                      {project.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <Tag key={tech} tone="outline">{tech}</Tag>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
        </div>
      </Section>

      <CTASection
        kicker="Project Enquiry"
        title="Have software that needs building properly?"
        lead="Tell us the business problem you're solving. We'll scope it honestly — with a written understanding phase before a single line of code — and tell you plainly if it's something we should build together."
        primaryCta={{ label: "Start a Project Conversation", href: "/contact" }}
        secondaryCta={{ label: "Explore Our Training", href: "/academics" }}
      />
    </>
  );
}
