import { redirect } from "next/navigation";

export const metadata = {
  title: "AI for Everyone | E-School AI Academy",
  description: "Explore the E-School Summer AI Internship programme.",
};

export default function LegacyAiProgrammeRedirect() {
  redirect("/ai-academy/ai-for-everyone");
}
