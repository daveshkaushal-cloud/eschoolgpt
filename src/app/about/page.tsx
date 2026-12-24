import Image from "next/image";
import {
  Target,
  HandMetal,
  Compass,
  Laptop,
  Building2,
  ShieldCheck,
  Users,
  Award,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Figure } from "@/components/ui/Figure";
import { InfoNote } from "@/components/ui/InfoNote";
import { CTASection } from "@/components/ui/CTASection";
import { Reveal } from "@/components/ui/Reveal";
import { timeline } from "@/data/timeline";
import { faculty } from "@/data/faculty";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "The story, philosophy and teaching approach of E-School Bareilly — an established technology training institute and software development organisation expanding into AI education.",
  path: "/about",
});

const philosophy = [
  {
    icon: Target,
    title: "Capability over certificates",
    text: "The measure of a course is what a student can build unaided at its end — so assessment mirrors professional reality, not classroom convenience.",
  },
  {
    icon: HandMetal,
    title: "Practice is the curriculum",
    text: "Concepts exist to be exercised. Every module ends at a keyboard, in an editor, with code a reviewer will actually read.",
  },
  {
    icon: Compass,
    title: "Honest guidance",
    text: "We tell students what a technology can and cannot do for their career — and never publish claims, numbers or promises we cannot verify.",
  },
];

const whyChoose = [
  {
    icon: Laptop,
    title: "Practice-first training",
    text: "Batches are structured around building, reviewing and presenting — the same cycle students will meet in employment.",
  },
  {
    icon: Building2,
    title: "A real software organisation",
    text: "E-School designs and ships software for clients — teaching that is continuously calibrated against real delivery experience.",
  },
  {
    icon: Users,
    title: "Two divisions, one standard",
    text: "Established technical academics and the new AI Academy each run dedicated classes with their own faculty — held to one quality bar.",
  },
  {
    icon: Award,
    title: "Bareilly-first",
    text: "Serious technology education, delivered locally — students should not need to leave Uttar Pradesh to learn at a professional level.",
  },
  {
    icon: ShieldCheck,
    title: "No inflated promises",
    text: "No guaranteed-placement claims, no invented statistics — what we promise is preparation, and we describe it precisely.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About E-School"
        title="An institute that teaches what it practices."
        lead="E-School Bareilly is an established technology training institute and software development organisation — teaching programming, web, mobile and cloud skills, shipping real software for clients, and now opening a dedicated AI education division."
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        primaryCta={{ label: "Explore Our Programmes", href: "/academics" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />

      {/* ------------------------------ Our Story ------------------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Our Story"
              title="Built in Bareilly, for the students of Bareilly."
            />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-navy-600">
              <p>
                E-School began with a straightforward conviction: students in
                Bareilly deserve technology education of genuine professional
                quality — the kind usually found only in metro cities —
                taught by people who actually build software.
              </p>
              <p>
                Over the years, that conviction grew into an institute with
                established programming, web, mobile and cloud tracks, a
                working software development organisation, structured
                internships and placement assistance. Thousands of hours of
                classroom teaching have shaped a method we trust: theory,
                immediately applied.
              </p>
              <p>
                Today we open our next chapter — the E-School AI Academy, a
                dedicated division with separate classes and dedicated
                teachers, preparing students for a world where AI is part of
                every professional&apos;s toolkit.
              </p>
            </Reveal>
            <InfoNote className="mt-8">
              Historical milestones — founding year, student counts and
              achievements — are shared here once verified by E-School
              management. We deliberately publish no unverifiable history.
            </InfoNote>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <Figure
                src="/images/about/campus-learning.jpg"
                alt="E-School students examining an electronics project together during a practical class"
                ratio="4/5"
                caption="Learning by doing — student project work on campus."
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Our Journey ------------------------------ */}
      <Section tone="ivoryAlt" id="journey" ariaLabel="Our journey">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Our Journey"
                title="A steady path to AI education."
                lead="Each stage of E-School's growth added a capability — the AI Academy is the deliberate next step, not a jump."
              />
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="relative border-l border-navy-200/80">
              {timeline.map((item, i) => (
                <Reveal as="li" key={item.title} delay={0.05 * i} className="relative pb-10 pl-8 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute -left-[7px] top-[7px] size-[9px] rounded-full border-2 ${
                      i === timeline.length - 1
                        ? "border-lime-500 bg-lime-400"
                        : "border-accent-500 bg-ivory-100"
                    }`}
                  />
                  <p className={`kicker ${i === timeline.length - 1 ? "text-lime-700" : "text-accent-600"}`}>
                    {item.year}
                  </p>
                  <h3 className="mt-2 font-heading text-[1.15rem] font-semibold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.92rem] leading-relaxed text-navy-600">
                    {item.description}
                  </p>
                </Reveal>
              ))}
            </ol>
            <InfoNote className="mt-8">
              Timeline years render as editable placeholders until E-School
              management confirms the actual milestone dates.
            </InfoNote>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Philosophy & Approach ------------------------------ */}
      <Section ariaLabel="Our philosophy and approach">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                kicker="Our Philosophy"
                title="Three commitments we teach by."
              />
              <Reveal delay={0.16} className="mt-9">
                <Figure
                  src="/images/home/instructor-led-training.jpg"
                  alt="An instructor guiding students working on laptops during a technical session"
                  ratio="4/3"
                  caption="Instructor-led demonstration during a training session."
                />
              </Reveal>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="divide-y divide-navy-200/70 border-y border-navy-200/70">
              {philosophy.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <div className="flex items-start gap-5 py-7">
                    <span className="grid size-11 shrink-0 place-items-center rounded-edge border border-navy-200 bg-ivory-100">
                      <item.icon aria-hidden className="size-5 text-accent-600" />
                    </span>
                    <div>
                      <h3 className="font-heading text-[1.1rem] font-semibold text-navy-900">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 max-w-lg text-[0.92rem] leading-relaxed text-navy-600">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2} className="mt-10">
              <SectionHeading
                kicker="Our Approach"
                title="How technical education is delivered here."
              />
              <p className="mt-5 max-w-2xl text-[1.02rem] leading-relaxed text-navy-600">
                Batches run on a rhythm students can rely on: concepts are
                taught with live examples, applied the same day in supervised
                practice, reviewed with individual feedback, and consolidated
                in module projects. Course material is continuously updated
                — the technology list on this site is a living catalogue,
                not a brochure frozen at the time of printing.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Practical learning ------------------------------ */}
      <Section tone="navy" ariaLabel="Practical learning at E-School">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              tone="dark"
              kicker="Practical Learning"
              title="Classrooms here sound like keyboards."
              lead="Practical learning at E-School is structural, not decorative — assignments, module projects, capstones, vivas and reviews run through every programme, in both divisions."
            />
            <Reveal delay={0.14} className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Daily supervised practice after concept sessions",
                "Individual code review with written feedback",
                "Module projects building to a capstone",
                "Viva-style presentations in every major course",
                "Summer training and internships for applied depth",
                "AI Academy labs with guided tool workflows",
              ].map((point) => (
                <p key={point} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-navy-200">
                  <span aria-hidden className="mt-1.5 size-1.5 shrink-0 bg-accent-400" />
                  {point}
                </p>
              ))}
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <Figure
                src="/images/home/classroom-training.jpg"
                alt="The E-School computer lab during a practical training session"
                ratio="16/10"
                caption="A training lab session — every student at a system, practising live."
              />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------------ Faculty ------------------------------ */}
      <Section id="faculty" ariaLabel="Faculty and mentors">
        <SectionHeading
          kicker="Faculty & Mentors"
          title="The people behind the method."
          lead="E-School's faculty and mentors carry both teaching and development experience — and the AI Academy is staffed by dedicated AI faculty."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {faculty.map((member, i) => (
            <Reveal key={member.id} delay={0.06 * i}>
              <div className="border border-navy-200/70">
                <div className="relative aspect-[4/5] overflow-hidden bg-navy-950">
                  <Image
                    src={`/images/faculty/faculty-0${i + 1}.svg`}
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
                  <p className="mt-3 text-[0.75rem] leading-relaxed text-navy-400">
                    {member.note}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ------------------------------ Why choose ------------------------------ */}
      <Section tone="ivoryAlt">
        <SectionHeading
          kicker="Why Choose E-School"
          title="Five reasons students stay with us."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={0.05 * i}>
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
        kicker="Talk to Us"
        title="The clearest way to know us is to visit."
        lead="Come see a batch in session, meet the faculty and understand the method before you decide. Or start with a conversation about which division fits your goals — technical academics or AI Academy."
        primaryCta={{ label: "Contact E-School", href: "/contact" }}
        secondaryCta={{ label: "See Our Programmes", href: "/academics" }}
      />
    </>
  );
}
