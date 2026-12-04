import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ritualSteps, stepHref } from "@/content/ritual-steps";

const chapters = [
  { mode: "morning", title: "Morning", term: "Dinacharya" },
  { mode: "evening", title: "Evening", term: "Ratricharya" },
  { mode: "rasayana", title: "Seasonal", term: "Rasayana" },
] as const;

const photos: Record<string, string> = {
  ushapan: "glow-card-1",
  jihwa: "glow-card-2",
  kavala: "glow-card-3",
  danta: "glow-card-1",
  abhyanga: "glow-card-4",
  "laghu-ahara": "evening-glow-1",
  padabhyanga: "evening-glow-2",
  "soumya-paana": "evening-glow-3",
  nidra: "evening-glow-4",
  "amalaki-rasayana": "rasayana-glow-1",
  "ashwagandha-rasayana": "rasayana-glow-2",
  "triphala-rasayana": "rasayana-glow-3",
  "brahmi-rasayana": "rasayana-glow-4",
};

export function Rituals() {
  return (
    <section id="rituals" aria-labelledby="practices-heading" className="scroll-mt-24 bg-[#FAF6F0] py-10 text-brand-primary sm:py-16">
      <Container width="wide">
        <div className="mx-auto max-w-7xl">
          <h2 id="practices-heading" className="font-serif text-4xl font-medium sm:text-5xl">Ritual practices</h2>
          <nav aria-label="Jump to ritual practices" className="mt-3 flex flex-wrap gap-x-5">
            {chapters.map(({ mode, title }) => (
              <a key={mode} href={`#${mode}-chapter`} className="inline-flex min-h-11 items-center gap-1 font-sans text-sm font-semibold underline underline-offset-4">
                {title}<ArrowDown size={14} aria-hidden="true" />
              </a>
            ))}
          </nav>

          {chapters.map(({ mode, title, term }) => (
            <section key={mode} id={`${mode}-chapter`} aria-labelledby={`${mode}-heading`}
              className="mt-7 scroll-mt-24 border-t border-brand-sand pt-5 sm:mt-10">
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
                <h3 id={`${mode}-heading`} className="font-serif text-3xl font-medium">{title} practices</h3>
                <span className="font-serif text-lg italic text-brand-leaf-green">{term}</span>
              </div>
              <ol className={`grid gap-2 sm:grid-cols-2 lg:gap-3 ${mode === "morning" ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
                {ritualSteps[mode].map((step, index) => (
                  <li key={step.id}>
                    <Link href={stepHref(mode, step.id)}
                      className="group flex h-full items-center gap-3 overflow-hidden rounded-xl border border-brand-sand bg-[#FFFDF8] pr-3 focus-visible:outline-2 focus-visible:outline-offset-2 lg:flex-col lg:items-stretch lg:gap-0 lg:pr-0">
                      <div className="relative h-14 w-16 shrink-0 overflow-hidden lg:aspect-[1.6] lg:h-auto lg:w-full">
                        <Image src={`/brand/rituals/${photos[step.id]}.jpg`} alt="" fill sizes="(min-width: 1024px) 20vw, 64px"
                          className="object-cover object-center motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 items-center gap-2 lg:p-3">
                        <span aria-hidden="true" className="font-sans text-xs text-brand-leaf-green">{index + 1}.</span>
                        <span className="flex-1 font-sans text-sm font-medium">{step.practice}</span>
                        <ArrowUpRight size={16} aria-hidden="true" className="shrink-0" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>
      </Container>
    </section>
  );
}
