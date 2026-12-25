import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About E-School",
  description:
    "Discover E-School Bareilly: an established technology training institute and software development organisation, with a dedicated AI Academy.",
  path: "/about",
});

const divisions = [
  {
    number: "01",
    name: "Technical Academics",
    descriptor: "The foundations of building with technology.",
    detail:
      "Programming, web, mobile and cloud learning for people who want to understand how digital products are made.",
    href: "/academics",
    link: "Explore technical programmes",
    tone: "border-t-accent-500",
  },
  {
    number: "02",
    name: "Software Development",
    descriptor: "Learning connected to real delivery.",
    detail:
      "A software development practice working across web, mobile and custom software — keeping the institute connected to the work happening in the industry.",
    href: "/software-development",
    link: "Explore our services",
    tone: "border-t-navy-900",
  },
  {
    number: "03",
    name: "E-School AI Academy",
    descriptor: "A dedicated place to learn with AI.",
    detail:
      "A separate education division, with dedicated classes and teachers, covering practical uses of AI — from everyday workflows to building AI-powered applications.",
    href: "/ai-academy",
    link: "Discover the AI Academy",
    tone: "border-t-lime-600",
  },
];

const principles = [
  {
    number: "01",
    title: "Understand before you use.",
    text: "Tools change quickly. A strong grasp of the underlying concepts helps learners make better decisions instead of simply following a tutorial.",
  },
  {
    number: "02",
    title: "Make practice part of learning.",
    text: "Technology becomes useful when learners work with it. Practical exercises and projects should sit alongside explanation, not as an afterthought.",
  },
  {
    number: "03",
    title: "Keep learning connected to the real world.",
    text: "Software development and AI are changing how work gets done. Teaching should stay connected to the tools, decisions and problems people meet outside a classroom.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="relative overflow-hidden bg-ivory-50">
        <div className="container-page pb-16 pt-8 md:pb-24 md:pt-10 lg:pb-28">
          <nav aria-label="Breadcrumb" className="text-xs text-navy-500">
            <Link href="/" className="transition-colors hover:text-accent-600">Home</Link>
            <span aria-hidden className="mx-2 text-navy-300">/</span>
            <span aria-current="page" className="text-navy-800">About E-School</span>
          </nav>

          <div className="mt-12 grid items-end gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="kicker flex items-center gap-3 text-accent-600">
                  <span aria-hidden className="h-px w-8 bg-current" />
                  About E-School · Bareilly
                </p>
                <h1 className="mt-6 max-w-4xl font-heading text-[2.8rem] font-semibold leading-[0.99] tracking-[-0.045em] text-navy-950 sm:text-6xl lg:text-[5.25rem]">
                  Technology is best learned by <span className="text-accent-600">making</span> things.
                </h1>
                <p className="mt-8 max-w-2xl text-lg leading-relaxed text-navy-600 md:text-xl">
                  E-School brings technology education and software development together in Bareilly. Our work now extends into a dedicated AI Academy, with its own classes and teaching team.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Link href="/academics" className="group inline-flex items-center gap-2 border-b border-navy-300 pb-2 text-sm font-semibold text-navy-900 transition-colors hover:border-accent-500 hover:text-accent-600">
                    Explore what we teach <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link href="/contact" className="text-sm font-semibold text-navy-500 transition-colors hover:text-navy-900">
                    Talk to E-School
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.12}>
                <div className="relative">
                  <Figure
                    placeholderNote="E-School campus / classroom photograph"
                    alt="Placeholder for an authentic E-School classroom photograph"
                    ratio="4/5"
                    caption="A real view of the learning environment will be added with E-School's approved photographs."
                  />
                  <div className="absolute -bottom-5 -left-4 hidden max-w-[15rem] bg-navy-950 p-5 text-ivory-50 shadow-lift sm:block">
                    <p className="kicker text-lime-300">Three connected practices</p>
                    <p className="mt-2 font-heading text-xl font-semibold leading-snug">Learn technology. Build software. Explore AI.</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
          <div className="mt-16 flex items-center justify-between border-t border-navy-200 pt-5 text-xs uppercase tracking-[0.16em] text-navy-400 md:mt-24">
            <span>Education · Development · Applied AI</span>
            <a href="#our-work" className="inline-flex items-center gap-2 transition-colors hover:text-accent-600">
              Scroll to explore <ArrowDownRight aria-hidden className="size-4" />
            </a>
          </div>
        </div>
      </header>

      <Section id="our-work">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="kicker text-accent-600">01 / The organisation</p>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight tracking-[-0.03em] text-navy-950 sm:text-4xl">
              More than a place to learn code.
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <div className="space-y-6 text-[1.02rem] leading-[1.85] text-navy-600">
              <p>
                E-School is an established technology training institute and software development organisation based in Bareilly, Uttar Pradesh. The institute's technical programmes focus on the skills and foundations used to create software and digital products.
              </p>
              <p>
                Alongside education, the software development practice keeps the organisation connected to the process of planning, designing and delivering digital solutions. That connection matters: technology education should explain not only how a tool works, but where and why it is used.
              </p>
              <p>
                The E-School AI Academy is a distinct new division within this wider organisation. It offers a dedicated learning environment for students who want to understand and apply AI, without replacing or merging the existing technical programmes.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 border-y border-navy-200 py-5">
              <div className="pr-3">
                <p className="font-heading text-lg font-semibold text-navy-950">Learn</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-500">Build technical foundations</p>
              </div>
              <div className="border-l border-navy-200 px-3">
                <p className="font-heading text-lg font-semibold text-navy-950">Build</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-500">Understand software delivery</p>
              </div>
              <div className="border-l border-navy-200 pl-3">
                <p className="font-heading text-lg font-semibold text-navy-950">Explore</p>
                <p className="mt-1 text-xs leading-relaxed text-navy-500">Apply AI with purpose</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="ivoryAlt" id="divisions">
        <div className="mb-12 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="02 / What we do"
              title="Three distinct paths. One practical outlook."
            />
          </div>
          <p className="max-w-md text-[0.96rem] leading-relaxed text-navy-600 lg:col-span-4 lg:col-start-9">
            Each division has a clear role. Explore the one that matches what you want to learn or build.
          </p>
        </div>
        <div className="grid border-y border-navy-300 md:grid-cols-3 md:divide-x md:divide-navy-300">
          {divisions.map((division) => (
            <Reveal key={division.number}>
              <article className={`flex h-full flex-col border-t-[3px] ${division.tone} px-6 py-7 md:px-7 md:py-9`}>
                <p className="font-heading text-sm font-semibold tabular-nums text-navy-400">{division.number}</p>
                <h3 className="mt-9 font-heading text-2xl font-semibold leading-tight tracking-[-0.025em] text-navy-950">{division.name}</h3>
                <p className="mt-3 text-sm font-semibold text-navy-800">{division.descriptor}</p>
                <p className="mt-4 flex-1 text-[0.9rem] leading-relaxed text-navy-600">{division.detail}</p>
                <Link href={division.href} className="group mt-8 inline-flex items-center gap-2 border-b border-navy-300 pb-2 text-sm font-semibold text-navy-900 transition-colors hover:border-accent-500 hover:text-accent-600">
                  {division.link}
                  <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="approach">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="kicker text-accent-600">03 / How we think</p>
              <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-navy-950 sm:text-5xl">
                Useful skills come from thoughtful practice.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-navy-600">
                The tools will keep changing. The ability to understand a problem, choose an approach and make something work is what learners can carry forward.
              </p>
              <div className="mt-9">
                <Figure
                  placeholderNote="Instructor working with learners"
                  alt="Placeholder for a real photograph of an E-School instructor guiding learners"
                  ratio="4/3"
                  caption="Replace with a genuine teaching photograph when supplied by the institute."
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <div className="border-t border-navy-200">
              {principles.map((principle) => (
                <Reveal key={principle.number}>
                  <article className="grid gap-4 border-b border-navy-200 py-7 sm:grid-cols-[3.5rem_1fr] sm:gap-6 sm:py-9">
                    <p className="pt-1 font-heading text-sm font-semibold tabular-nums text-accent-600">{principle.number}</p>
                    <div>
                      <h3 className="font-heading text-xl font-semibold tracking-[-0.02em] text-navy-950 sm:text-2xl">{principle.title}</h3>
                      <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-navy-600">{principle.text}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="navy" id="journey" ariaLabel="E-School's next chapter">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="kicker text-lime-300">04 / The next chapter</p>
            <h2 className="mt-5 font-heading text-3xl font-semibold leading-[1.08] tracking-[-0.035em] text-ivory-50 sm:text-5xl">
              AI belongs in the learning conversation.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="text-base leading-relaxed text-navy-200">
              AI is changing how people write, research, design, code and solve problems. The E-School AI Academy gives this subject its own space, with dedicated classes and teachers for learners who choose to enrol.
            </p>
            <p className="mt-5 text-base leading-relaxed text-navy-200">
              The aim is to move beyond simply trying tools: understand where they help, learn to work with them responsibly, and explore how AI-powered applications can be created.
            </p>
            <Link href="/ai-academy" className="group mt-8 inline-flex items-center gap-2 border-b border-lime-400/50 pb-2 text-sm font-semibold text-lime-300 transition-colors hover:border-lime-300 hover:text-lime-200">
              Step into the AI Academy <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Section>

      <CTASection
        kicker="Start a conversation"
        title="Find the right place to begin."
        lead="Whether you're exploring technical training, AI education or software development, speak with E-School about the next step."
        primaryCta={{ label: "Contact E-School", href: "/contact" }}
        secondaryCta={{ label: "Browse programmes", href: "/academics" }}
      />
    </>
  );
}
