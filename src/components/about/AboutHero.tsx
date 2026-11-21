"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { RosetteSurround } from "@/components/brand/RosetteSurround";

const EASE = [0.22, 0.61, 0.36, 1] as const;

const headline = [
  { text: "159 Years of Tradition.", className: "text-[#FBF7F3]" },
  { text: "A Legacy of Trust.", className: "text-[#FBF7F3]" },
  { text: "A Future Rooted in Ayurveda.", className: "italic text-[#E6D3BA]" },
] as const;

/** Fine film grain so the dark photograph never reads as flat digital black. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

/**
 * About page opening. A full-bleed, slowly parallaxing product photograph with the
 * headline set into its empty dark half. Every animated element carries [data-reveal],
 * so globals.css keeps it fully visible without JS or under reduced motion.
 */
export function AboutHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const numeralY = useTransform(scrollYProgress, [0, 1], ["0%", "-24%"]);

  return (
    <section
      ref={ref}
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden bg-[#0b0805] text-[#FBF7F3]"
    >
      {/* Photograph (desktop landscape / mobile portrait), parallax + slow push-in */}
      <m.div className="absolute inset-x-0 -top-[10%] -bottom-[4%] z-0" style={{ y: imageY, scale: imageScale }}>
        <Image
          src="/brand/hero-baba-multi-product.jpg"
          alt="Baba Ayurved Triphala tin, bottle and carton on dark slate, with fresh amalaki and harad in a wooden bowl and incense smoke drifting behind."
          fill
          sizes="100vw"
          fetchPriority="high"
          className="hidden object-cover object-[72%_50%] md:block"
        />
        <div className="absolute inset-x-0 bottom-0 aspect-[554/768] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_34%)] [mask-image:linear-gradient(to_bottom,transparent_0%,#000_34%)] md:hidden">
          <Image
            src="/brand/hero-baba-multi-product-vertical.jpg"
            alt="Baba Ayurved Triphala tin, bottle and carton on dark slate, with fresh amalaki and harad in a wooden bowl and incense smoke drifting behind."
            fill
            sizes="100vw"
            fetchPriority="high"
            className="object-cover"
          />
        </div>
      </m.div>

      {/* Legibility: darken where the type sits, keep the products clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] bg-[linear-gradient(180deg,#0b0805_0%,rgba(11,8,5,0.78)_34%,rgba(11,8,5,0.12)_66%,transparent_100%)] md:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[1] hidden bg-[linear-gradient(90deg,#0b0805_0%,rgba(11,8,5,0.82)_32%,rgba(11,8,5,0.22)_62%,transparent_100%)] md:block"
      />
      {/* Blend into the dark stat band beneath */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-[1] h-44 bg-gradient-to-t from-[#120c07] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2] opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Slow-turning sunray rosette: the brand's morning mark, gold on smoke */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-6 z-[2] md:hidden">
        <RosetteSurround size={240} treatment="sunray" color="rgba(230,211,186,0.26)" lineWidth={1} spin />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[3%] top-[1%] z-[2] hidden md:block"
      >
        <RosetteSurround size={440} treatment="sunray" color="rgba(230,211,186,0.3)" lineWidth={1} spin />
      </div>

      {/* Oversized outlined numeral, cropped by the fold, drifting up as you scroll */}
      <m.span
        aria-hidden="true"
        data-reveal
        className="pointer-events-none absolute -bottom-[0.2em] -left-[0.04em] z-[2] select-none font-serif text-[clamp(10rem,32vw,30rem)] font-light leading-none text-transparent [font-variant-numeric:lining-nums]"
        style={{ y: numeralY, WebkitTextStroke: "1px rgba(230,211,186,0.2)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
      >
        159
      </m.span>

      {/* Copy */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-var(--header-h))] w-full max-w-[1720px] flex-col justify-start px-gutter pb-[22rem] pt-10 md:justify-center md:pb-40 md:pt-20">
        <div className="max-w-[60rem] md:max-w-[min(60rem,50vw)]">
          <m.div
            data-reveal
            className="mb-7 flex items-center gap-3.5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
          >
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E6D3BA]">
              About Baba Ayurved Pharmacy
            </span>
          </m.div>

          <h1
            id="about-heading"
            className="font-serif text-[clamp(2.3rem,5.4vw,5rem)] font-medium leading-[1.03] tracking-[-0.015em] [font-variant-numeric:lining-nums]"
          >
            {headline.map((line, i) => (
              <span key={line.text} className="block overflow-hidden pb-[0.12em]">
                <m.span
                  data-reveal
                  className={`block ${line.className}`}
                  initial={{ y: "108%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, ease: EASE, delay: 0.25 + i * 0.14 }}
                >
                  {line.text}
                </m.span>
              </span>
            ))}
          </h1>

          <m.p
            data-reveal
            className="mt-8 max-w-xl font-sans text-sm leading-relaxed text-[#F0E4D3]/80 sm:text-base md:text-[17px]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
          >
            For nearly 159 years, Ayurveda has been more than a practice for our family. It has been
            a way of life, a responsibility, and a legacy passed down through generations.
          </m.p>
        </div>
      </div>

      {/* Scroll cue + place line */}
      <div className="absolute inset-x-0 bottom-7 z-10 mx-auto flex max-w-[1720px] items-end justify-between px-gutter">
        <div className="flex items-center gap-3">
          <span className="relative block h-10 w-px overflow-hidden bg-white/20">
            <m.span
              className="absolute inset-x-0 top-0 h-1/2 bg-[#E6D3BA]"
              animate={{ y: ["-100%", "200%"] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            />
          </span>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F0E4D3]/60">
            Scroll
          </span>
        </div>
        <span className="hidden font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#F0E4D3]/60 sm:block">
          Gwalior, Madhya Pradesh &middot; Since the 1860s
        </span>
      </div>
    </section>
  );
}
