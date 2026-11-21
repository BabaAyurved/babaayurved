"use client";

import Image from "next/image";
import { useRef } from "react";
import * as m from "motion/react-m";
import { useScroll } from "motion/react";
import { GondLeafIcon, GondTreeOfLife } from "@/components/brand/GondArt";
import { RosetteSurround, type Treatment } from "@/components/brand/RosetteSurround";
import { Reveal } from "@/components/motion/Reveal";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

type Milestone = {
  era: string;
  title: string;
  body: string;
  badge?: string;
  image?: { src: string; alt: string; position: string };
};

const milestones: readonly Milestone[] = [
  {
    era: "1860s",
    title: "A family moves east",
    body: "Our ancestors leave Rajasthan for Gwalior and establish their roots in traditional healing.",
  },
  {
    era: "Maharaj Bada",
    title: "The Hakim’s practice",
    body: "Our great-grandfather, a Hakim, practises around the historic Maharaj Bada marketplace. Medicines are prepared by the practitioners themselves, by hand.",
  },
  {
    era: "Over the years",
    title: "A family enterprise",
    body: "Traditional medicine preparation and wholesale distribution grow into an enterprise built on Ayurvedic knowledge, dedication, and the trust of generations.",
  },
  {
    era: "1999",
    title: "Our own manufacturing unit",
    body: "A milestone: carrying forward the knowledge we inherited while building our own identity in Ayurvedic manufacturing.",
    badge: "Mfg. Licence 25D/23/99",
    image: {
      src: "/brand/heritage/vaidya-research.jpg",
      alt: "A scientist in a white coat compounding a herbal preparation in a modern Ayurvedic laboratory, with amber bottles of ashwagandha, brahmi, turmeric and amla on the bench.",
      position: "60% 35%",
    },
  },
  {
    era: "Tomorrow",
    title: "Beyond Gwalior",
    body: "Reaching households across India, and eventually around the world, while honouring the foundations laid by those before us.",
    image: {
      src: "/brand/packaging/packaging-stationery-bag.webp",
      alt: "Baba Ayurved Triphala carton and bottle beside an Ashwagandha pouch, among fresh leaves, a stone mortar and herbs.",
      position: "55% 50%",
    },
  },
];

const rosetteTreatments: readonly Treatment[] = ["sunray", "halfmoon", "rays"];

const VIEWPORT_NODE = { once: true, margin: "-42% 0px -42% 0px" } as const;

/**
 * The family's journey as a vertical timeline. A gold line fills as the page scrolls and
 * each node lights up when the line reaches it. With reduced motion the line is simply
 * drawn in full and nodes are already lit.
 */
export function JourneyTimeline() {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 62%", "end 55%"],
  });

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative overflow-hidden bg-[#1d1209] py-20 text-[#F0E4D3] md:py-32"
    >
      {/* Warm light from above + a faint Gond tree of life */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_0%,rgba(207,185,154,0.20),transparent_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 hidden text-[#E6D3BA] opacity-[0.07] lg:block">
        <GondTreeOfLife className="h-[34rem] w-[34rem]" />
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 bottom-10 hidden text-[#E6D3BA] opacity-[0.05] lg:block">
        <GondTreeOfLife className="h-[28rem] w-[28rem]" />
      </div>

      <div className="relative mx-auto w-full max-w-[1720px] px-gutter">
        <Reveal className="mx-auto mb-16 flex max-w-3xl flex-col items-center gap-4 text-center md:mb-24">
          <span className="flex items-center gap-3 font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E6D3BA]">
            The Journey
          </span>
          <h2
            id="journey-heading"
            className="font-serif text-[clamp(2rem,4.4vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#FBF7F3] text-balance"
          >
            From a Hakim&rsquo;s practice{" "}
            <span className="block italic text-[#E6D3BA] md:inline">to our own pharmacy</span>
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative">
          {/* Rail + the line that fills with scroll */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px -translate-x-1/2 bg-[#F0E4D3]/12 lg:left-1/2"
          />
          <m.div
            aria-hidden="true"
            className="absolute bottom-0 left-4 top-0 w-px origin-top -translate-x-1/2 bg-gradient-to-b from-[#F0E4D3] to-[#CFB99A] shadow-[0_0_10px_rgba(240,228,211,0.35)] lg:left-1/2"
            style={{ scaleY: reduce ? 1 : scrollYProgress }}
          />

          <ol className="relative flex flex-col gap-8 md:gap-12 lg:gap-28">
            {milestones.map((milestone, i) => {
              const onLeft = i % 2 === 0;

              return (
                <li
                  key={milestone.era}
                  className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-x-32 lg:pl-0"
                >
                  {/* Node */}
                  <m.span
                    aria-hidden="true"
                    className="absolute left-4 top-6 z-10 flex size-10 -translate-x-1/2 items-center justify-center rounded-full border border-[#CFB99A]/70 lg:left-1/2 lg:top-4"
                    initial={reduce ? false : { scale: 0.7, backgroundColor: "#1d1209" }}
                    whileInView={{ scale: 1, backgroundColor: "#E6D3BA" }}
                    viewport={VIEWPORT_NODE}
                    transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <GondLeafIcon className="h-[18px] w-[18px] text-[#1d1209]" />
                  </m.span>

                  {/* Short hairline joining the node to its card (small screens only) */}
                  <span
                    aria-hidden="true"
                    className="absolute left-9 top-[2.75rem] h-px w-5 bg-[#F0E4D3]/20 lg:hidden"
                  />

                  {/* A faint brand rosette fills the opposite half so the rail never feels lopsided */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none hidden items-center lg:row-start-1 lg:flex ${
                      onLeft ? "lg:col-start-2 lg:justify-start lg:pl-10" : "lg:col-start-1 lg:justify-end lg:pr-10"
                    }`}
                  >
                    <RosetteSurround
                      size={240}
                      treatment={rosetteTreatments[i % rosetteTreatments.length]}
                      color="rgba(230,211,186,0.16)"
                      lineWidth={1}
                      spin
                    />
                  </div>

                  <Reveal
                    className={
                      onLeft
                        ? "lg:col-start-1 lg:row-start-1 lg:text-right"
                        : "lg:col-start-2 lg:row-start-1"
                    }
                  >
                    <div className="relative isolate overflow-hidden rounded-[22px] border border-[#F0E4D3]/10 bg-[#F0E4D3]/[0.04] p-6 sm:p-8 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 -z-10 lg:hidden">
                      <RosetteSurround
                        size={170}
                        treatment={rosetteTreatments[i % rosetteTreatments.length]}
                        color="rgba(230,211,186,0.2)"
                        lineWidth={1}
                        spin
                      />
                    </div>
                    <p className="font-serif text-[clamp(2.75rem,6.4vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-[#F0E4D3] [font-variant-numeric:lining-nums]">
                      {milestone.era}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-medium text-[#FBF7F3] md:text-3xl">
                      {milestone.title}
                    </h3>
                    <p
                      className={`mt-3 max-w-md font-sans text-sm leading-relaxed text-[#F0E4D3]/72 md:text-[15px] ${
                        onLeft ? "lg:ml-auto" : ""
                      }`}
                    >
                      {milestone.body}
                    </p>

                    {milestone.badge ? (
                      <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#CFB99A]/50 px-4 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6D3BA]">
                        <span className="size-1.5 rounded-full bg-[#E6D3BA]" />
                        {milestone.badge}
                      </span>
                    ) : null}

                    {milestone.image ? (
                      <div
                        className={`group relative mt-7 aspect-[4/3] w-full max-w-md overflow-hidden rounded-[22px] border border-[#F0E4D3]/15 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] ${
                          onLeft ? "lg:ml-auto" : ""
                        }`}
                      >
                        <Image
                          src={milestone.image.src}
                          alt={milestone.image.alt}
                          fill
                          sizes="(min-width: 1024px) 28rem, 90vw"
                          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                          style={{ objectPosition: milestone.image.position }}
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#1d1209]/55 via-transparent to-transparent"
                        />
                      </div>
                    ) : null}
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
