import Link from "next/link";
import { ArrowRight, FileText, MessageSquare, FolderGit2, UserRound, Handshake, Wrench, GraduationCap } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Placement Assistance — Career & Interview Preparation",
  description:
    "E-School's placement assistance: resume and portfolio guidance, mock technical interviews, communication practice and honest career direction — preparation and assistance, honestly positioned.",
  path: "/placement-assistance",
});

const supportPillars = [
  {
    icon: FileText,
    title: "Resume guidance",
    text: "Line-level feedback on resumes — what employers in each technology actually read, and what to remove. Honest, specific, repeatable.",
  },
  {
    icon: FolderGit2,
    title: "Portfolio & project review",
    text: "Code repositories and capstone projects reviewed the way a hiring engineer would look at them: structure, commits, documentation, depth.",
  },
  {
    icon: MessageSquare,
    title: "Interview preparation",
    text: "Mock technical interviews with real question pressure — technical rounds, HR rounds and the discussion of projects students actually built.",
  },
  {
    icon: UserRound,
    title: "Communication practice",
    text: "Explaining code, defending decisions and presenting work — the skill that most often decides an interview, trained deliberately.",
  },
  {
    icon: Wrench,
    title: "Technical sharpening",
    text: "Data structures, algorithms and language fundamentals refreshed through problem practice before interviews — aligned with each role's bar.",
  },
  {
    icon: Handshake,
    title: "Employer connections",
    text: "Where E-School's network of local employers and its own development organisation have openings, prepared students are put forward — matched to fit, not pushed indiscriminately.",
  },
];

export default function PlacementAssistancePage() {
  return (
    <>
      <PageHero
        kicker="Career & Training"
        title="We prepare students for the market — and tell the truth about it."
        lead="Placement assistance at E-School is a preparation system: resumes, portfolios, mock interviews, technical sharpening and employer connections. What we do not do is promise outcomes."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Career & Training" },
          { label: "Placement Assistance" },
        ]}
        primaryCta={{ label: "Ask About Placement Support", href: "/contact" }}
        secondaryCta={{ label: "Meet Our Alumni", href: "/alumni" }}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Overview"
                title="Assistance, preparation, honesty."
                lead="Employability is built in the classroom and proven in the interview. Our placement assistance exists to make sure neither stage is left to chance — and to be honest about where responsibility lies."
              />
              <InfoNote className="mt-8" tone="note">
                E-School does not guarantee placement. Outcomes depend on
                each student&apos;s capability, effort and market conditions.
                We promise preparation and assistance — precisely described,
                never inflated.
              </InfoNote>
              <Reveal delay={0.2} className="mt-8">
                <Figure
                  src="/images/placements/interview-preparation.svg"
                  placeholderNote="Career preparation photograph placeholder"
                  ratio="4/3"
                  caption="Mock interviews and resume workshops — photograph to be published."
                />
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid gap-5 sm:grid-cols-2">
              {supportPillars.map((pillar, i) => (
                <Reveal key={pillar.title} delay={0.05 * i}>
                  <div className="h-full border border-navy-200/70 bg-ivory-50 p-6">
                    <pillar.icon aria-hidden className="size-6 text-accent-600" />
                    <h3 className="mt-4 font-heading text-[1.02rem] font-semibold text-navy-900">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-[0.88rem] leading-relaxed text-navy-600">
                      {pillar.text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.15} className="mt-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border border-navy-200/70 bg-navy-950 p-7 text-ivory-100">
                <div className="flex items-center gap-4">
                  <GraduationCap aria-hidden className="size-8 text-accent-300" />
                  <div>
                    <p className="font-heading text-[1.05rem] font-semibold text-ivory-50">
                      Career preparation for both divisions
                    </p>
                    <p className="mt-1 text-[0.85rem] text-navy-300">
                      Technical academics and AI Academy students receive the
                      same placement assistance system.
                    </p>
                  </div>
                </div>
                <Link
                  href="/alumni"
                  className="group flex items-center gap-2 font-heading text-[0.92rem] font-semibold text-accent-300"
                >
                  Read alumni stories
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt" ariaLabel="How preparation runs">
        <SectionHeading
          kicker="How It Runs"
          title="Preparation is scheduled, not accidental."
          lead="Placement support runs as a cycle through every course — not a last-week scramble."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Portfolio audit",
              text: "Early in the course, each student's resume and projects are audited against the roles they're targeting.",
            },
            {
              step: "02",
              title: "Targeted gap work",
              text: "Students close identified gaps through assignments and problem practice before interview season.",
            },
            {
              step: "03",
              title: "Mock interview rounds",
              text: "Repeated technical and HR mock interviews with written feedback after each round.",
            },
            {
              step: "04",
              title: "Referrals & references",
              text: "Where openings exist in the employer network, genuinely prepared students are referred with honest references.",
            },
          ].map((phase, i) => (
            <Reveal key={phase.step} delay={0.05 * i}>
              <div className="h-full border-t-2 border-navy-300 pt-5">
                <p className="kicker text-accent-600">{phase.step}</p>
                <h3 className="mt-2 font-heading text-[1.02rem] font-semibold text-navy-900">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-navy-600">
                  {phase.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection
        kicker="Career Conversation"
        title="Tell us the role you want. We'll tell you the gap."
        lead="An honest gap analysis is the most useful thing an institute can give a job-seeker. Come for one — whether or not you enrol."
        primaryCta={{ label: "Talk to Our Team", href: "/contact" }}
        secondaryCta={{ label: "Explore Internships", href: "/internship" }}
      />
    </>
  );
}
