"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type PointerEvent as ReactPointerEvent, type ReactNode, type Ref } from "react";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, LazyMotion, animate, domMax, useMotionValue, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { ArrowRight, ChevronDown, ChevronLeft, Minus, Plus } from "lucide-react";
import { PackDefs, ProductArt, THUMB_ASPECT, pageZoom, turnLength, type PackSpec } from "@/components/home/pack-art";
import { Reveal } from "@/components/motion/Reveal";
import { featuredProducts, type Product } from "@/content/products";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

/**
 * Store wall of three floating shelves. Every pack is drawn as SVG (see pack-art.tsx), in the
 * look of the real new-range packaging: velvet bodies, brass lids, wraparound cream labels. The
 * print wraps round the body when the product is picked up and turned. Click one and it moves from
 * the shelf to a product page; drag to spin it, release and it carries your speed then settles
 * facing front.
 * Based on Aakash Mehra's Product Shelf, reskinned to the Baba Ayurved catalogue.
 */

type ShelfItem = { source: Product } & PackSpec;

type ShelfConfig = PackSpec & { id: string };

const shelfConfigs: readonly ShelfConfig[] = [
  // Shelf 1: single herbs
  { id: "ashwagandha-churna", kind: "jar", tone: "sage", short: "Ashwagandha", sub: "Churna", pack: "100 g" },
  { id: "amalaki-rasayana", kind: "jar", tone: "cream", short: "Amalaki", sub: "Churna", pack: "100 g" },
  { id: "brahmi-churna", kind: "jar", tone: "olive", short: "Brahmi Medhya", sub: "Churna", pack: "80 g" },
  { id: "shatavari-churna", kind: "jar", tone: "sage", short: "Shatavari", sub: "Wild Churna", pack: "100 g" },
  // Shelf 2: medicated oils
  { id: "ksheerabala-taila", kind: "bottle", tone: "sage", short: "Ksheerabala", sub: "101 Taila", pack: "200 ml" },
  { id: "kumkumadi-taila", kind: "dropper", tone: "cream", short: "Kumkumadi", sub: "Taila", pack: "30 ml" },
  { id: "mahanarayan-taila", kind: "bottle", tone: "cream", short: "Mahanarayan", sub: "Taila", pack: "200 ml" },
  { id: "dhanwantharam-taila", kind: "bottle", tone: "olive", short: "Dhanwantharam", sub: "21 Taila", pack: "200 ml" },
  // Shelf 3: rasayana and classical formulations
  { id: "triphala-churna", kind: "jar", tone: "cream", short: "Triphala", sub: "Churna", pack: "100 g" },
  { id: "shilajit-resin", kind: "tall", tone: "olive", short: "Shuddha Shilajit", sub: "Rasayana", pack: "30 g" },
  { id: "chyawanprash-avaleh", kind: "jar", tone: "sage", short: "Chyawanprash", sub: "Avaleh", pack: "500 g" },
  { id: "yashtimadhu-tablet", kind: "tall", tone: "cream", short: "Yashtimadhu", sub: "Vati 500 mg", pack: "60 tabs" },
];

const shelfItems: ShelfItem[] = shelfConfigs.flatMap(({ id, ...config }) => {
  const source = featuredProducts.find((p) => p.id === id);
  return source ? [{ source, ...config }] : [];
});

const shelfLabels = ["Single herbs", "Medicated oils", "Rasayana & classical formulations"];

// ---------- the shelf ----------

const SPRING = { type: "spring" as const, bounce: 0, duration: 0.55 };

/** Below Tailwind's `sm` breakpoint. Server render and hydration assume wider, then it settles. */
const PHONE_QUERY = "(max-width: 639px)";
function usePhoneWidth() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(PHONE_QUERY);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia(PHONE_QUERY).matches,
    () => false,
  );
}

/**
 * Floating shelf: a lit top face for the packs to stand on, a crisp front edge, a soft shadow on the
 * wall. Callers pull it up behind the packs (-mt-[16px]) so their feet land in the middle of the top face.
 */
function Plank() {
  return (
    <div aria-hidden className="relative h-[26px]">
      <div className="absolute inset-x-0 top-0 h-[12px] bg-[linear-gradient(to_bottom,#E3D3BE,#F6EFE4)]" />
      <div className="absolute inset-x-0 top-[12px] h-[8px] bg-[linear-gradient(to_bottom,#FFFFFF,#EBDFCF)] shadow-[0_1px_0_rgba(62,36,12,0.06)]" />
      <div className="absolute inset-x-[2%] top-[20px] h-[34px] bg-[radial-gradient(50%_100%_at_50%_0%,rgba(62,36,12,0.16),transparent)]" />
    </div>
  );
}

function PackButton({ item, compact, onOpen }: { item: ShelfItem; compact: boolean; onOpen: (id: string) => void }) {
  return (
    <m.button
      layoutId={`shelf-product-${item.source.id}`}
      type="button"
      onClick={() => onOpen(item.source.id)}
      aria-label={`${item.source.name}, ₹${item.source.indicativePrice}`}
      transition={SPRING}
      className={cn(
        "relative w-full cursor-pointer rounded-xl outline-none transition-[translate] duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#3E240C]",
        compact ? "max-w-[120px]" : "max-w-[160px]",
        THUMB_ASPECT[item.kind],
      )}
    >
      <ProductArt item={item} className="size-full" tight />
    </m.button>
  );
}

function NameTag({ item }: { item: ShelfItem }) {
  return (
    <div className="text-center">
      <div className="font-sans text-[14px] leading-tight font-semibold text-[#2A1808] sm:text-[14px]">{item.short}</div>
      <div className="mt-0.5 font-sans text-[14px] text-[#8C5E28] tabular-nums sm:text-[14px]">₹{item.source.indicativePrice}</div>
    </div>
  );
}

/** Where each phone row was swiped to. The grid unmounts while a product page is open, and a fresh row would start at its first pack. */
const rowScrollMemory: number[] = [0, 0, 0];

/**
 * One labelled shelf of four packs. From `sm` up it is the four-column wall. On a phone four
 * columns leave about 70px per pack and the names ran into each other, so the row becomes a
 * swipeable shelf with larger packs instead: the plank and the names scroll with the packs, and
 * the next pack peeks in from the right. Native overflow scrolling, no custom touch handlers.
 */
function ShelfRow({
  row,
  label,
  index,
  last,
  compact,
  onOpen,
}: {
  row: ShelfItem[];
  label: string;
  index: number;
  last: boolean;
  compact: boolean;
  onOpen: (id: string) => void;
}) {
  // Runs when the scroller mounts, before paint, so the row comes back exactly where it was left.
  const restoreScroll = useCallback(
    (el: HTMLDivElement | null) => {
      if (el) el.scrollLeft = rowScrollMemory[index] ?? 0;
    },
    [index],
  );

  return (
    <section aria-label={label} className={cn("relative", !last && "mb-16 sm:mb-20")}>
      <span className="mb-3 block px-3 font-sans text-[12px] font-bold uppercase tracking-[0.22em] text-[#8C5E28] sm:px-8 sm:text-[13px]">
        {label}
      </span>

      {compact ? (
        <div className="relative -mx-4">
          <div
            ref={restoreScroll}
            onScroll={(e) => {
              rowScrollMemory[index] = e.currentTarget.scrollLeft;
            }}
            className="scrollbar-none snap-x snap-proximity scroll-pl-4 overflow-x-auto overscroll-x-contain px-4 pb-1"
          >
            <div className="min-w-max">
              <div className="relative z-10 grid auto-cols-[36vw] grid-flow-col items-end">
                {row.map((item) => (
                  <div key={item.source.id} className="flex snap-start justify-center px-2">
                    <PackButton item={item} compact onOpen={onOpen} />
                  </div>
                ))}
              </div>
              <div className="-mt-[16px]">
                <Plank />
              </div>
              <div className="mt-4 grid auto-cols-[36vw] grid-flow-col">
                {row.map((item) => (
                  <div key={item.source.id} className="px-1">
                    <NameTag item={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* hints that the row keeps going */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F4ECE1] to-transparent"
          />
        </div>
      ) : (
        <>
          <div className="relative z-10 grid grid-cols-4 items-end gap-3 px-3 sm:gap-8 sm:px-8">
            {row.map((item) => (
              <div key={item.source.id} className="flex flex-col items-center">
                <PackButton item={item} compact={false} onOpen={onOpen} />
              </div>
            ))}
          </div>
          <div className="-mt-[16px]">
            <Plank />
          </div>
          <div className="mt-5 grid grid-cols-4 gap-3 px-3 sm:gap-8 sm:px-8">
            {row.map((item) => (
              <div key={item.source.id}>
                <NameTag item={item} />
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export function ProductShelf() {
  const [openId, setOpenId] = useState<string | null>(null);
  const { addToCart } = useCart();
  const isPhone = usePhoneWidth();

  // addToCart opens the CartDrawer, which also locks body scroll. Close the product page
  // first so its cleanup doesn't undo the drawer's lock a tick later.
  const handleAdd = (item: ShelfItem, qty: number) => {
    setOpenId(null);
    window.setTimeout(() => addToCart(item.source, qty), 60);
  };
  const rows = [shelfItems.slice(0, 4), shelfItems.slice(4, 8), shelfItems.slice(8, 12)];
  const open = shelfItems.find((item) => item.source.id === openId) ?? null;

  // The product page renders in-flow (not a fixed overlay) so the site header, bottom
  // nav and footer stay reachable — only Escape-to-close applies here, no scroll lock.
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openId]);

  return (
    <section
      id="shop"
      aria-label="Classical botanical formulations"
      className="w-full overflow-hidden bg-[#F4ECE1] py-14 sm:py-16 md:py-20 border-y border-[#DFCDB7]"
    >
      <div className="mx-auto max-w-[1720px] px-4 sm:px-6 md:px-10 lg:px-12">
        <PackDefs />
        <Reveal className="mb-10 md:mb-14 max-w-3xl">
          <span className="font-sans text-[13px] font-bold uppercase tracking-[0.25em] text-[#8C5E28] block mb-2">
            Classical Botanical Formulations
          </span>
          <h2 className="font-sans text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-black uppercase tracking-tight text-[#2A1808] leading-[1.05]">
            SUPPORT FOR MENTAL AND PHYSICAL OPTIMIZATION<sup>†</sup>
          </h2>
          {!open && (
            <p className="mt-3 font-sans text-sm text-[#5C2E06]/80 sm:text-base">
              Pick any pack off the shelf to turn it over and read the details.
            </p>
          )}
        </Reveal>

        {/*
          layoutId shared-element morphing needs Motion's `layout` feature, which
          the site-wide MotionProvider deliberately leaves out of its `domAnimation`
          bundle (see MotionProvider.tsx) to keep the global bundle small. Load the
          heavier `domMax` bundle locally, scoped to just this shelf.
        */}
        <LazyMotion features={domMax} strict>
        <LayoutGroup>
          {/*
            The shelf grid and the open product page are mutually exclusive (not
            grid-always-mounted-behind-a-fixed-overlay): whichever is hidden still
            shares its layoutId with the visible one, so Motion still FLIP-animates
            the morph between them. Rendering the product page in normal flow (no
            `fixed`) keeps the site header, bottom nav and footer reachable instead
            of being hidden behind a full-screen takeover.
          */}
          <AnimatePresence mode="popLayout" initial={false}>
            {open ? (
              <ProductPage
                key={open.source.id}
                item={open}
                onClose={() => setOpenId(null)}
                onAdd={(qty) => handleAdd(open, qty)}
                onSelect={(id) => setOpenId(id)}
              />
            ) : (
              <div key="shelf-grid" className="mx-auto w-full max-w-[1080px]">
                {rows.map((row, r) => (
                  <Reveal key={r} delay={r * 0.08}>
                    <ShelfRow
                      row={row}
                      label={shelfLabels[r]}
                      index={r}
                      last={r === rows.length - 1}
                      compact={isPhone}
                      onOpen={setOpenId}
                    />
                  </Reveal>
                ))}

                {/* The way on from the shelf: before this, the only route to the full catalogue was the menu. */}
                <Reveal className="mt-12 flex justify-center sm:mt-14">
                  <Link
                    href="/shop#catalog-grid"
                    className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#3E240C] px-8 py-3.5 font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] shadow-md transition-[background-color,transform] duration-200 hover:bg-[#2A1808] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E240C]"
                  >
                    View the full collection
                    <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              </div>
            )}
          </AnimatePresence>
        </LayoutGroup>
        </LazyMotion>
      </div>
    </section>
  );
}

function ProductPage({
  item,
  onClose,
  onAdd,
  onSelect,
  ref,
}: {
  item: ShelfItem;
  onClose: () => void;
  onAdd: (qty: number) => void;
  onSelect: (id: string) => void;
  /** AnimatePresence mode="popLayout" clones its child with a ref and needs it to reach a DOM node: without it the exiting page stays in flow and the shelf sits a screen lower until it unmounts. */
  ref?: Ref<HTMLElement>;
}) {
  const p = item.source;
  // Rotate through the catalogue starting just after the open item, instead of always
  // slicing the same static first four — so suggestions actually vary by what's open.
  const openIndex = shelfItems.findIndex((i) => i.source.id === item.source.id);
  const suggestions = Array.from({ length: 4 }, (_, k) => shelfItems[(openIndex + 1 + k) % shelfItems.length]);
  const reduce = useReducedMotion();
  const spin = useMotionValue(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [section, setSection] = useState<string | null>("Botanicals");
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const drag = useRef<{ x: number; v: number; perTurn: number; samples: { x: number; t: number }[] } | null>(null);

  const idleRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    if (reduce) return;
    const entrance = animate(spin, 1, { duration: 1.1, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 });
    entrance.then(() => {
      // A slow, barely-there sway once the one-turn entrance settles, like the pack catching ambient
      // light, so it does not sit dead still waiting to be dragged. Sized in label units (3 either way)
      // rather than in turns: a fixed fraction of a turn slid the print up to 10 units on a wide jar,
      // so a pack "at rest" looked like its label was misaligned.
      const sway = 3 / turnLength(item.kind);
      idleRef.current = animate(spin, [1, 1 + sway, 1 - sway, 1], {
        duration: 7,
        repeat: Infinity,
        ease: "easeInOut",
      });
    });
    return () => {
      entrance.stop();
      idleRef.current?.stop();
    };
  }, [spin, reduce, item.kind]);

  const add = () => {
    if (added) return;
    setAdded(true);
    setTimeout(() => onAdd(qty), 900);
  };

  // Drag to turn: the print follows the finger at the same ratio on every pack, then keeps the release
  // speed and settles facing front. A divisor of 380px per turn made the print run 1.8x ahead of the
  // finger on a wide jar and 0.9x on a bottle; this sizes a turn from the pack's own drawn circumference
  // and where it sits on screen, and slightly favours the finger (x0.8) so a short swipe still shows the back.
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    idleRef.current?.stop();
    spin.stop();
    const perTurn = turnLength(item.kind) * (e.currentTarget.getBoundingClientRect().height / 300) * pageZoom(item.kind) * 0.8;
    drag.current = { x: e.clientX, v: spin.get(), perTurn, samples: [{ x: e.clientX, t: e.timeStamp }] };
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    spin.set(d.v - (e.clientX - d.x) / d.perTurn);
    d.samples.push({ x: e.clientX, t: e.timeStamp });
    if (d.samples.length > 5) d.samples.shift();
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d) return;
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    // samples only update on move, so a pause before release must read as "no speed", not the last move's speed
    const stale = e.timeStamp - last.t > 80;
    const vx = !stale && last.t > first.t ? ((last.x - first.x) / (last.t - first.t)) * 1000 : 0;
    const velocity = -vx / d.perTurn;
    const projected = spin.get() + ((velocity / 1000) * 0.998) / (1 - 0.998);
    animate(spin, Math.round(projected), { type: "spring", bounce: 0, duration: 0.9, velocity });
  };

  const sections: [string, ReactNode][] = [
    ["Botanicals", <ul key="b" className="list-disc space-y-1 pl-5">{p.botanicals.map((b) => <li key={b}>{b}</li>)}</ul>],
    ["Classical guidance", <p key="g">{p.classicalGuidance}</p>],
    ["Scripture reference", <p key="r">{p.classicalReference}</p>],
  ];

  return (
    <m.section
      ref={ref}
      aria-label={p.name}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto w-full max-w-[1080px]"
    >
      <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-14">
        <div className="relative flex flex-col items-center justify-center py-6 md:py-10">
          <m.div
            layoutId={`shelf-product-${p.id}`}
            transition={SPRING}
            className="relative z-10 aspect-[2/3] h-[46vh] max-h-[460px] cursor-grab touch-pan-y select-none active:cursor-grabbing"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <m.div
              className="pointer-events-none size-full"
              style={{ transformOrigin: "50% 95.33%" }}
              initial={{ scale: 1 }}
              animate={{ scale: pageZoom(item.kind) }}
              exit={{ scale: 1 }}
              transition={SPRING}
            >
              <ProductArt item={item} spin={spin} className="size-full" />
            </m.div>
          </m.div>
          {/* the feet sit 14/300 of the stage height above its bottom; the plank top lands 6px above them */}
          <m.div
            aria-hidden
            className="relative w-[86%]"
            style={{ marginTop: "calc(min(46vh, 460px) * -0.0467 - 6px)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Plank />
          </m.div>
          <p className="mt-6 font-sans text-[14px] text-[#8C5E28]">Drag to turn</p>
        </div>

        <m.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 24 }}
          transition={{ ...SPRING, delay: 0.05 }}
          className="relative z-20 text-[#2A1808]"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="-ml-1.5 mb-6 inline-flex items-center gap-0.5 rounded-md px-1.5 py-1 font-sans text-[15px] text-[#2A1808] underline-offset-4 transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-[#3E240C]"
          >
            <ChevronLeft className="size-4" strokeWidth={2.2} /> Back to shelf
          </button>
          <div className="font-hindi text-sm font-medium text-brand-leaf-green">{p.sanskritName} &middot; {p.form}</div>
          <h2 className="mt-1 font-serif text-[clamp(28px,4vw,40px)] leading-[1.08] font-semibold tracking-[-0.015em]">{p.name}</h2>
          <p className="mt-2 font-sans text-[15px] font-semibold uppercase tracking-wider text-[#8C5E28]">{p.ritualTiming}</p>

          <div className="mt-6 flex items-baseline gap-2.5 tabular-nums">
            <span className="font-sans text-[26px] font-bold tracking-[-0.01em]">₹{p.indicativePrice}</span>
            {p.originalPrice && <span className="font-sans text-[17px] text-[#8C5E28]/70 line-through">₹{p.originalPrice}</span>}
            <span className="ml-1 rounded-full bg-[#E8DAC8] px-2.5 py-0.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#3E240C]">{p.packSize}</span>
          </div>
          <p className="mt-4 max-w-[54ch] font-sans text-[16px] leading-[1.5] text-[#2A1808]/85 sm:text-[17px]">{p.description}</p>

          <div className="mt-7 flex items-stretch gap-3">
            <div className="flex items-center rounded-xl border border-[#D5BF9F] bg-white">
              <button type="button" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-full w-11 place-items-center rounded-l-xl text-[#2A1808] transition-colors active:bg-black/[0.06] disabled:text-[#D5BF9F]" disabled={qty === 1}>
                <Minus className="size-4" />
              </button>
              <span className="w-7 text-center font-sans text-[17px] tabular-nums" aria-live="polite">{qty}</span>
              <button type="button" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid h-full w-11 place-items-center rounded-r-xl text-[#2A1808] transition-colors active:bg-black/[0.06]">
                <Plus className="size-4" />
              </button>
            </div>
            <button
              type="button"
              onClick={add}
              aria-disabled={added}
              className={cn(
                "h-12 flex-1 rounded-xl font-sans text-[14px] font-semibold uppercase tracking-wider text-[#FAF6F0] shadow-md transition-[background-color,transform] duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E240C]",
                added ? "bg-brand-leaf-green" : "bg-[#3E240C] hover:bg-[#2A1808]",
              )}
            >
              <span aria-live="polite">{added ? "Added to Ritual Bag" : `Add to Cart · ₹${p.indicativePrice * qty}`}</span>
            </button>
          </div>

          <dl className="mt-6 grid gap-1.5 font-sans text-[14px] leading-snug">
            <div className="flex gap-3"><dt className="w-24 shrink-0 font-semibold">Dispatch</dt><dd className="text-[#5C2E06]/80">Cold-sealed and dispatched directly from Gwalior</dd></div>
            <div className="flex gap-3"><dt className="w-24 shrink-0 font-semibold">Prepared by</dt><dd className="text-[#5C2E06]/80">Phoolchand Aushdhalaya, Mfg. Lic. 25D/23/99</dd></div>
          </dl>

          <div className="mt-8 border-t border-[#D5BF9F]">
            {sections.map(([title, body]) => {
              const isOpen = section === title;
              return (
                <div key={title} className="border-b border-[#D5BF9F]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setSection(isOpen ? null : title)}
                    className="flex w-full items-center justify-between py-4 text-left font-serif text-[17px] font-semibold focus-visible:outline-2 focus-visible:outline-[#3E240C]"
                  >
                    {title}
                    <ChevronDown className={cn("size-[18px] text-[#8C5E28] transition-transform duration-300", isOpen && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={SPRING} className="overflow-hidden">
                        <div className="pb-5 font-sans text-[15px] leading-relaxed text-[#2A1808]/80">{body}</div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </m.div>
      </div>

      {suggestions.length > 0 && (
        <m.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ ...SPRING, delay: 0.1 }}
          className="mt-14 border-t border-[#DFCDB7] pt-10 sm:mt-16"
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <span className="font-sans text-[12px] font-bold uppercase tracking-[0.22em] text-[#8C5E28] sm:text-[13px]">
              You may also like
            </span>
            <Link
              href="/shop"
              className="shrink-0 font-sans text-[13px] font-semibold text-[#3E240C] underline-offset-4 hover:underline sm:text-xs"
            >
              Browse full catalogue &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {suggestions.map((s) => (
              <button
                key={s.source.id}
                type="button"
                onClick={() => onSelect(s.source.id)}
                className="flex flex-col items-center gap-2 rounded-xl p-2 text-center outline-none transition-colors hover:bg-[#EADFCB]/50 focus-visible:ring-2 focus-visible:ring-[#3E240C]"
              >
                <div className={cn("w-full max-w-[120px]", THUMB_ASPECT[s.kind])}>
                  <ProductArt item={s} className="size-full" tight />
                </div>
                <span className="font-sans text-[14px] font-semibold text-[#2A1808]">{s.short}</span>
                <span className="font-sans text-[14px] text-[#8C5E28] tabular-nums">₹{s.source.indicativePrice}</span>
              </button>
            ))}
          </div>
        </m.div>
      )}
    </m.section>
  );
}
