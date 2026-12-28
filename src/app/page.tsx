import { Hero } from "@/components/home/Hero";
import { SummerAiInternshipSection } from "@/components/home/SummerAiInternshipSection";
import {
  IntroSection, TimelineSection, ProgrammesSection, AiAcademySection, SoftwareSection,
} from "@/components/home/HomeContent";
import {
  PracticalLearningSection, ProjectsSection, PlacementSection, TestimonialsSection, FacultySection,
} from "@/components/home/HomeSectionsTwo";
import { CTASection } from "@/components/ui/CTASection";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technology Training Institute & Software Development in Bareilly",
  description: "E-School Bareilly is an established technology training institute and software development organisation — programming, web, mobile and cloud education, internships, placement assistance, and the new E-School AI Academy.",
  path: "/",
});

export default function HomePage() {
  return <>
    <Hero />
    <SummerAiInternshipSection />
    <IntroSection />
    <TimelineSection />
    <ProgrammesSection />
    <AiAcademySection />
    <SoftwareSection />
    <PracticalLearningSection />
    <ProjectsSection />
    <PlacementSection />
    <TestimonialsSection />
    <FacultySection />
    <CTASection kicker="Admissions & Enquiries" title="Start where you are. We'll take you where technology is going." lead="Whether you're joining our established technical programmes or the new AI Academy, the first step is a conversation. Tell us your goals — we'll tell you exactly how we'll train you." primaryCta={{ label: "Enquire About Admission", href: "/contact" }} secondaryCta={{ label: "Explore Our Programmes", href: "/academics" }} />
  </>;
}
