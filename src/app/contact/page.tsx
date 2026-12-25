"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin, Mail, Phone, Clock, MessageCircle, GraduationCap, Laptop2, BriefcaseBusiness } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact E-School — Admissions, Training & Project Enquiries",
  description:
    "Talk to E-School Bareilly about technical courses, the AI Academy, training, internships or software development. Send an enquiry or find our published contact details.",
  path: "/contact",
});

const enquiryRoutes = [
  {
    number: "01",
    title: "Learn with us",
    description: "Technical Academics, course guidance and the AI Academy.",
    href: "/academics",
    icon: GraduationCap,
  },
  {
    number: "02",
    title: "Build with us",
    description: "A website, mobile application or a custom software requirement.",
    href: "/software-development",
    icon: Laptop2,
  },
  {
    number: "03",
    title: "Start your next step",
    description: "Summer training, internships and placement assistance.",
    href: "/career-training",
    icon: BriefcaseBusiness,
  },
];

export default function ContactPage() {
  const contact = site.contact;

  return (
    <>
      <section className="relative overflow-hidden bg-navy-975 text-ivory-50">
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 hidden w-[42%] border-l border-white/[0.07] lg:block">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)", backgroundSize: "72px 72px" }} />
          <div className="absolute right-[13%] top-[18%] h-64 w-64 rounded-full border border-accent-300/20" />
          <div className="absolute right-[21%] top-[26%] h-40 w-40 rounded-full border border-accent-300/20" />
          <div className="absolute right-[29%] top-[34%] h-16 w-16 rounded-full bg-accent-500/15" />
        </div>

        <Container className="relative py-12 md:py-16 lg:py-20">
          <div className="mb-12 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-accent-300">
            <span className="h-px w-9 bg-accent-300" />
            Contact E-School
            <span className="text-navy-400">/</span>
            <Link href="/" className="text-navy-300 transition-colors hover:text-white">Home</Link>
          </div>

          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <p className="text-sm font-medium text-lime-300">A good place to begin</p>
              <h1 className="mt-5 max-w-4xl font-heading text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[4.65rem]">
                Tell us what<br className="hidden sm:block" /> you have in mind<span className="text-accent-300">.</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-navy-200 sm:text-lg">
                Whether you are choosing a course, exploring AI, planning your next training step or looking to build software, start with a conversation.
              </p>
              <a href="#send-enquiry" className="mt-9 inline-flex items-center gap-3 border-b border-accent-300/60 pb-2 text-sm font-semibold text-white transition-colors hover:text-accent-200">
                Send an enquiry <ArrowDownRight aria-hidden className="size-4" />
              </a>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2">
              <p className="mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-navy-400">Choose a starting point</p>
              <div className="border-y border-white/15">
                {enquiryRoutes.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.number} href={item.href} className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-white/10 py-4 last:border-b-0">
                      <span className="font-mono text-xs text-navy-400">{item.number}</span>
                      <span>
                        <span className="flex items-center gap-2 font-heading text-base font-semibold text-ivory-50">
                          <Icon aria-hidden className="size-4 text-accent-300" /> {item.title}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-navy-300">{item.description}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-4 text-navy-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent-300" />
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          </div>
          <div className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-5 text-xs text-navy-300">
            <span className="inline-flex items-center gap-2"><MapPin aria-hidden className="size-3.5 text-accent-300" /> {site.location}</span>
            <span>Technical Academics</span>
            <span>AI Academy</span>
            <span>Software Development</span>
          </div>
        </Container>
      </section>

      <section id="send-enquiry" className="bg-ivory-50 py-16 md:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <Reveal>
                <p className="kicker text-accent-600">01 / Write to us</p>
                <h2 className="mt-5 max-w-md font-heading text-3xl font-semibold leading-tight tracking-[-0.035em] text-navy-950 sm:text-4xl">
                  A little context helps us give you a useful answer.
                </h2>
                <p className="mt-6 max-w-sm text-[0.95rem] leading-7 text-navy-600">
                  Tell us what you are looking for and what you would like to know. You do not need to have everything figured out before getting in touch.
                </p>
                <div className="mt-10 border-l-2 border-accent-500 pl-5">
                  <p className="font-heading text-sm font-semibold text-navy-900">Not sure which option to choose?</p>
                  <p className="mt-2 text-sm leading-6 text-navy-600">Select “Other” in the form and explain your question in your own words.</p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="mt-12 border-t border-ivory-300 pt-7">
                <p className="kicker text-navy-400">02 / Visit or contact</p>
                <h3 className="mt-3 font-heading text-xl font-semibold text-navy-950">E-School, Bareilly</h3>
                <p className="mt-2 text-sm leading-6 text-navy-600">{site.location}</p>
                <div className="mt-6 space-y-4">
                  {contact.streetAddress ? (
                    <p className="flex items-start gap-3 text-sm text-navy-700"><MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-accent-600" />{contact.streetAddress}</p>
                  ) : null}
                  {contact.phoneDisplay && contact.phone ? (
                    <a href={`tel:${contact.phone}`} className="flex items-center gap-3 text-sm text-navy-700 link-underline"><Phone aria-hidden className="size-4 text-accent-600" />{contact.phoneDisplay}</a>
                  ) : null}
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm text-navy-700 link-underline"><Mail aria-hidden className="size-4 text-accent-600" />{contact.email}</a>
                  ) : null}
                  {contact.officeHours ? (
                    <p className="flex items-start gap-3 text-sm text-navy-700"><Clock aria-hidden className="mt-0.5 size-4 text-accent-600" />{contact.officeHours}</p>
                  ) : null}
                  {contact.whatsapp ? (
                    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-800 transition-colors hover:border-lime-600 hover:bg-lime-400/10"><MessageCircle aria-hidden className="size-4 text-lime-700" /> WhatsApp</a>
                  ) : null}
                </div>
                {!contact.streetAddress && !contact.phone && !contact.email && !contact.officeHours && !contact.whatsapp ? (
                  <p className="mt-5 max-w-sm text-xs leading-5 text-navy-400">The institute’s direct contact details and exact visiting address will appear here once confirmed by the E-School team.</p>
                ) : null}
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <Reveal delay={0.08}>
                <div className="border border-ivory-300 bg-white p-5 shadow-[0_18px_55px_-38px_rgba(10,20,36,0.35)] sm:p-8 lg:p-10">
                  <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-ivory-200 pb-6">
                    <div>
                      <p className="kicker text-accent-600">Enquiry form</p>
                      <h2 className="mt-2 font-heading text-2xl font-semibold tracking-[-0.025em] text-navy-950">How can we help?</h2>
                    </div>
                    <p className="text-xs text-navy-400"><span className="text-accent-600">*</span> Required fields</p>
                  </div>
                  <EnquiryForm />
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-navy-950 py-12 text-ivory-50 md:py-16">
        <Container>
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="kicker text-lime-300">Explore before you enquire</p>
              <h2 className="mt-3 max-w-2xl font-heading text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">Get a clearer picture of what E-School does.</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-navy-300">Take a look at the learning programmes or the software work before sending your question.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/academics" className="inline-flex items-center gap-2 border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-accent-300 hover:text-accent-200">Explore Academics <ArrowUpRight aria-hidden className="size-4" /></Link>
              <Link href="/ai-academy" className="inline-flex items-center gap-2 border border-lime-300/50 px-5 py-3 text-sm font-semibold text-lime-200 transition-colors hover:bg-lime-300/10">AI Academy <ArrowUpRight aria-hidden className="size-4" /></Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
