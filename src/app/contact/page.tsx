import Image from "next/image";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoNote } from "@/components/ui/InfoNote";
import { Reveal } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Admissions — Enquire About Programmes",
  description:
    "Contact E-School Bareilly for admissions and enquiries across Technical Academics, the AI Academy, summer training, internships and software development — or ask us anything before you decide.",
  path: "/contact",
});

export default function ContactPage() {
  const contact = site.contact;

  return (
    <>
      <PageHero
        kicker="Contact & Admissions"
        title="One conversation is worth a hundred pages of browsing."
        lead="Admissions, course details, AI Academy status, internships, software projects or a plain honest opinion about your next step — ask us anything. The form below submits directly to our team."
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* ------------------------- Contact information ------------------------- */}
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Reach Us"
              title="E-School, Bareilly."
              lead="Visit, call or write — or simply use the enquiry form. Details below update automatically as they are confirmed and published."
            />

            <div className="mt-9 divide-y divide-navy-200/70 border-y border-navy-200/70">
              <Reveal className="flex items-start gap-4 py-5">
                <MapPin aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">Location</p>
                  <p className="mt-1 text-[0.92rem] leading-relaxed text-navy-600">
                    {site.location}
                  </p>
                  <p className="mt-1 text-[0.85rem] text-navy-400">
                    {contact.streetAddress
                      ? contact.streetAddress
                      : "Street address — being confirmed by E-School management"}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.05} className="flex items-start gap-4 py-5">
                <Phone aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">Phone</p>
                  {contact.phoneDisplay ? (
                    <a href={`tel:${contact.phone}`} className="mt-1 block text-[0.92rem] text-navy-600 link-underline">
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <p className="mt-1 text-[0.85rem] text-navy-400">
                      Phone number — being confirmed by E-School management
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.1} className="flex items-start gap-4 py-5">
                <Mail aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">Email</p>
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="mt-1 block text-[0.92rem] text-navy-600 link-underline">
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 text-[0.85rem] text-navy-400">
                      Email address — being confirmed by E-School management
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal delay={0.15} className="flex items-start gap-4 py-5">
                <Clock aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">Office hours</p>
                  <p className="mt-1 text-[0.85rem] text-navy-400">
                    {contact.officeHours ?? "Office hours — being confirmed by E-School management"}
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.2} className="flex items-start gap-4 py-5">
                <MessageCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-lime-600" />
                <div>
                  <p className="font-heading text-[0.95rem] font-semibold text-navy-900">WhatsApp enquiry</p>
                  {contact.whatsapp ? (
                    <a
                      href={`https://wa.me/${contact.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-2.5 rounded-edge bg-lime-400 px-4 py-2.5 font-heading text-[0.85rem] font-semibold text-navy-975 transition-colors hover:bg-lime-300"
                    >
                      Message us on WhatsApp
                    </a>
                  ) : (
                    <p className="mt-1 text-[0.85rem] text-navy-400">
                      WhatsApp button appears here the moment the institute&apos;s
                      number is configured — no dead links are shipped.
                    </p>
                  )}
                </div>
              </Reveal>
            </div>

            <InfoNote className="mt-8" tone="note">
              Contact details on this page are being confirmed and published
              by E-School management — until then, the enquiry form below
              reaches the team directly.
            </InfoNote>
          </div>

          {/* ------------------------- Enquiry form ------------------------- */}
          <div className="lg:col-span-7">
            <SectionHeading
              kicker="Enquiry Form"
              title="Tell us what you're here for."
              lead="The form genuinely works — validated on both the browser and server, and submitted enquiries are stored for our team to act on."
            />
            <Reveal delay={0.1} className="mt-8">
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ------------------------- Map ------------------------- */}
      <Section tone="ivoryAlt" ariaLabel="Find us">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="Find Us"
              title="In the heart of Bareilly."
              lead="The institute operates from Bareilly, Uttar Pradesh — serving students across the region with both divisions: Technical Academics and the AI Academy."
            />
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-tile border border-navy-200/70">
                <Image
                  src="/images/contact/map-placeholder.svg"
                  alt="Map placeholder showing where E-School is located in Bareilly — exact location to be published"
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Section>
    </>
  );
}
