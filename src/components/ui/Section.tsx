import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "ivory" | "ivoryAlt" | "navy" | "navyDeep" | "transparent";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory-50 text-navy-900",
  ivoryAlt: "bg-ivory-100 text-navy-900",
  navy: "bg-navy-950 text-ivory-100",
  navyDeep: "bg-navy-975 text-ivory-100",
  transparent: "",
};

type SectionProps = {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
  id?: string;
  ariaLabel?: string;
  /** Wrap content in the page container (default true) — set false for full-bleed sections. */
  contained?: boolean;
};

/** Section band with consistent vertical rhythm and contained content. */
export function Section({
  tone = "ivory",
  className,
  children,
  id,
  ariaLabel,
  contained = true,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(tones[tone], "py-16 md:py-24 lg:py-28", className)}
    >
      {contained ? <Container>{children}</Container> : children}
    </section>
  );
}
