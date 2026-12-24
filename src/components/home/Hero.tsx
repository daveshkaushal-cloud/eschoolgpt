import Image from "next/image";
import { GraduationCap, Cpu, Code2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const trustRow = [
  {
    icon: GraduationCap,
    title: "Technical Academics",
    text: "Established programming, web, mobile and cloud training.",
  },
  {
    icon: Cpu,
    title: "E-School AI Academy",
    text: "A new dedicated AI division — separate classes, dedicated faculty.",
  },
  {
    icon: Code2,
    title: "Software Development",
    text: "A working development organisation behind the training.",
  },
];

/** Homepage hero — premium editorial split on deep midnight navy. */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-975 text-ivory-100">
      {/* Fine editorial grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "clamp(72px, 10vw, 140px) 100%",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_78%_0%,rgba(51,99,224,0.18),transparent_60%)]"
      />

      <Container className="relative pt-14 pb-0 md:pt-20 lg:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
          {/* ---- Copy ---- */}
          <div className="lg:col-span-7 lg:pb-16">
            <Reveal>
              <p className="kicker text-accent-300">
                <span aria-hidden className="mr-3 inline-block h-px w-8 bg-current align-middle" />
                Technology Education · Bareilly, Uttar Pradesh
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-5 font-heading text-[2.6rem] font-semibold leading-[1.04] tracking-[-0.03em] text-ivory-50 sm:text-6xl lg:text-[4.1rem]">
                Building Skills for a World That{" "}
                <span className="text-accent-300">Never Stops Evolving.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-navy-200">
                E-School is an established technology training institute and
                software development organisation. For years we have taught
                programming, web, mobile and cloud skills in Bareilly — and
                now we are opening our next chapter: the E-School AI Academy,
                a dedicated AI education division.
              </p>
            </Reveal>
            <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/academics" size="lg" withArrow>
                Explore Our Programmes
              </Button>
              <Button href="/ai-academy" variant="onDark" size="lg">
                Discover AI Academy
              </Button>
            </Reveal>
          </div>

          {/* ---- Visual ---- */}
          <div className="relative lg:col-span-5 lg:pb-16">
            <Reveal delay={0.2} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-tile border border-white/15">
                <Image
                  src="/images/home/classroom-training.jpg"
                  alt="Students learning in the E-School computer training lab, working at desktop systems with instructors present"
                  fill
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover saturate-[0.88]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-navy-975/70 via-navy-975/20 to-navy-975/10"
                />
              </div>
              {/* Overlapping inset — asymmetric editorial composition */}
              <div className="absolute -bottom-8 -right-4 hidden w-[38%] border-4 border-navy-975 shadow-lift sm:block md:-right-6">
                <div className="relative aspect-[16/10] overflow-hidden rounded-tile">
                  <Image
                    src="/images/home/coding-screen.png"
                    alt="Close-up of code being written in a dark editor during practice sessions"
                    fill
                    sizes="18vw"
                    className="object-cover brightness-[1.12]"
                  />
                </div>
              </div>
              <p className="mt-4 text-[0.72rem] uppercase tracking-[0.16em] text-navy-400 lg:pr-[46%]">
                Training lab · practice-based learning
              </p>
            </Reveal>
          </div>
        </div>

        {/* ---- Trust row ---- */}
        <div className="border-t border-white/10">
          <div className="grid gap-6 py-7 sm:grid-cols-3 lg:py-8">
            {trustRow.map((item, i) => (
              <Reveal key={item.title} delay={0.08 * i} className="flex items-start gap-3.5">
                <item.icon aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-300" />
                <div>
                  <p className="font-heading text-[0.92rem] font-semibold text-ivory-50">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[0.82rem] leading-snug text-navy-300">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
