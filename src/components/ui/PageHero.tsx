import { Button } from "./Button";
import { Container } from "./Container";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  kicker: string;
  title: string;
  lead?: string;
  crumbs: Crumb[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  lime?: boolean;
  children?: React.ReactNode;
};

/**
 * Consistent inner-page hero band — deep navy, editorial typography,
 * breadcrumb context and optional dual CTAs.
 */
export function PageHero({
  kicker,
  title,
  lead,
  crumbs,
  primaryCta,
  secondaryCta,
  lime = false,
  children,
}: PageHeroProps) {
  return (
    <header className="relative overflow-hidden bg-navy-975 text-ivory-100">
      {/* Fine editorial grid — purposeful, not decorative noise */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "clamp(80px, 12vw, 160px) 100%",
        }}
      />
      <Container className="relative pt-10 pb-14 md:pt-14 md:pb-20 lg:pt-16 lg:pb-24">
        <Breadcrumbs items={crumbs} tone="dark" />
        <Reveal className="mt-8 max-w-3xl">
          <p className={cn("kicker", lime ? "text-lime-400" : "text-accent-300")}>
            <span aria-hidden className="mr-3 inline-block h-px w-8 bg-current align-middle" />
            {kicker}
          </p>
          <h1 className="mt-4 font-heading text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.025em] text-ivory-50 sm:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {lead ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-navy-200">
              {lead}
            </p>
          ) : null}
          {primaryCta || secondaryCta ? (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {primaryCta ? (
                <Button
                  href={primaryCta.href}
                  variant={lime ? "lime" : "primary"}
                  withArrow
                >
                  {primaryCta.label}
                </Button>
              ) : null}
              {secondaryCta ? (
                <Button href={secondaryCta.href} variant="onDark">
                  {secondaryCta.label}
                </Button>
              ) : null}
            </div>
          ) : null}
        </Reveal>
        {children}
      </Container>
    </header>
  );
}
