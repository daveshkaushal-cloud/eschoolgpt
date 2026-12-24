import { CalendarRange, Hammer, ClipboardCheck, Presentation, Users } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Tag } from "@/components/ui/Tag";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Summer Training — Focused Practical Programmes",
  description:
    "E-School's summer training programmes: intensive, project-based technology training in Bareilly across programming, web, mobile, cloud and AI — with assignments, reviews and a completed project.",
  path: "/summer-training",
});

const tracks = [
  {
    title: "Programming Foundations",
    items: ["C / C++", "Java", "Python", "Data structures & algorithms"],
  },
  {
    title: "Web Development",
    items: ["HTML, CSS & JavaScript", "Django", "MERN / MEAN stack", "PHP & MySQL"],
  },
  {
    title: "Mobile Development",
    items: ["Android", "Flutter", "React Native"],
  },
  {
    title: "Cloud & Data",
    items: ["AWS & cloud fundamentals", "Machine learning", "Databases & CS core"],
  },
  {
    title: "AI Academy",
    items: ["AI Fundamentals", "AI for Coding", "Content & automation tracks (proposed)"],
  },
];

const process = [
  {
    icon: CalendarRange,
    title: "Choose a track",
    text: "Pick the technology area that matches your goal — or ask us to recommend one from your background.",
  },
  {
    icon: Hammer,
    title: "Train daily, hands-on",
    text: "Concepts each morning, supervised practice each day — the ratio students actually remember.",
  },
  {
    icon: ClipboardCheck,
    title: "Build assignments",
    text: "Graded assignments build toward a complete project, reviewed with individual feedback.",
  },
  {
    icon: Presentation,
    title: "Present your project",
    text: "The programme closes with a project presentation and viva — the same standard our courses hold.",
  },
];

export default function SummerTrainingPage() {
  return (
    <>
      <PageHero
        kicker="Career & Training"
        title="Summer training that ends with a project, not just a certificate."
        lead="E-School's summer training compresses our teaching method into a focused window — concepts, daily practice, graded assignments and a completed, presented project."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Career & Training" },
          { label: "Summer Training" },
        ]}
        primaryCta={{ label: "Enquire About Summer Training", href: "/contact" }}
        secondaryCta={{ label: "See Internships", href: "/internship" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Introduction"
              title="The gap between finishing a syllabus and building software."
              lead="Summer training at E-School is designed for exactly that gap — the weeks where a student either consolidates real skills or lets them drift. We keep them consolidating."
            />
            <Reveal delay={0.12} className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              <p>
                Programmes run in focused batches across our technical
                training areas — and, from this year, in the AI Academy&apos;s
                applied AI tracks. Students train on the same rhythm as our
                full courses: taught concepts, same-day practice, graded
                assignments and a final, reviewed project.
              </p>
              <p>
                The output is concrete: a completed project a student can
                demonstrate, explain and defend — whether for a college
                requirement, a portfolio, or the first line of a resume.
              </p>
            </Reveal>
            <InfoNote className="mt-8">
              Summer batch dates, durations and fees are confirmed by
              E-School management each season — enquire for the current
              schedule and seat availability.
            </InfoNote>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <Figure
                src="/images/home/instructor-led-training.jpg"
                alt="An E-School instructor leading a training session while students work on their laptops"
                ratio="4/3"
                caption="Instructor-led sessions with daily hands-on practice."
              />
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt" ariaLabel="Training programmes">
        <SectionHeading
          kicker="Training Programmes"
          title="Tracks across both divisions."
          lead="Summer training runs across the technical academics catalogue — with AI Academy tracks available as the division opens."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tracks.map((track, i) => (
            <Reveal key={track.title} delay={0.05 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-7">
                <h3 className="font-heading text-[1.08rem] font-semibold text-navy-900">
                  {track.title}
                </h3>
                <ul className="mt-4 space-y-2">
                  {track.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-navy-600">
                      <span aria-hidden className="mt-2 size-1 shrink-0 bg-accent-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 border-t border-ivory-300 pt-4">
                  <Button href="/academics" variant="ghost" size="sm" withArrow>
                    View courses
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section ariaLabel="Projects and assignments">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Practical Learning"
                title="Assignments that become a project. A project that becomes evidence."
                lead="Every summer programme is structured so its assignments accumulate into one coherent final project — reviewed, documented and presented."
              />
              <Reveal delay={0.18} className="mt-8 flex flex-wrap gap-2">
                <Tag tone="outline">Daily assignments</Tag>
                <Tag tone="outline">Reviewed code</Tag>
                <Tag tone="outline">Final project</Tag>
                <Tag tone="outline">Viva presentation</Tag>
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ol className="space-y-0 divide-y divide-navy-200/70 border-y border-navy-200/70">
              {process.map((step, i) => (
                <Reveal as="li" key={step.title} delay={0.05 * i}>
                  <div className="flex items-start gap-5 py-6">
                    <span className="grid size-11 shrink-0 place-items-center rounded-edge border border-navy-200 bg-ivory-100">
                      <step.icon aria-hidden className="size-5 text-accent-600" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[1.05rem] font-semibold text-navy-900">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-[0.92rem] leading-relaxed text-navy-600">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
            <InfoNote className="mt-8" tone="note">
              Summer training is open to students from any college or
              university — and to working professionals upgrading skills.
            </InfoNote>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Summer Training Enquiry"
        title="Reserve your summer properly."
        lead="Tell us your course year, your college and your goal — we'll recommend the track and confirm the current batch schedule for you."
        primaryCta={{ label: "Enquire About Summer Training", href: "/contact" }}
        secondaryCta={{ label: "Browse All Courses", href: "/academics" }}
      />
    </>
  );
}
