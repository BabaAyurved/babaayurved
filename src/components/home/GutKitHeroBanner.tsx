import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";

const formulations = [
  ["Avipattikar", "Churna"],
  ["Ezee", "Churna"],
  ["Bhoomi Amla", "Churna"],
  ["Yashtimadhu", "Tablets"],
];

export function GutKitHeroBanner() {
  return (
    <section id="gut-health-kit" aria-labelledby="gut-health-kit-heading"
      className="scroll-mt-24 border-y border-brand-sand bg-[#F4EADD] text-[#43290F]">
      <Container width="wide">
        <div className="mx-auto grid max-w-7xl items-center gap-7 py-8 sm:py-12 md:grid-cols-[1.05fr_1fr] md:gap-12 lg:gap-20 lg:py-16">
          <div className="relative isolate overflow-hidden bg-[#382B1D]">
            <Image src="/images/mortar-pestle.jpg" alt="A stone mortar and pestle in sunlight"
              width={800} height={800} sizes="(min-width: 1280px) 610px, (min-width: 768px) 48vw, 100vw"
              className="aspect-[1.6] h-auto w-full object-cover md:aspect-square" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#20180D]/90 via-transparent to-transparent" />
            <h2 id="gut-health-kit-heading" className="absolute inset-x-5 bottom-5 font-serif text-[clamp(2.5rem,5.6vw,5.8rem)] font-medium leading-[0.92] tracking-tight text-[#FFF8EA] sm:inset-x-8 sm:bottom-8">
              Gut health<br /><i className="font-normal">ritual kit</i>
            </h2>
          </div>

          <div className="max-w-lg">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-brand-leaf-green">14 days · 3 phases</p>
            <h3 className="mt-3 font-serif text-4xl leading-tight sm:text-5xl">Inside the kit</h3>
            <ul className="mt-4 divide-y divide-[#CBB69E] border-y border-[#CBB69E]">
              {formulations.map(([name, form]) => (
                <li key={name} className="flex items-baseline justify-between gap-4 py-2.5">
                  <span className="font-serif text-2xl font-medium">{name}</span>
                  <span className="font-sans text-xs text-[#65523C]">{form}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-sans text-sm leading-relaxed">Includes a Matra measuring spoon and a day-by-day guide.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/rituals/unhurried-gut-health" className="inline-flex min-h-12 items-center gap-4 bg-brand-primary px-5 font-sans text-sm font-semibold text-white hover:bg-[#43290F] focus-visible:outline-2 focus-visible:outline-offset-4">
                Explore the kit <ArrowUpRight aria-hidden="true" size={16} />
              </Link>
              <p className="flex items-baseline gap-2 font-sans">
                <strong className="text-xl">₹949</strong>
                <s className="text-sm text-[#65523C]">₹1,048</s>
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
