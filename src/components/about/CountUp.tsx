"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

type CountUpProps = {
  /** Value shown when the count finishes (and in the server HTML / no-JS). */
  to: number;
  from?: number;
  /** Seconds. */
  duration?: number;
  className?: string;
};

/**
 * Number that ticks up once when scrolled into view. The server HTML already contains
 * the final value, so crawlers, no-JS visitors and reduced-motion users all see it.
 * The text is written straight to the DOM during the tween, so there is no per-frame
 * React render.
 */
export function CountUp({ to, from = 0, duration = 2.2, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!inView || reduce || !node) return;

    node.textContent = String(from);
    const controls = animate(from, to, {
      duration,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (value) => {
        node.textContent = String(Math.round(value));
      },
      onComplete: () => {
        node.textContent = String(to);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, from, to, duration]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "lining-nums tabular-nums" }}>
      {to}
    </span>
  );
}
