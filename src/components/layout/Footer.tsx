import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";
import { site } from "@/data/site";
import { primaryNav } from "@/data/navigation";
import { courses } from "@/data/courses";
import { aiCourses } from "@/data/ai-courses";
import { Container } from "@/components/ui/Container";

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-[0.9rem] text-navy-300 transition-colors hover:text-ivory-50"
      >
        {children}
      </Link>
    </li>
  );
}

export function Footer() {
  const contact = site.contact;
  return (
    <footer className="border-t border-white/10 bg-navy-975 text-ivory-100">
      <Container className="py-14 md:py-18 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Identity */}
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid size-9 place-items-center rounded-edge bg-ivory-50 font-heading text-lg font-extrabold text-navy-950"
              >
                E
              </span>
              <span className="leading-none">
                <span className="block font-heading text-[1.05rem] font-bold tracking-tight text-ivory-50">
                  E-SCHOOL
                </span>
                <span className="mt-1 block text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-navy-300">
                  Bareilly
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-navy-300">
              An established technology training institute and software
              development organisation in Bareilly, Uttar Pradesh — now
              entering its next chapter with the E-School AI Academy.
            </p>
            <ul className="mt-6 space-y-2.5 text-[0.9rem] text-navy-300">
              <li className="flex items-start gap-2.5">
                <MapPin aria-hidden className="mt-0.5 size-4 shrink-0 text-navy-400" />
                <span>
                  {site.location}
                  {contact.streetAddress ? (
                    <span> — {contact.streetAddress}</span>
                  ) : (
                    <span className="text-navy-400"> · full address to be published</span>
                  )}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone aria-hidden className="size-4 shrink-0 text-navy-400" />
                {contact.phoneDisplay ? (
                  <a href={`tel:${contact.phone}`} className="transition-colors hover:text-ivory-50">
                    {contact.phoneDisplay}
                  </a>
                ) : (
                  <span className="text-navy-400">Phone number to be published</span>
                )}
              </li>
              <li className="flex items-center gap-2.5">
                <Mail aria-hidden className="size-4 shrink-0 text-navy-400" />
                {contact.email ? (
                  <a href={`mailto:${contact.email}`} className="transition-colors hover:text-ivory-50">
                    {contact.email}
                  </a>
                ) : (
                  <span className="text-navy-400">Email to be published</span>
                )}
              </li>
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer — explore">
            <h2 className="kicker text-navy-400">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {primaryNav.map((item) => (
                <FooterLink key={item.label} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
            </ul>
          </nav>

          {/* Technical academics */}
          <nav aria-label="Footer — technical programmes">
            <h2 className="kicker text-navy-400">Technical Programmes</h2>
            <ul className="mt-4 space-y-2.5">
              {courses.slice(0, 7).map((course) => (
                <FooterLink key={course.slug} href={`/academics/${course.slug}`}>
                  {course.title}
                </FooterLink>
              ))}
              <FooterLink href="/academics">All programmes</FooterLink>
            </ul>
          </nav>

          {/* AI Academy */}
          <nav aria-label="Footer — AI Academy">
            <h2 className="kicker text-lime-400/90">AI Academy</h2>
            <ul className="mt-4 space-y-2.5">
              {aiCourses.map((course) => (
                <FooterLink key={course.slug} href={`/ai-academy/${course.slug}`}>
                  {course.title}
                </FooterLink>
              ))}
              <FooterLink href="/ai-academy">Academy overview</FooterLink>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 text-[0.8rem] text-navy-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <p>
            Course details, fees and durations are confirmed at the time of enquiry.
          </p>
        </div>
      </Container>
    </footer>
  );
}
