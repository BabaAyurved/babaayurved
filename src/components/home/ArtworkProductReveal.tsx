"use client";

import Image from "next/image";
import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

export type RevealProduct = {
  src: string;
  alt: string;
  name: string;
  subtitle: string;
  botanicals: string;
};

/**
 * Transparent cut-outs, so each product sits straight on the card with no white box.
 * Order matches the three steps in ArtworkSection (morning, evening, seasonal).
 */
export const revealProducts: readonly RevealProduct[] = [
  {
    src: "/brand/products/triphala-bottle-cutout.png",
    alt: "Baba Ayurveda Triphala Rasayana bottle",
    name: "Triphala Rasayana",
    subtitle: "Shastrokt Classical Rasayana",
    botanicals: "Wild Amalaki · Haritaki · Bibhitaki",
  },
  {
    src: "/brand/products/ashwagandha-pack-cutout.png",
    alt: "Baba Ayurveda Ashwagandha Churna pack",
    name: "Ashwagandha Churna",
    subtitle: "Shastrokt Classical Churna",
    botanicals: "Withania somnifera (Dried Root)",
  },
  {
    src: "/brand/products/shilajit-tub-cutout.png",
    alt: "Baba Ayurveda Shuddha Shilajit tub",
    name: "Shuddha Shilajit Rasayana",
    subtitle: "Rare Reserve Rasayana",
    botanicals: "Purified Asphaltum Punjabianum · Triphala Decoction",
  },
] as const;

const EASE = [0.22, 0.61, 0.36, 1] as const;

/**
 * The product for the active step, shown whole. Switching steps lifts the old one away and
 * lets the new one rise into place on the same ground line, over a soft contact shadow.
 *
 * (This used to clip the photo to five hand-placed rounded rectangles meant to look like a
 * jar. Those shapes could never match three different products, so every bottle came out
 * sliced into bands with white gaps. Showing the product itself is both simpler and right.)
 * Driven by the same tap state as the stepper, never hover, which doesn't exist on touch.
 */
export function ArtworkProductReveal({ activeIndex, className }: { activeIndex: number; className?: string }) {
  const reduce = usePrefersReducedMotion();
  const product = revealProducts[activeIndex] ?? revealProducts[0];

  return (
    <div className={`relative ${className ?? ""}`}>
      {/* Contact shadow the product stands on */}
      <div
        aria-hidden="true"
        className="absolute inset-x-[16%] bottom-[2%] h-[6%] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(62,36,12,0.28),rgba(62,36,12,0)_70%)]"
      />

      <div className="absolute inset-x-0 bottom-[5%] top-0">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={product.src}
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <Image
              src={product.src}
              alt={product.alt}
              fill
              sizes="(min-width: 640px) 340px, 300px"
              className="object-contain object-bottom drop-shadow-[0_14px_18px_rgba(62,36,12,0.16)]"
            />
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
