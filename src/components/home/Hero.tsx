import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Homepage introduction: an established technology institute, with AI
 * education made visible as a substantive new division.
 */
export function Hero() {
  return (
    <section className="bg-[#f7f6f0] text-[#172333]">
      <Container className="pt-12 pb-0 md:pt-16 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:pb-12">
            <Reveal>
              <p className="kicker flex items-center gap-3 text-[#53677b]">
                <span aria-hidden className="inline-block h-px w-8 bg-[#53677b]" />
                E-School Bareilly · Technology education
              </p>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 max-w-[780px] font-heading text-[2.65rem] font-semibold leading-[1.04] tracking-[-0.045em] text-[#142235] sm:text-6xl lg:text-[4.45rem]">
                Strong foundations.
                <span className="block text-[#315fc4]">New ways to think,</span>
                build and create.
              </h1>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-7 max-w-[600px] text-[1.05rem] leading-[1.8] text-[#526174] sm:text-lg">
                Learn programming and software development with practical,
                instructor-led training. And through the E-School AI Academy,
                learn to apply artificial intelligence to coding, research,
                design, content and real-world workflows.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-8 flex flex-wrap items-center gap-3">
              <Button href="/academics" size="lg" withArrow>
                Explore Technical Programmes
              </Button>
              <Button href="/ai-academy" variant="secondary" size="lg" withArrow>
                Explore AI Academy
              </Button>
            </Reveal>

            <Reveal delay={0.24} className="mt-12 border-t border-[#d9dedf] pt-5">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.17em] text-[#738091]">
                Three connected areas of work
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="border-l-2 border-[#315fc4] pl-3">
                  <p className="font-heading text-sm font-semibold text-[#172333]">Technical education</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#687586]">Programming · Web · Mobile · Cloud</p>
                </div>
                <div className="border-l-2 border-[#91ad32] pl-3">
                  <p className="font-heading text-sm font-semibold text-[#172333]">AI Academy</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#687586]">Learn · Apply · Build with AI</p>
                </div>
                <div className="border-l-2 border-[#aab2bc] pl-3">
                  <p className="font-heading text-sm font-semibold text-[#172333]">Software development</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#687586]">Practical software and applications</p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.14} className="relative">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#d9dfdc]">
                <Image
                  src="/images/home/classroom-training.jpg"
                  alt="Students learning together in the E-School computer training lab"
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101d2c]/65 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-white/75">
                    Learning through practice
                  </p>
                  <p className="mt-2 max-w-xs font-heading text-2xl font-semibold leading-tight text-white sm:text-[1.75rem]">
                    Understand the work. Then learn to do it.
                  </p>
                </div>
              </div>

              <a
                href="/ai-academy"
                className="group relative mt-4 flex items-center justify-between gap-5 border border-[#d9dedf] bg-white px-5 py-5 transition-colors hover:border-[#91ad32] sm:px-6"
              >
                <div>
                  <p className="text-[0.66rem] font-bold uppercase tracking-[0.17em] text-[#718044]">
                    A new learning division
                  </p>
                  <p className="mt-1 font-heading text-xl font-semibold tracking-tight text-[#172333]">
                    E-School AI Academy
                  </p>
                  <p className="mt-1 text-sm text-[#647183]">
                    From using AI tools to building with AI.
                  </p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center border border-[#d9dedf] text-[#172333] transition-all group-hover:border-[#91ad32] group-hover:bg-[#eef2df]">
                  <ArrowUpRight aria-hidden className="size-5" />
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
