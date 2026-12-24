import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const pathways = [
  { number: "01", title: "Technical Academics", detail: "Programming · Web · Mobile · Cloud", href: "/academics" },
  { number: "02", title: "E-School AI Academy", detail: "A dedicated division for applied AI learning", href: "/ai-academy" },
  { number: "03", title: "Software Development", detail: "Digital products and custom applications", href: "/software-development" },
];

/** Homepage opening — editorial, image-led and deliberately restrained. */
export function Hero() {
  return (
    <section className="overflow-hidden bg-ivory-50">
      <Container className="pt-12 pb-0 md:pt-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="relative z-10 pb-2 lg:py-8">
            <Reveal>
              <p className="kicker flex items-center gap-3 text-accent-700">
                <span aria-hidden className="h-px w-9 bg-accent-600" />
                E-School Bareilly · Technology &amp; Learning
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 max-w-[13ch] font-heading text-[2.8rem] font-semibold leading-[1.02] tracking-[-0.055em] text-navy-950 sm:text-6xl lg:text-[4.65rem]">
                Learn technology.
                <span className="mt-1 block text-accent-600">Build what comes next.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-[34rem] text-[1.02rem] leading-[1.8] text-navy-600 md:text-lg">
                E-School brings technology education and software development together in Bareilly. Explore our established technical programmes, discover the dedicated AI Academy, or work with our development team.
              </p>
            </Reveal>
            <Reveal delay={0.22} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/academics" size="lg" withArrow>
                Explore programmes
              </Button>
              <Button href="/ai-academy" variant="secondary" size="lg">
                Discover AI Academy
              </Button>
            </Reveal>
            <Reveal delay={0.28}>
              <p className="mt-9 max-w-sm border-l border-navy-300 pl-4 text-[0.78rem] leading-relaxed text-navy-500">
                Practical learning, guided by people who understand how technology is built and used.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.14} className="relative">
            <div className="relative aspect-[5/5.1] overflow-hidden bg-navy-200 sm:aspect-[5/4.4] lg:aspect-[5/5.3]">
              <Image
                src="/images/home/classroom-training.jpg"
                alt="A computer-based technology learning environment"
                fill
                priority
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-5 p-5 text-ivory-50 sm:p-7">
                <div>
                  <p className="kicker text-ivory-200">Learn by doing</p>
                  <p className="mt-2 max-w-xs font-heading text-xl font-semibold leading-tight sm:text-2xl">
                    From first principles to practical work.
                  </p>
                </div>
                <span aria-hidden className="grid size-11 shrink-0 place-items-center border border-white/50">
                  <ArrowDownRight className="size-5" />
                </span>
              </div>
            </div>
            <p className="mt-3 text-right text-[0.68rem] uppercase tracking-[0.16em] text-navy-400">
              Technology education · Bareilly, Uttar Pradesh
            </p>
          </Reveal>
        </div>

        <div className="mt-14 border-y border-navy-200 lg:mt-20">
          <div className="grid divide-y divide-navy-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {pathways.map((item) => (
              <a
                key={item.number}
                href={item.href}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-start gap-3 py-5 transition-colors hover:bg-ivory-100 sm:px-5 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="pt-1 font-heading text-xs font-semibold tabular-nums text-accent-600">{item.number}</span>
                <span>
                  <span className="block font-heading text-[0.95rem] font-semibold text-navy-900 group-hover:text-accent-700">{item.title}</span>
                  <span className="mt-1 block text-[0.76rem] leading-relaxed text-navy-500">{item.detail}</span>
                </span>
                <ArrowDownRight aria-hidden className="mt-1 size-4 text-navy-400 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-accent-600" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
