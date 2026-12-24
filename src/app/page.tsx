import { Hero } from "@/components/home/Hero";
import {
  IntroSection,
  ProgrammesSection,
  AiAcademySection,
  SoftwareSection,
} from "@/components/home/HomeContent";
import {
  PracticalLearningSection,
  ProjectsSection,
} from "@/components/home/HomeSectionsTwo";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology Training Institute & Software Development in Bareilly",
  description:
    "Explore E-School Bareilly's technical education programmes, dedicated AI Academy and software development services.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroSection />
      <ProgrammesSection />
      <AiAcademySection />
      <SoftwareSection />
      <PracticalLearningSection />
      <ProjectsSection />
      <CTASection
        kicker="Admissions & Enquiries"
        title="Find the right place to begin."
        lead="Tell us what you want to learn or build. Our team can help you understand the programmes, the AI Academy and our software development services."
        primaryCta={{ label: "Talk to E-School", href: "/contact" }}
        secondaryCta={{ label: "Explore AI Academy", href: "/ai-academy" }}
      />
    </>
  );
}
