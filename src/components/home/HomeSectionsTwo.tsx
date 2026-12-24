import Image from "next/image";
import Link from "next/link";
import {
  Quote,
  Hammer,
  FolderGit2,
  ClipboardCheck,
  FileText,
  MessageSquare,
  Briefcase,
  ArrowRight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { projects } from "@/data/projects";
import { faculty } from "@/data/faculty";
import { cn } from "@/lib/utils";

const projectTileImages: Record<string, string> = {
  "Web Application": "/images/projects/project-web-app.svg",
  "Mobile Application": "/images/projects/project-mobile-app.svg",
  "Software Project": "/images/projects/project-software.svg",
  "AI Experiment": "/images/projects/project-ai-experiment.svg",
};

/* ------------------------------------------------------------------ */
/* 6. Practical learning & internship                                  */
/* ------------------------------------------------------------------ */
const practicalSteps = [
  {
    icon: Hammer,
    title: "Learn by building",
    text: "Every concept is exercised in code the same day it is taught — assignments are graded like production work.",
  },
  {
    icon: FolderGit2,
    title: "Build real projects",
    text: "Course capstones and summer training are structured around complete applications, not toy exercises.",
  },
  {
    icon: ClipboardCheck,
    title: "Get reviewed properly",
    text: "Code reviews, vivas and interview-style assessments prepare students for how employers actually evaluate.",
  },
];

export function PracticalLearningSection() {
  return (
    <Section tone="ivoryAlt">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <SectionHeading
            kicker="Practical Learning"
            title="Theory decides what you know. Practice decides what you can do."
            lead="E-School's teaching method is practice-first — and it extends beyond the classroom into summer training and structured internships."
          />
          <div className="mt-9 space-y-6">
            {practicalSteps.map((step, i) => (
              <Reveal key={step.title} delay={0.06 * i} className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-edge border border-navy-200 bg-ivory-50">
                  <step.icon aria-hidden className="size-5 text-accent-600" />
                </span>
                <div>
                  <p className="font-heading text-[1rem] font-semibold text-navy-900">{step.title}</p>
                  <p className="mt-1 max-w-md text-[0.9rem] leading-relaxed text-navy-600">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.22} className="mt-9 flex flex-wrap gap-3">
            <Button href="/internship" variant="outline" withArrow>
              Internship Programme
            </Button>
            <Button href="/summer-training" variant="outline" withArrow>
              Summer Training
            </Button>
          </Reveal>
        </div>
        <div className="lg:col-span-6">
          <Reveal delay={0.12}>
            <Figure
              src="/images/home/instructor-led-training.jpg"
              alt="An E-School instructor presenting while students work on their laptops during a training session"
              ratio="16/10"
              caption="Instructor-led sessions with guided, hands-on practice."
            />
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Student projects showcase                                       */
/* ------------------------------------------------------------------ */
export function ProjectsSection() {
  return (
    <Section tone="navy">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          tone="dark"
          kicker="Student Work"
          title="The proof of any institute is what its students can build."
          lead="Web applications, mobile apps, software systems and AI experiments — the work our students produce at the end of their programmes."
        />
        <Reveal delay={0.15}>
          <Button href="/projects" variant="onDark" withArrow>
            View Project Showcase
          </Button>
        </Reveal>
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {projects.slice(0, 4).map((project, i) => (
          <Reveal key={project.slug} delay={0.06 * i} className="h-full">
            <Link
              href={`/projects/${project.slug}`}
              className="group flex h-full flex-col border border-white/10 transition-colors duration-300 hover:border-accent-300/50"
            >
              <div className="relative aspect-[8/5] shrink-0 overflow-hidden">
                <Image
                  src={projectTileImages[project.category]}
                  alt={`Placeholder artwork for the ${project.title} student project example`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.7rem] uppercase tracking-[0.14em] text-navy-400">
                  {project.category}
                </p>
                <h3 className="mt-2 font-heading text-[0.98rem] font-semibold text-ivory-50 group-hover:text-accent-200">
                  {project.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-[0.82rem] leading-snug text-navy-300">
                  {project.summary}
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mt-8 text-[0.78rem] text-navy-400">
          Projects shown are illustrative examples of the kind of work
          students build — verified student projects replace them as media
          and permissions are collected.
        </p>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Placement assistance                                            */
/* ------------------------------------------------------------------ */
const placementItems = [
  {
    icon: FileText,
    title: "Resume & portfolio guidance",
    text: "Structured feedback on resumes, GitHub profiles and project portfolios — the artefacts employers actually read.",
  },
  {
    icon: MessageSquare,
    title: "Interview preparation",
    text: "Mock technical interviews, question drills and communication practice for real interview conditions.",
  },
  {
    icon: Briefcase,
    title: "Career direction",
    text: "Guidance on roles, technologies and career paths suited to each student's strengths.",
  },
];

export function PlacementSection() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              kicker="Placement Assistance"
              title="Prepared properly. Presented confidently."
              lead="Our placement assistance exists to make students genuinely employable — technical depth, presentation skills and interview readiness."
            />
            <Reveal delay={0.18} className="mt-8">
              <Button href="/placement-assistance" variant="secondary" withArrow>
                How We Prepare Students
              </Button>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="divide-y divide-navy-200/70 border-y border-navy-200/70">
            {placementItems.map((item, i) => (
              <Reveal key={item.title} delay={0.05 * i}>
                <div className="flex items-start gap-5 py-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-edge border border-navy-200 bg-ivory-100">
                    <item.icon aria-hidden className="size-5 text-accent-600" />
                  </span>
                  <div>
                    <h3 className="font-heading text-[1.05rem] font-semibold text-navy-900">{item.title}</h3>
                    <p className="mt-1.5 max-w-lg text-[0.92rem] leading-relaxed text-navy-600">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <InfoNote tone="note" className="mt-8">
            We provide preparation and assistance — we do not promise
            guaranteed placement. Placement outcomes depend on student
            performance and market conditions, and we present them honestly.
          </InfoNote>
        </div>
      </div>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Student testimonials (honest empty state)                        */
/* ------------------------------------------------------------------ */
export function TestimonialsSection() {
  return (
    <Section tone="ivoryAlt">
      <SectionHeading
        align="center"
        kicker="Student Stories"
        title="Words we are waiting to publish."
        lead="We only publish student testimonials that are verified and shared with written permission — so until each story is confirmed, here is the space it will occupy."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <Reveal key={i} delay={0.07 * i}>
            <div className="flex h-full flex-col justify-between gap-8 rounded-tile border border-dashed border-ivory-300 bg-ivory-50/60 p-7">
              <div>
                <Quote aria-hidden className="size-6 text-ivory-400" />
                <p className="mt-4 text-[0.92rem] italic leading-relaxed text-navy-400">
                  A verified student story — collected with the student&apos;s
                  written permission — will appear here.
                </p>
              </div>
              <div className="flex items-center gap-3 border-t border-ivory-300 pt-5">
                <span aria-hidden className="size-9 rounded-full bg-ivory-200" />
                <div className="text-[0.78rem] text-navy-400">
                  <p className="font-semibold text-navy-500">Student name</p>
                  <p>Programme &amp; batch — pending verification</p>
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.15}>
        <InfoNote className="mx-auto mt-10 max-w-2xl" tone="note">
          This section deliberately contains no fabricated testimonials. As
          E-School collects verified stories — with photographs and
          permissions — they are added here and on the Alumni page.
        </InfoNote>
      </Reveal>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Faculty & mentors                                               */
/* ------------------------------------------------------------------ */
const facultyImages = [
  "/images/faculty/faculty-01.svg",
  "/images/faculty/faculty-02.svg",
  "/images/faculty/faculty-03.svg",
  "/images/faculty/faculty-04.svg",
];

export function FacultySection() {
  return (
    <Section>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          kicker="Faculty & Mentors"
          title="Teachers who build what they teach."
          lead="E-School's teaching team spans both divisions — and the AI Academy is staffed by dedicated AI faculty."
        />
        <Reveal delay={0.15}>
          <Button href="/about#faculty" variant="outline" withArrow>
            Meet the Team
          </Button>
        </Reveal>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {faculty.map((member, i) => (
          <Reveal key={member.id} delay={0.06 * i}>
            <div className="border border-navy-200/70">
              <div className="relative aspect-[4/5] overflow-hidden bg-navy-950">
                <Image
                  src={facultyImages[i]}
                  alt={`Placeholder for the ${member.role} faculty photograph`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-[0.68rem] uppercase tracking-[0.14em] text-accent-600">
                  {member.division}
                </p>
                <h3 className="mt-1.5 font-heading text-[1rem] font-semibold text-navy-900">
                  {member.role}
                </h3>
                <p className="mt-1 text-[0.8rem] text-navy-500">{member.area}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <InfoNote className="mt-8" tone="note">
          Faculty names, photographs and credentials are published only with
          each teacher&apos;s permission — these slots await confirmed
          profiles from E-School management.
        </InfoNote>
      </Reveal>
    </Section>
  );
}
