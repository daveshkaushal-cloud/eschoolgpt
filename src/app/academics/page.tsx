import Link from "next/link";
import { ArrowRight, Clock3, Layers, ClipboardCheck } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { coursesByCategory } from "@/data/courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Academics — Programming, Web, Mobile & Cloud Courses",
  description:
    "E-School's established technical education division: programming languages, web development, mobile development, cloud & DevOps and computer science core — taught practice-first in Bareilly.",
  path: "/academics",
});

const howCoursesRun = [
  {
    icon: Layers,
    title: "Concepts, taught live",
    text: "Every module opens with taught theory demonstrated on screen — not slides alone.",
  },
  {
    icon: Clock3,
    title: "Same-day practice",
    text: "Concepts are applied in supervised lab hours while the material is fresh.",
  },
  {
    icon: ClipboardCheck,
    title: "Review & capstone",
    text: "Code is reviewed individually, and each course closes with a reviewed capstone project and viva.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        kicker="Technical Academics"
        title="The established division. Taught the way the industry works."
        lead="Programming languages, web, mobile, cloud and computer science core — structured batches, continuous hands-on practice and professional review. These programmes continue exactly as they always have, independent of the new AI Academy."
        crumbs={[{ label: "Home", href: "/" }, { label: "Academics" }]}
        primaryCta={{ label: "Enquire About a Course", href: "/contact" }}
        secondaryCta={{ label: "Discover AI Academy", href: "/ai-academy" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Course Catalogue"
                title="Fourteen training areas. One standard of teaching."
                lead="Browse by category. Each course has a dedicated page with indicative modules, outcomes and who it suits."
              />
              <InfoNote className="mt-8">
                This catalogue reflects E-School&apos;s technical training
                areas. Batch availability, durations and fees are confirmed
                by the institute at the time of enquiry — nothing here is
                published as a fixed claim.
              </InfoNote>
              <nav aria-label="Course categories" className="mt-8 border-t border-navy-200/70 pt-6">
                <p className="kicker text-navy-400">On this page</p>
                <ul className="mt-3 space-y-2">
                  {coursesByCategory.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`#${cat.id}`}
                        className="link-underline text-[0.92rem] text-navy-700"
                      >
                        {cat.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>

          <div className="lg:col-span-8">
            {coursesByCategory.map((cat, ci) => (
              <section key={cat.id} id={cat.id} className={ci > 0 ? "mt-16 scroll-mt-24" : "scroll-mt-24"}>
                <Reveal>
                  <div className="flex items-baseline justify-between gap-4 border-b border-navy-300 pb-3">
                    <h2 className="font-heading text-[1.35rem] font-semibold text-navy-950">
                      {cat.name}
                    </h2>
                    <span className="kicker text-navy-400">
                      {cat.courses.length} {cat.courses.length === 1 ? "course" : "courses"}
                    </span>
                  </div>
                  <p className="mt-4 max-w-2xl text-[0.92rem] leading-relaxed text-navy-600">
                    {cat.blurb}
                  </p>
                </Reveal>
                <ul className="mt-4 divide-y divide-navy-200/60">
                  {cat.courses.map((course, i) => (
                    <Reveal as="li" key={course.slug} delay={0.04 * i}>
                      <Link
                        href={`/academics/${course.slug}`}
                        className="group flex flex-wrap items-center gap-x-6 gap-y-2 py-5 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <h3 className="font-heading text-[1.08rem] font-semibold text-navy-900 transition-colors group-hover:text-accent-600">
                            {course.title}
                          </h3>
                          <p className="mt-1 text-[0.88rem] leading-snug text-navy-500">
                            {course.tagline}
                          </p>
                        </div>
                        <Tag tone="outline">{course.level}</Tag>
                        <span className="flex items-center gap-2 text-[0.82rem] font-semibold text-accent-600">
                          View course
                          <ArrowRight
                            aria-hidden
                            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                          />
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt" ariaLabel="How our courses run">
        <SectionHeading
          kicker="How Courses Run"
          title="Every course follows the same proven rhythm."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {howCoursesRun.map((item, i) => (
            <Reveal key={item.title} delay={0.06 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-7">
                <item.icon aria-hidden className="size-6 text-accent-600" />
                <h3 className="mt-4 font-heading text-[1.05rem] font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.9rem] leading-relaxed text-navy-600">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        kicker="Course Enquiry"
        title="Not sure which course fits? Let's decide together."
        lead="Tell us your background and your goal — a job, a project, a specific technology — and we'll recommend the right course and the right batch."
        primaryCta={{ label: "Enquire About Courses", href: "/contact" }}
        secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
