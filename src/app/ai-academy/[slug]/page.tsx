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
