import Image from "next/image";
import Link from "next/link";
import {
  Code2,
  FlaskConical,
  Palette,
  Video,
  Bot,
  Briefcase,
  Sparkles,
  Users,
  Wrench,
  FolderGit2,
  ArrowRight,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { CTASection } from "@/components/ui/CTASection";
import { aiCourses } from "@/data/ai-courses";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "E-School AI Academy — Dedicated AI Education Division",
  description:
    "The E-School AI Academy is a dedicated AI education division in Bareilly with separate classes and dedicated faculty — practical AI skills for coding, research, design, video and content creation, and automation with agents.",
  path: "/ai-academy",
});

const whyLearnAi = [
  {
    icon: Code2,
    title: "AI is changing programming",
    text: "AI assistants now write, explain, test and debug code — developers who command them work at a different pace.",
  },
  {
    icon: FlaskConical,
    title: "AI is changing research",
    text: "Gathering, summarising and cross-checking information — the mechanical half of study — is being transformed.",
  },
  {
    icon: Palette,
    title: "AI is changing design",
    text: "Concepting, iterating and producing visual assets at a speed manual workflows cannot match.",
  },
  {
    icon: Video,
    title: "AI is changing content",
    text: "Scripts, voice, editing and packaging for video and written media now run through AI-accelerated pipelines.",
  },
  {
    icon: Bot,
    title: "AI is changing automation",
    text: "Chatbots and agents are beginning to handle multi-step, tool-using work under human oversight.",
  },
  {
    icon: Briefcase,
    title: "AI is changing every career",
    text: "Business productivity, analysis and communication — in every sector — increasingly assume AI fluency.",
  },
];

const practicePrinciples = [
  {
    icon: Users,
    title: "Dedicated AI faculty",
    text: "The AI Academy is staffed by its own dedicated teachers — separate classes, separate division, same E-School quality bar.",
  },
  {
    icon: Wrench,
    title: "Guided tool labs",
    text: "Sessions run inside real AI tools — prompting, verifying, iterating — with structured feedback, not passive demos.",
  },
  {
    icon: FolderGit2,
    title: "Applied capstones",
    text: "Each programme closes with a documented, real-world AI workflow or build a student can defend in an interview.",
  },
];

const toolLandscape = [
  { group: "Conversational AI", items: ["Leading chat assistants", "Research-capable models", "Comparison across providers"] },
  { group: "Creative tools", items: ["Image generation platforms", "AI design assistants", "Video and audio pipelines"] },
  { group: "Developer tools", items: ["AI code assistants", "AI testing and review workflows", "AI-assisted debugging"] },
  { group: "Automation", items: ["Workflow automation platforms", "Chatbot frameworks", "Agent orchestration patterns"] },
];

export default function AiAcademyPage() {
  return (
    <>
      {/* ------------------------------ Hero ------------------------------ */}
      <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_100%_at_80%_0%,rgba(181,221,69,0.13),transparent_60%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "clamp(72px, 10vw, 140px) 100%",
          }}
        />
        <Container className="relative pt-10 pb-14 md:pt-14 md:pb-20">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "AI Academy" }]} tone="dark" />
          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="kicker text-lime-400">
                  <span aria-hidden className="mr-3 inline-block h-px w-8 bg-current align-middle" />
                  E-School AI Academy · A Dedicated Division
                </p>
              </Reveal>
              <Reveal delay={0.08}>
                <h1 className="mt-4 font-heading text-[2.3rem] font-semibold leading-[1.06] tracking-[-0.025em] text-ivory-50 sm:text-5xl lg:text-[3.55rem]">
                  The Next Chapter of Learning{" "}
                  <span className="text-lime-400">Starts with AI.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.16}>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
                  E-School&apos;s AI Academy is a dedicated AI education
                  division — separate classes, dedicated teachers — teaching
                  students to use AI tools effectively across coding,
                  research, design, content creation, business productivity
                  and automation.
                </p>
              </Reveal>
              <Reveal delay={0.24} className="mt-9 flex flex-wrap gap-3">
                <Button href="#programmes" variant="lime" size="lg" withArrow>
                  Explore AI Programmes
                </Button>
                <Button href="/contact" variant="onDark" size="lg">
                  Enquire About Admission
                </Button>
              </Reveal>
              <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-[0.8rem] text-navy-300">
                <span className="flex items-center gap-2">
                  <Sparkles aria-hidden className="size-4 text-lime-400" /> Separate classes
                </span>
                <span className="flex items-center gap-2">
                  <Sparkles aria-hidden className="size-4 text-lime-400" /> Dedicated faculty
                </span>
                <span className="flex items-center gap-2">
                  <Sparkles aria-hidden className="size-4 text-lime-400" /> Practice-first method
                </span>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delay={0.15}>
                <div className="relative overflow-hidden rounded-tile border border-lime-400/25">
                  <div className="relative aspect-[1344/768]">
                    <Image
                      src="/images/ai-academy/ai-network-abstract.png"
                      alt="Abstract network visual representing the E-School AI Academy's dedicated AI education identity"
                      fill
                      priority
                      sizes="(min-width: 1024px) 42vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="absolute bottom-3 left-3 rounded-edge bg-navy-975/80 px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] text-lime-300 backdrop-blur-sm">
                    Division identity visual
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </header>

      {/* ------------------------------ Why learn AI ------------------------------ */}
      <Section>
        <SectionHeading
          kicker="Why Learn AI"
          title="AI is not one subject. It is the new baseline for every one."
          lead="Whatever field a student enters — development, research, design, media, business — the people who thrive will be those who command AI tools with judgement. That fluency is learnable, and it is what this Academy teaches."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyLearnAi.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-7">
                <item.icon aria-hidden className="size-6 text-lime-600" />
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

      {/* ------------------------------ Programmes ------------------------------ */}
      <Section tone="navy" id="programmes" ariaLabel="AI Academy programmes">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            tone="dark"
            lime
            kicker="What Students Will Learn"
            title="Six programmes, one progressive path."
            lead="From AI Fundamentals to automation and agents — each programme is a focused, practical track. Together they form a complete AI fluency."
          />
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {aiCourses.map((course, i) => (
            <Reveal key={course.slug} delay={0.05 * i}>
              <Link
                href={`/ai-academy/${course.slug}`}
                className="group flex h-full flex-col border border-white/10 p-7 transition-colors duration-300 hover:border-lime-400/50 hover:bg-white/[0.03]"
              >
                <span className="font-heading text-[1.8rem] font-bold text-lime-400/40 transition-colors group-hover:text-lime-400/70">
                  {course.number}
                </span>
                <h3 className="mt-3 font-heading text-[1.15rem] font-semibold text-ivory-50 group-hover:text-lime-200">
                  {course.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.88rem] leading-relaxed text-navy-300">
                  {course.summary}
                </p>
                <span className="mt-5 flex items-center gap-2 text-[0.82rem] font-semibold text-lime-300">
                  View programme
                  <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <InfoNote toneDark className="mt-8" title="Proposed programme areas">
          These six areas are the AI Academy&apos;s proposed programme
          structure. Final curriculum, schedule and faculty allocation are
          confirmed by E-School management before each programme opens — no
          fees, durations or certifications are published until then.
        </InfoNote>
      </Section>

      {/* ------------------------------ Faculty & approach ------------------------------ */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative aspect-[8/5] overflow-hidden rounded-tile border border-lime-600/30">
                <Image
                  src="/images/ai-academy/ai-classroom.svg"
                  alt="Placeholder for an E-School AI Academy class photograph — dedicated classes with dedicated faculty"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <SectionHeading
              lime
              kicker="Dedicated Faculty · Practical Approach"
              title="Separate classes. Dedicated teachers. Real tools from day one."
              lead="The AI Academy is not an add-on to existing technical courses — it is its own division. Its teachers are dedicated to it, and its method is laboratory-based: guided tool work, verification discipline and reviewed builds."
            />
            <div className="mt-8 space-y-6">
              {practicePrinciples.map((p, i) => (
                <Reveal key={p.title} delay={0.06 * i} className="flex items-start gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-edge border border-lime-600/40 bg-lime-400/10">
                    <p.icon aria-hidden className="size-5 text-lime-600" />
                  </span>
                  <div>
                    <p className="font-heading text-[1rem] font-semibold text-navy-900">{p.title}</p>
                    <p className="mt-1 max-w-md text-[0.9rem] leading-relaxed text-navy-600">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <InfoNote className="mt-8">
              AI faculty profiles are announced with the division&apos;s
              launch; names, credentials and photographs are published only
              with each teacher&apos;s permission.
            </InfoNote>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Tools & technologies ------------------------------ */}
      <Section tone="ivoryAlt">
        <SectionHeading
          kicker="Tools & Technologies"
          title="What students actually work with."
          lead="The Academy teaches tools, not brand loyalty — platforms are chosen for learning value and are taught transferably, so skills survive the next product cycle."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {toolLandscape.map((group, i) => (
            <Reveal key={group.group} delay={0.05 * i}>
              <div className="h-full border border-navy-200/70 bg-ivory-50 p-6">
                <p className="kicker text-lime-700">{group.group}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.88rem] leading-relaxed text-navy-600">
                      <span aria-hidden className="mt-2 size-1 shrink-0 bg-lime-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Student projects ------------------------------ */}
      <Section tone="navyDeep" ariaLabel="AI student projects">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              tone="dark"
              lime
              kicker="Student Projects"
              title="AI students finish with work, not just certificates."
              lead="AI Academy programmes close with documented capstones — grounded chatbots, verified research briefings, automation pipelines, content systems — collected in our project showcase alongside the institute's technical work."
            />
            <Reveal delay={0.16} className="mt-8">
              <Button href="/projects" variant="onDark" withArrow>
                Browse the Project Showcase
              </Button>
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <Link
                href="/projects"
                className="group block border border-white/10 transition-colors hover:border-lime-400/50"
              >
                <Image
                  src="/images/projects/project-ai-experiment.svg"
                  alt="Placeholder artwork for AI student experiment projects"
                  width={960}
                  height={600}
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="w-full"
                />
                <div className="flex items-center justify-between p-5">
                  <div>
                    <p className="text-[0.7rem] uppercase tracking-[0.14em] text-lime-400">AI Experiment</p>
                    <p className="mt-1 font-heading text-[0.95rem] font-semibold text-ivory-50">
                      Document chatbot & study automation — example work
                    </p>
                  </div>
                  <ArrowRight aria-hidden className="size-5 text-lime-300 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Course structure ------------------------------ */}
      <Section>
        <SectionHeading
          kicker="Course Structure"
          title="How AI Academy programmes are structured."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {[
            {
              step: "01",
              title: "Concept sessions",
              text: "How the AI capability works — models, limits, verification — taught with live demonstrations.",
            },
            {
              step: "02",
              title: "Guided labs",
              text: "Hands-on tool sessions where students drive the AI themselves under faculty supervision.",
            },
            {
              step: "03",
              title: "Reviewed builds",
              text: "Structured exercises and mini-projects reviewed with individual feedback.",
            },
            {
              step: "04",
              title: "Documented capstone",
              text: "A real-world AI workflow or build the student presents and defends — portfolio-ready.",
            },
          ].map((s, i) => (
            <Reveal key={s.step} delay={0.05 * i}>
              <div className="h-full border-t-2 border-navy-200 pt-5">
                <p className="kicker text-accent-600">{s.step}</p>
                <h3 className="mt-2 font-heading text-[1.02rem] font-semibold text-navy-900">{s.title}</h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-navy-600">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <InfoNote className="mt-10" tone="note">
          Advanced AI application development — including production chatbot
          and AI agent building — is included as a guided extension within
          AI Automation &amp; Agents, subject to final curriculum
          confirmation by management.
        </InfoNote>
      </Section>

      <CTASection
        lime
        kicker="AI Academy Enquiry"
        title="Ask about the AI Academy."
        lead="Whether you're a student, a working professional or a business owner — tell us what you want AI to do for you, and we'll map the right programme and batch."
        primaryCta={{ label: "Enquire About AI Academy", href: "/contact" }}
        secondaryCta={{ label: "Explore Technical Academics", href: "/academics" }}
      />
    </>
  );
}
