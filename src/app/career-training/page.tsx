import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Code2, GraduationCap, Users
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Career & Training — Learn, Practise and Prepare | E-School",
  description: "Explore E-School's summer training, internships, placement preparation and alumni pathways.",
  path: "/career-training",
});

const pathways = [
  {
    number: "01",
    title: "Summer Training",
    eyebrow: "Focused learning",
    description: "Use a dedicated learning period to strengthen a technical skill, practise with guidance and work towards a practical outcome.",
    href: "/summer-training",
    action: "Explore summer training",
    image: "/images/home/classroom-training.jpg",
    imageAlt: "Students learning together in a classroom training session",
    icon: BookOpen,
    tone: "ivory",
  },
  {
    number: "02",
    title: "Internships",
    eyebrow: "Learning through experience",
    description: "Explore how knowledge moves into project tasks, collaboration, feedback and the habits behind professional work.",
    href: "/internship",
    action: "Explore internships",
    image: "/images/internships/interns-at-work.svg",
    imageAlt: "Illustration representing interns working through a project",
    icon: Code2,
    tone: "navy",
  },
  {
    number: "03",
    title: "Placement Assistance",
    eyebrow: "Prepare for the next step",
    description: "Work on how you present your skills, explain your projects and approach interviews with greater clarity.",
    href: "/placement-assistance",
    action: "Explore placement support",
    image: "/images/placements/career-session.jpg",
    imageAlt: "Career guidance and preparation session",
    icon: BriefcaseBusiness,
    tone: "ivory",
  },
  {
    number: "04",
    title: "Alumni",
    eyebrow: "Stay connected",
    description: "Keep a connection with the E-School community and the people, experiences and learning that continue beyond a course.",
    href: "/alumni",
    action: "Visit alumni",
    image: "/images/alumni/alumni-01.svg",
    imageAlt: "Illustration representing the E-School alumni community",
    icon: Users,
    tone: "navy",
  },
];

const principles = [
  { number: "01", title: "Build a foundation", copy: "Understand the concepts and develop the skills that your chosen direction depends on." },
  { number: "02", title: "Put learning into practice", copy: "Use exercises and project work to make your knowledge visible and easier to explain." },
  { number: "03", title: "Prepare for what comes next", copy: "Reflect on your progress and identify the next useful step in your learning or career journey." },
];

export default function CareerTrainingPage() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-navy-975 text-ivory-50">
        <div aria-hidden className="absolute inset-0 -z-10 opacity-35 [background-image:linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] [background-size:58px_58px]" />
        <div aria-hidden className="absolute -right-40 top-0 -z-10 size-[34rem] rounded-full bg-accent-400/10 blur-[120px]" />
        <div className="container-page pb-16 pt-10 md:pb-24 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-400">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <span aria-hidden className="mx-2 text-navy-600">/</span>
            <span aria-current="page" className="text-ivory-100">Career & Training</span>
          </nav>

          <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-7">
              <p className="kicker text-accent-300">Beyond the classroom / E-School</p>
              <h1 className="mt-6 max-w-4xl font-heading text-[2.9rem] font-semibold leading-[.98] tracking-[-.05em] sm:text-6xl lg:text-[4.65rem]">
                Learning is the beginning. <span className="text-accent-300">Make the next move count.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-navy-200">
                Explore the opportunities around your learning journey — from focused training and internships to career preparation and staying connected as an alumnus.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#pathways" className="inline-flex items-center gap-2 bg-accent-300 px-5 py-3 text-sm font-semibold text-navy-975 transition-colors hover:bg-accent-200">Explore the pathways <ArrowDownRight aria-hidden className="size-4" /></a>
                <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-ivory-100 transition-colors hover:text-accent-300">Talk to E-School <ArrowUpRight aria-hidden className="size-4" /></Link>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5">
              <div className="relative mx-auto max-w-[33rem]">
                <div className="absolute -inset-4 border border-white/10" />
                <div className="relative aspect-[4/4.2] overflow-hidden bg-[#d8ded7]">
                  <Image src="/images/placements/career-session.jpg" alt="Career guidance session at E-School" fill priority sizes="(max-width: 1024px) 90vw, 42vw" className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-975/90 via-navy-975/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-accent-300">The journey continues</p>
                    <p className="mt-3 max-w-sm font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">Learn with intention. Move forward with direction.</p>
                  </div>
                  <div className="absolute right-4 top-4 border border-white/35 bg-navy-975/55 px-3 py-2 text-[9px] uppercase tracking-[.16em] text-white backdrop-blur-sm">E-School / Pathways</div>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-4">
            {[["01", "Learn with purpose"], ["02", "Practise your skills"], ["03", "Prepare for opportunity"], ["04", "Stay connected"]].map(([n, label]) => (
              <div key={n} className="flex items-start gap-3"><span className="font-mono text-xs text-accent-300">{n}</span><span className="max-w-[9rem] text-xs leading-relaxed text-navy-300">{label}</span></div>
            ))}
          </div>
        </div>
      </header>

      <Section tone="ivoryAlt">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker text-accent-700">A journey with different stages</p>
            <h2 className="mt-4 max-w-3xl font-heading text-3xl font-semibold leading-[1.08] tracking-[-.04em] text-navy-950 sm:text-4xl">There isn't one route forward. Find the one that fits your next step.</h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-600 lg:col-span-5 lg:justify-self-end">Your priorities change as you learn. These four pathways bring together ways to practise, prepare and stay part of the E-School community.</p>
        </div>
      </Section>

      <Section id="pathways" className="pt-4">
        <div className="grid gap-5 md:grid-cols-2">
          {pathways.map((item, index) => {
            const Icon = item.icon;
            const dark = item.tone === "navy";
            return (
              <Reveal key={item.number} delay={index * 0.04}>
                <Link href={item.href} className={`group grid h-full overflow-hidden border transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/10 ${dark ? "border-navy-800 bg-navy-950 text-ivory-50" : "border-navy-200 bg-ivory-50 text-navy-950"}`}>
                  <div className="relative aspect-[16/8.5] overflow-hidden bg-[#d8ded7]">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.035]" />
                    <div className={`absolute inset-0 ${dark ? "bg-gradient-to-t from-navy-975/60 to-transparent" : "bg-gradient-to-t from-navy-950/25 to-transparent"}`} />
                    <span className="absolute left-5 top-5 border border-white/45 bg-navy-975/55 px-3 py-2 font-mono text-[10px] tracking-[.16em] text-white backdrop-blur-sm">{item.number} / 04</span>
                    <span className="absolute bottom-5 right-5 grid size-10 place-items-center border border-white/50 bg-navy-975/55 text-white backdrop-blur-sm"><Icon aria-hidden className="size-5" /></span>
                  </div>
                  <div className="flex flex-col p-6 sm:p-8">
                    <p className={`text-[10px] font-semibold uppercase tracking-[.18em] ${dark ? "text-accent-300" : "text-accent-700"}`}>{item.eyebrow}</p>
                    <h3 className="mt-3 font-heading text-2xl font-semibold tracking-[-.03em] sm:text-3xl">{item.title}</h3>
                    <p className={`mt-3 max-w-xl flex-1 text-sm leading-relaxed ${dark ? "text-navy-300" : "text-navy-600"}`}>{item.description}</p>
                    <div className={`mt-7 flex items-center justify-between border-t pt-4 text-sm font-semibold ${dark ? "border-white/15 text-ivory-100" : "border-navy-200 text-navy-900"}`}>
                      <span>{item.action}</span>
                      <span className={`grid size-9 place-items-center transition-all group-hover:translate-x-1 group-hover:-translate-y-1 ${dark ? "bg-white/10 text-accent-300" : "bg-navy-950 text-accent-300"}`}><ArrowUpRight aria-hidden className="size-4" /></span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section tone="ivoryAlt">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="kicker text-accent-700">Keep moving forward</p>
            <h2 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-navy-950 sm:text-4xl">Progress comes from what you do with what you learn.</h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-navy-600">The right next step depends on your current skills, interests and goals. Start where you are, then build from there.</p>
          </div>
          <div className="border-y border-navy-300">
            {principles.map((step) => (
              <Reveal key={step.number}>
                <article className="grid gap-3 border-b border-navy-300 py-6 last:border-0 sm:grid-cols-[3rem_1fr] sm:gap-5 sm:py-7">
                  <p className="font-mono text-xs font-semibold tabular-nums text-accent-700">{step.number}</p>
                  <div><h3 className="font-heading text-xl font-semibold text-navy-950">{step.title}</h3><p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-600">{step.copy}</p></div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="navyDeep">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="kicker text-accent-300">Two learning directions</p>
            <h2 className="mt-4 max-w-2xl font-heading text-3xl font-semibold leading-tight tracking-[-.04em] text-ivory-50 sm:text-4xl">Build strong technical foundations. Explore what AI makes possible.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-navy-300">E-School's technical programmes and its dedicated AI Academy are distinct learning routes. Explore each one to understand the subjects and approach that best match your interests.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
            <Link href="/academics" className="group border border-white/15 p-5 transition-colors hover:border-accent-300">
              <Code2 aria-hidden className="size-6 text-accent-300" />
              <p className="mt-6 font-heading text-lg font-semibold text-ivory-50">Technical Academics</p>
              <p className="mt-2 text-xs leading-relaxed text-navy-400">Programming, web, mobile, cloud and computer science.</p>
              <ArrowUpRight aria-hidden className="mt-6 size-4 text-accent-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link href="/ai-academy" className="group border border-white/15 p-5 transition-colors hover:border-lime-300">
              <GraduationCap aria-hidden className="size-6 text-lime-300" />
              <p className="mt-6 font-heading text-lg font-semibold text-ivory-50">AI Academy</p>
              <p className="mt-2 text-xs leading-relaxed text-navy-400">Practical AI learning for coding, creative work and more.</p>
              <ArrowUpRight aria-hidden className="mt-6 size-4 text-lime-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Start a conversation"
        title="Your next step can start with a simple question."
        lead="Tell us what you are learning, what you have already tried and where you hope to go next. The E-School team can help you understand the available pathways and current details."
        primaryCta={{ label: "Talk to E-School", href: "/contact" }}
        secondaryCta={{ label: "Explore Academic Programmes", href: "/academics" }}
      />
    </>
  );
}
