import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  kicker?: string;
  title: React.ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  lime?: boolean;
  className?: string;
  headingLevel?: "h1" | "h2";
};

/**
 * Editorial section heading: kicker eyebrow + display title + lead paragraph.
 */
export function SectionHeading({
  kicker,
  title,
  lead,
  align = "left",
  tone = "light",
  lime = false,
  className,
  headingLevel = "h2",
}: SectionHeadingProps) {
  const Heading = headingLevel;
  const isDark = tone === "dark";
  return (
    <Reveal
      className={cn(
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl",
        className
      )}
    >
      {kicker ? (
        <p
          className={cn(
            "kicker mb-4 flex items-center gap-3",
            align === "center" && "justify-center",
            isDark ? (lime ? "text-lime-400" : "text-navy-300") : lime ? "text-lime-700" : "text-accent-600"
          )}
        >
          <span aria-hidden className="inline-block h-px w-8 bg-current" />
          {kicker}
        </p>
      ) : null}
      <Heading
        className={cn(
          "font-heading text-balance font-semibold tracking-[-0.02em]",
          "text-[1.9rem] leading-[1.12] sm:text-4xl lg:text-[2.75rem]",
          isDark ? "text-ivory-50" : "text-navy-950"
        )}
      >
        {title}
      </Heading>
      {lead ? (
        <p
          className={cn(
            "mt-5 text-[1.05rem] leading-relaxed",
            isDark ? "text-navy-200" : "text-navy-600"
          )}
        >
          {lead}
        </p>
      ) : null}
    </Reveal>
  );
}
