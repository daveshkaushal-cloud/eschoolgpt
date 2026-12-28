import { redirect } from "next/navigation";

export const metadata = {
  title: "Smart Coding with AI | E-School AI Academy",
  description: "Explore the E-School Summer AI Internship programme.",
};

export default function LegacyAiProgrammeRedirect() {
  redirect("/ai-academy/smart-coding-with-ai");
}
