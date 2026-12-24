import { Button } from "./Button";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type CTASectionProps = {
  kicker?: string;
  title: string;
  lead?: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  lime?: boolean;
};

/** Full-width closing call-to-action band shared across pages. */
export function CTASection({
  kicker = "Admissions Open",
  title,
  lead,
  primaryCta,
  secondaryCta,
  lime = false,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-navy-975 py-16 text-ivory-100 md:py-24">
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 opacity-[0.55]",
          lime
            ? "bg-[radial-gradient(80%_120%_at_85%_10%,rgba(181,221,69,0.12),transparent_60%)]"
            : "bg-[radial-gradient(80%_120%_at_85%_10%,rgba(51,99,224,0.16),transparent_60%)]"
        )}
      />
      <Container className="relative">
        <Reveal className="max-w-2xl">
          <p className={cn("kicker", lime ? "text-lime-400" : "text-accent-300")}>
            <span aria-hidden className="mr-3 inline-block h-px w-8 bg-current align-middle" />
            {kicker}
          </p>
          <h2 className="mt-4 font-heading text-[1.9rem] font-semibold leading-[1.1] tracking-[-0.02em] text-ivory-50 sm:text-4xl lg:text-[2.6rem]">
            {title}
          </h2>
          {lead ? (
            <p className="mt-5 text-[1.05rem] leading-relaxed text-navy-200">{lead}</p>
          ) : null}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href={primaryCta.href} variant={lime ? "lime" : "primary"} withArrow>
              {primaryCta.label}
            </Button>
            {secondaryCta ? (
              <Button href={secondaryCta.href} variant="onDark">
                {secondaryCta.label}
              </Button>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
