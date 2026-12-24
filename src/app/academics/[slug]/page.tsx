import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, ArrowRight, Users, Layers } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { courses, getCourse } from "@/data/courses";
import { pageMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return {};
  return pageMetadata({
    title: `${course.title} Course in Bareilly`,
    description: `${course.tagline} ${course.summary}`,
    path: `/academics/${course.slug}`,
    keywords: [course.title.toLowerCase(), `${course.title} course Bareilly`, "technical training Bareilly"],
  });
}

export default async function CoursePage({ params }: Params) {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) notFound();

  const related = courses
    .filter((c) => c.category === course.category && c.slug !== course.slug)
    .slice(0, 4);

  return (
    <>
      <header className="relative overflow-hidden bg-navy-975 text-ivory-50">
        <div className="container-page pb-14 pt-9 md:pb-20 md:pt-12 lg:pb-24">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-300">
            <Link href="/" className="hover:text-white">Home</Link><span aria-hidden className="mx-2 text-navy-500">/</span>
            <Link href="/academics" className="hover:text-white">Technical Academics</Link><span aria-hidden className="mx-2 text-navy-500">/</span>
            <span aria-current="page" className="text-ivory-100">{course.title}</span>
          </nav>
          <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="kicker text-accent-300">{course.category} / Technical Academics</p>
                <h1 className="mt-5 font-heading text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-ivory-50 sm:text-6xl lg:text-7xl">{course.title}</h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">{course.tagline}</p>
                <div className="mt-8 flex flex-wrap gap-2.5">
                  <Tag tone="dark">{course.level}</Tag><Tag tone="dark">{course.category}</Tag>
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.1} className="lg:col-span-3 lg:col-start-10">
              <div className="border-l border-white/20 pl-6">
                <p className="kicker text-navy-400">Course overview</p>
                <p className="mt-3 text-sm leading-relaxed text-navy-200">{course.summary}</p>
                <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-300 hover:text-white">Ask about this course <ArrowRight aria-hidden className="size-4" /></Link>
              </div>
            </Reveal>
          </div>
        </div>
      </header>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ---- Main column ---- */}
          <div className="lg:col-span-7">
            <SectionHeading kicker="Course Overview" title="What this course is." />
            <Reveal delay={0.1} className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              {course.overview.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </Reveal>

            <Reveal delay={0.14} className="mt-12">
              <SectionHeading
                kicker="Indicative Modules"
                title="What the course covers."
              />
            </Reveal>
            <div className="mt-8 divide-y divide-navy-200/70 border-y border-navy-200/70">
              {course.indicativeModules.map((mod, i) => (
                <Reveal key={mod.module} delay={0.05 * i}>
                  <div className="py-6">
                    <div className="flex items-baseline gap-4">
                      <span className="kicker text-accent-600">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-heading text-[1.08rem] font-semibold text-navy-900">
                        {mod.module}
                      </h3>
                    </div>
                    <ul className="mt-3 grid gap-2 pl-14 sm:grid-cols-2">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-navy-600"
                        >
                          <span aria-hidden className="mt-2 size-1 shrink-0 bg-accent-500" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
            <InfoNote className="mt-8">
              Modules above are indicative and periodically refined with the
              technology itself. Exact batch schedule, duration, fees and
              seat availability for this course are confirmed by E-School
              management at enquiry.
            </InfoNote>
          </div>

          {/* ---- Sidebar ---- */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28 lg:space-y-8">
              <Reveal>
                <div className="border border-navy-200/70 bg-ivory-100/60 p-7">
                  <p className="kicker text-navy-400">Course at a glance</p>
                  <dl className="mt-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <Layers aria-hidden className="mt-0.5 size-4.5 shrink-0 text-accent-600" />
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-navy-900">Division</dt>
                        <dd className="text-[0.85rem] text-navy-600">Technical Academics</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle2 aria-hidden className="mt-0.5 size-4.5 shrink-0 text-accent-600" />
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-navy-900">Level</dt>
                        <dd className="text-[0.85rem] text-navy-600">{course.level}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users aria-hidden className="mt-0.5 size-4.5 shrink-0 text-accent-600" />
                      <div>
                        <dt className="text-[0.8rem] font-semibold text-navy-900">Suited to</dt>
                        <dd className="text-[0.85rem] leading-relaxed text-navy-600">{course.suitedTo}</dd>
                      </div>
                    </div>
                  </dl>
                  <div className="mt-6 border-t border-ivory-300 pt-5">
                    <p className="text-[0.8rem] font-semibold text-navy-900">Technologies</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {course.technologies.map((tech) => (
                        <Tag key={tech} tone="muted">{tech}</Tag>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <div className="border border-navy-200/70 p-7">
                  <p className="kicker text-navy-400">What you'll be able to do</p>
                  <ul className="mt-5 space-y-3">
                    {course.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-navy-700">
                        <CheckCircle2 aria-hidden className="mt-0.5 size-4 shrink-0 text-lime-600" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {related.length > 0 ? (
                <Reveal delay={0.14}>
                  <div className="border border-navy-200/70 p-7">
                    <p className="kicker text-navy-400">Related courses</p>
                    <ul className="mt-4 space-y-3">
                      {related.map((rel) => (
                        <li key={rel.slug}>
                          <Link
                            href={`/academics/${rel.slug}`}
                            className="group flex items-center justify-between gap-3 text-[0.92rem] text-navy-700 transition-colors hover:text-accent-600"
                          >
                            {rel.title}
                            <ArrowRight aria-hidden className="size-4 opacity-0 transition-opacity group-hover:opacity-100" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Course Enquiry"
        title={`Ask about ${course.title}.`}
        lead={`Batches, schedules, prerequisites and fees for ${course.title} are confirmed by the institute at enquiry — start with a conversation about your background and goals.`}
        primaryCta={{ label: "Enquire About This Course", href: "/contact" }}
        secondaryCta={{ label: "Back to All Courses", href: "/academics" }}
      />
    </>
  );
}
