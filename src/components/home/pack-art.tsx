"use client";

import { useId, type ReactNode } from "react";
import { useMotionValue, useTransform, type MotionValue } from "motion/react";
import * as m from "motion/react-m";
import { BABA_MARK_PATHS, BABA_MARK_VIEWBOX } from "./baba-mark";

/**
 * Pack drawings for the homepage shelf, redrawn to match the real new-range packaging
 * (product_images/): matte velvet bodies in sage, cream and deep olive, polished brass
 * lids and caps, a wraparound cream paper label with the BABA AYURVEDA wordmark and a
 * botanical line sprig, and a frosted-glass dropper with a wooden bulb.
 *
 * Everything is vector (viewBox 200 x 300, packs stand on y = 286) so the print can wrap
 * round the body when the pack is picked up and turned: the body, lid and label paper stay
 * still, and only the printed layer slides and wraps, fading out round the limb, with the
 * cylinder shading on top.
 *
 * The label carries the product name, its form and its pack size and nothing else:
 * no benefit lines, claims or badges (copy rules in content/products.ts).
 */

export type PackKind = "jar" | "tall" | "bottle" | "dropper";
export type PackTone = "sage" | "cream" | "olive";

export type PackSpec = {
  kind: PackKind;
  /** Velvet colour of the body. Ignored by the frosted-glass dropper. */
  tone: PackTone;
  /** Product line printed on the label, e.g. "Ashwagandha". */
  short: string;
  /** Form line, e.g. "Churna". */
  sub: string;
  /** Short pack size, e.g. "100 g". */
  pack: string;
};

// ---------- palette (sampled from the real photographs, then matched by eye) ----------

type Ramp = ReadonlyArray<readonly [number, string]>;

/**
 * Velvet bodies, left limb to right limb. The real velvet keeps a pale pile rim and warm shadows, so the
 * limbs stay well off black. The deep olive is a very dark yellow olive (the real bottle's body is about
 * #28250E to #373114), only a little lighter here so the nap and the brass still read.
 */
const VELVET: Record<PackTone, Ramp> = {
  sage: [[0, "#5E6650"], [0.06, "#6B7360"], [0.2, "#97A189"], [0.4, "#8A9479"], [0.64, "#7E886B"], [0.85, "#6D775E"], [1, "#586048"]],
  cream: [[0, "#C6BBA2"], [0.06, "#D8CEB7"], [0.2, "#F7F1E2"], [0.4, "#EFE7D4"], [0.64, "#E4DAC4"], [0.85, "#D2C7AF"], [1, "#BBB097"]],
  olive: [[0, "#1C1909"], [0.06, "#2A2810"], [0.2, "#52522A"], [0.4, "#3E3E1F"], [0.64, "#35351A"], [0.85, "#292712"], [1, "#1A1809"]],
};

/**
 * Cream paper takes dark olive-green ink (the real wordmark letters measure about #32371B with a pale olive
 * leaf); on a cream body the label turns sage with near-white ink, as on the real cream jars. The sage
 * label is deeper than first drawn, so ivory ink on it clears 3:1.
 */
const LABEL = {
  paper: { fill: "#F3ECDA", ink: "#2F3519", leaf: "#98A27C", fine: "#4B4A2B", sprig: "#5E5F3F", edge: "rgba(60,48,28,0.16)" },
  sage: { fill: "#78886A", ink: "#FBF7F3", leaf: "#D9E6C4", fine: "#F8F4EA", sprig: "#F3EFE0", edge: "rgba(25,40,28,0.22)" },
} as const;

/** Satin brass for jar lids: warm, coppery, hue about 33 to 35 as measured on the real lids. */
const GOLD: Ramp = [
  [0, "#47290C"], [0.05, "#7B5127"], [0.12, "#B98448"], [0.2, "#F3DFAF"], [0.27, "#D6A967"], [0.4, "#B07C3F"],
  [0.55, "#C9985A"], [0.68, "#EBCB92"], [0.78, "#AA7637"], [0.9, "#7A4F22"], [1, "#3F250C"],
];

/** The flip-top cap is mirror polished: banded reflections with a very dark centre, as photographed. */
const GOLD_POLISHED: Ramp = [
  [0, "#3A2108"], [0.06, "#8A5B25"], [0.15, "#E9C887"], [0.24, "#FFF0C8"], [0.33, "#C9965A"], [0.44, "#4E2F10"],
  [0.52, "#2F1A07"], [0.6, "#6E4519"], [0.72, "#DDB270"], [0.8, "#F6DDA6"], [0.9, "#A8743A"], [0.97, "#5B3A14"], [1, "#34200B"],
];

/** Walnut collar: a bright lit strip and a deep shadow side (real collar: lit #F0B685, mid #7D461F, shadow #3F1B04). */
const WOOD: Ramp = [
  [0, "#4A2A12"], [0.08, "#7C4B26"], [0.2, "#D39A68"], [0.32, "#A8683A"], [0.5, "#7E4521"], [0.75, "#633615"], [0.92, "#552D10"], [1, "#40220D"],
];

/** The bulb is a lighter, smoother tan than the collar. */
const BULB: Ramp = [
  [0, "#7A4E2B"], [0.14, "#A9733F"], [0.32, "#DDAE80"], [0.55, "#C48F5E"], [0.8, "#9C6A3E"], [1, "#6F4524"],
];

/** Frosted sage glass (the real serum glass is a soft green, not clear). */
const GLASS: Ramp = [
  [0, "#869E83"], [0.08, "#A9BFA4"], [0.26, "#C6D8C0"], [0.5, "#BBCFB5"], [0.78, "#AEC3A8"], [0.93, "#94AC90"], [1, "#7E967C"],
];

// ---------- velvet nap: fixed tiles, seeded so server and client agree ----------

function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Fine specks under a few soft blooms: used up close (the product page). */
const GRAIN = (() => {
  const rnd = mulberry32(11);
  const specks = Array.from({ length: 560 }, () => ({
    x: +(rnd() * 48).toFixed(2),
    y: +(rnd() * 48).toFixed(2),
    r: +(0.14 + rnd() * 0.2).toFixed(2),
    light: rnd() > 0.45,
    o: +(0.07 + rnd() * 0.12).toFixed(2),
  }));
  const blooms = Array.from({ length: 30 }, () => ({
    x: +(rnd() * 48).toFixed(2),
    y: +(rnd() * 48).toFixed(2),
    r: +(2 + rnd() * 2).toFixed(2),
    light: rnd() > 0.5,
  }));
  // A bloom that crosses the tile edge is repeated on the far side so the pattern tiles without a seam.
  const wrapped = blooms.flatMap((b) =>
    [-48, 0, 48].flatMap((dx) =>
      [-48, 0, 48]
        .filter((dy) => b.x + dx + b.r > 0 && b.x + dx - b.r < 48 && b.y + dy + b.r > 0 && b.y + dy - b.r < 48)
        .map((dy) => ({ ...b, x: +(b.x + dx).toFixed(2), y: +(b.y + dy).toFixed(2) })),
    ),
  );
  return { specks, blooms: wrapped };
})();

const GRAIN_ID = "baba-pack-grain";

/**
 * Render once on a page that shows packs. All packs fill their velvet from these shared tiles, so twelve
 * packs do not each carry their own copy of the specks. Without it the packs simply draw smooth.
 */
export function PackDefs() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute" }}>
      <defs>
        {/* velvet nap: soft light and dark blooms under fine specks */}
        <radialGradient id="baba-nap-l">
          <stop offset="0" stopColor="#fff" stopOpacity="0.03" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="baba-nap-d">
          <stop offset="0" stopColor="#000" stopOpacity="0.03" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <pattern id={GRAIN_ID} width="48" height="48" patternUnits="userSpaceOnUse">
          {GRAIN.blooms.map((b, i) => (
            <circle key={`b${i}`} cx={b.x} cy={b.y} r={b.r} fill={b.light ? "url(#baba-nap-l)" : "url(#baba-nap-d)"} />
          ))}
          {GRAIN.specks.map((sp, i) => (
            <circle key={i} cx={sp.x} cy={sp.y} r={sp.r} fill={sp.light ? "#fff" : "#000"} opacity={sp.o} />
          ))}
        </pattern>
      </defs>
    </svg>
  );
}

// ---------- geometry (everything stands on y = 286) ----------

type Box = { x: number; y: number; w: number; h: number };
type Geometry = {
  /** Silhouette of the body (velvet jar or bottle, or the glass of the dropper). */
  body: string;
  box: Box;
  /** The wraparound label paper. */
  band: Box;
  /** Highest point of the whole pack (lid, cap or bulb). */
  top: number;
};

const GEO: Record<PackKind, Geometry> = {
  // Real capsule jar: body about as tall as wide (h/w 1.0), lid about 0.74 of the body width.
  jar: {
    body: "M67 184 H133 C145 186 151 198 151 214 V266 C151 278 143 286 131 286 H69 C57 286 49 278 49 266 V214 C49 198 55 186 67 184 Z",
    box: { x: 49, y: 184, w: 102, h: 102 },
    band: { x: 49, y: 214, w: 102, h: 50 },
    top: 165,
  },
  tall: {
    body: "M69 170 H131 C140 172 146 183 146 196 V268 C146 279 140 286 128 286 H72 C60 286 54 279 54 268 V196 C54 183 60 172 69 170 Z",
    box: { x: 54, y: 170, w: 92, h: 116 },
    band: { x: 54, y: 202, w: 92, h: 58 },
    top: 152,
  },
  // Real hair-oil bottle: body top flush with the cap width, then a round quarter-ellipse shoulder.
  bottle: {
    body: "M77 126 H123 C132.4 126 140 135.4 140 147 V268 C140 278 134 286 124 286 H76 C66 286 60 278 60 268 V147 C60 135.4 67.6 126 77 126 Z",
    box: { x: 60, y: 126, w: 80, h: 160 },
    band: { x: 60, y: 168, w: 80, h: 94 },
    top: 80,
  },
  // Real serum: Boston-round glass with a smooth dome shoulder, collar 0.67 of the glass width, label 1.2 W tall.
  dropper: {
    body: "M84 162 H116 V167 C116 177 130 178 130 190 V270 C130 280 124 286 114 286 H86 C76 286 70 280 70 270 V190 C70 178 84 177 84 167 Z",
    box: { x: 70, y: 164, w: 60, h: 122 },
    band: { x: 70, y: 198, w: 60, h: 70 },
    top: 106,
  },
};

/** Where each kind's artwork starts and how wide it is, used to crop thumbnails and size the product page. */
const EXTENT: Record<PackKind, { top: number; w: number }> = {
  jar: { top: GEO.jar.top, w: 102 },
  tall: { top: GEO.tall.top, w: 92 },
  bottle: { top: GEO.bottle.top, w: 80 },
  dropper: { top: GEO.dropper.top, w: 60 },
};

/** Units of print travel for one full turn of the pack (the label's circumference as drawn). */
export const turnLength = (k: PackKind) => GEO[k].band.w * 2.6;

export const pageZoom = (k: PackKind) => Math.min(2.2, 262 / (290 - EXTENT[k].top), 190 / EXTENT[k].w);

// Tailwind needs these as literal strings (a computed `aspect-[${n}]` is invisible to it): one
// static ratio per kind, matching the `tight` crop below: width 200 over (300 - (top - 14)).
export const THUMB_ASPECT: Record<PackKind, string> = {
  jar: "aspect-[200/149]",
  tall: "aspect-[200/162]",
  bottle: "aspect-[200/234]",
  dropper: "aspect-[200/208]",
};

/** Per-kind placement of the printed layer, in units relative to the label band. */
const PRINT: Record<
  PackKind,
  {
    logoW: number;
    logoY: number;
    /** Baseline of a one-line name; a two-line name starts half a line higher. */
    nameY: number;
    nameBase: number;
    nameMax: number;
    /** Letter-spacing of the name, in em. */
    track: number;
    /** Nudge of the name, size and form lines (not the wordmark) off centre, away from the sprig. */
    textDx: number;
    stack: "combined" | "split";
    lineY: number;
    subY: number;
    sprigs: ReadonlyArray<"left" | "right">;
    sprigH: number;
    sprigInset: number;
  }
> = {
  jar: { logoW: 40, logoY: 3.5, nameY: 31, nameBase: 7.2, nameMax: 56, track: 0.08, textDx: 0, stack: "combined", lineY: 41.5, subY: 41.5, sprigs: ["left", "right"], sprigH: 30, sprigInset: 11 },
  tall: { logoW: 36, logoY: 4.5, nameY: 32.5, nameBase: 6.8, nameMax: 50, track: 0.08, textDx: 0, stack: "combined", lineY: 46, subY: 46, sprigs: ["left", "right"], sprigH: 26, sprigInset: 10 },
  // On the real labels the sprig is the hero illustration (60 to 70% of the label height) and the wordmark
  // is about 0.6 of the body width.
  bottle: { logoW: 47, logoY: 11, nameY: 56, nameBase: 8.4, nameMax: 46, track: 0.05, textDx: -4, stack: "split", lineY: 68, subY: 77, sprigs: ["right"], sprigH: 42, sprigInset: 8 },
  dropper: { logoW: 35, logoY: 9, nameY: 38, nameBase: 6.2, nameMax: 42, track: 0.06, textDx: -2.5, stack: "combined", lineY: 49, subY: 49, sprigs: ["right"], sprigH: 22, sprigInset: 6 },
};

const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`;

/** Largest font size (up to `base`) at which `text` fits `maxW` in tracked caps. */
function fit(text: string, maxW: number, base: number, tracking = 0.08) {
  const em = 0.7 * text.length + tracking * (text.length - 1);
  return Math.min(base, maxW / em);
}

// ---------- the botanical line sprig on the label ----------

const LEAVES: ReadonlyArray<readonly [number, 1 | -1, number]> = [
  [0.14, 1, 1], [0.24, -1, 1], [0.38, 1, 0.92], [0.48, -1, 0.92], [0.62, 1, 0.8], [0.7, -1, 0.8], [0.82, 1, 0.64],
];

/** A fine-line sprig growing up from (x, y). `berries` swaps the upper leaves for berry clusters, as on the left of the real label. */
function Sprig({ x, y, h, flip, ink, berries }: { x: number; y: number; h: number; flip?: boolean; ink: string; berries?: boolean }) {
  const s = h / 40;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}
      fill={ink}
      fillOpacity={0.08}
      stroke={ink}
      strokeWidth={0.5 / s}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={0.92}
    >
      <path d="M0 0 C-1.4 -9 1.6 -23 0.2 -40" fill="none" />
      {LEAVES.map(([t, side, size], i) => {
        const py = -40 * t;
        const px = 0.25 * Math.sin(t * 6);
        if (berries && t > 0.45) {
          return (
            <g key={i} transform={`translate(${px} ${py}) scale(${side} 1)`}>
              <path d="M0 0 Q2.2 -1.4 4.2 -1.2" fill="none" />
              <circle cx="4.9" cy="-1.3" r="1" />
              <circle cx="3.9" cy="-3.2" r="0.9" />
              <circle cx="5.9" cy="-3" r="0.85" />
            </g>
          );
        }
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${side * size} ${size})`}>
            <path d="M0 0 C2.4 -0.6 5.6 -3.2 6.2 -9 C3 -8.4 0.4 -4.8 0 0 Z" />
            <path d="M0.3 -0.5 Q3 -3.6 5.5 -8.2" fill="none" strokeWidth={0.35} opacity={0.8} />
          </g>
        );
      })}
      <path d="M0.2 -40 C2.2 -41 3.8 -43.6 3.6 -47.4 C1.4 -46.4 -0.2 -43.6 0.2 -40 Z" />
    </g>
  );
}

// ---------- the drawing ----------

export function ProductArt({
  item,
  spin,
  className,
  tight,
}: {
  item: PackSpec;
  spin?: MotionValue<number>;
  className?: string;
  tight?: boolean;
}) {
  const id = "pk" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const fallback = useMotionValue(0);

  const g = GEO[item.kind];
  const glass = item.kind === "dropper";
  const tone = glass ? "cream" : item.tone;
  const label = glass || tone !== "cream" ? LABEL.paper : LABEL.sage;
  const p = PRINT[item.kind];
  const { band, box } = g;
  const cx = band.x + band.w / 2;

  // Velvet nap shows up close and fades at thumbnail size, where it reads as stains (a coarser tile for
  // thumbnails was tried and looked like oatmeal on the cream packs). Lighter on cream, where dark specks
  // read as dirt, and on deep olive, where pale specks read as dust.
  const napFill = `url(#${GRAIN_ID})`;
  const napStrength = (tight ? 0.4 : 1) * (tone === "cream" ? 0.6 : tone === "olive" ? 0.55 : 1);

  const period = turnLength(item.kind);
  const x = useTransform(spin ?? fallback, (v) => -((((v * period) % period) + period) % period));

  // The label is a band of paper wrapped round the body, seen from slightly above like the lid: its top and
  // bottom edges bow down in the middle instead of running ruler-straight.
  const sag = band.w * 0.016;
  const bandPath = `M${band.x} ${band.y} Q${cx} ${band.y + 2 * sag} ${band.x + band.w} ${band.y} V${band.y + band.h} Q${cx} ${band.y + band.h + 2 * sag} ${band.x} ${band.y + band.h} Z`;
  const edgeTop = `M${band.x} ${band.y + 0.4} Q${cx} ${band.y + 0.4 + 2 * sag} ${band.x + band.w} ${band.y + 0.4}`;
  const edgeBottom = `M${band.x} ${band.y + band.h - 0.4} Q${cx} ${band.y + band.h - 0.4 + 2 * sag} ${band.x + band.w} ${band.y + band.h - 0.4}`;

  const nameFull = item.short.toUpperCase();
  const words = nameFull.split(" ");
  const oneLine = fit(nameFull, p.nameMax, p.nameBase, p.track);
  // A long two-word name (Shuddha Shilajit, Brahmi Medhya) reads better stacked than shrunk.
  const stacked = words.length > 1 && oneLine < p.nameBase * 0.86;
  const nameLines = stacked ? words : [nameFull];
  const nameSize = stacked ? Math.min(p.nameBase, ...words.map((w) => fit(w, p.nameMax, p.nameBase, p.track))) : oneLine;
  const lineGap = nameSize * 1.22;
  const extra = stacked ? lineGap : 0;
  const nameTop = p.nameY - extra / 2;
  // Units print in lower case on the real labels (100ml, 50 g), so "500 MG" becomes "500 mg".
  const subCaps = item.sub.toUpperCase().replace(/(\d)\s*(MG|ML|KG|G)\b/g, (_m, n: string, u: string) => `${n} ${u.toLowerCase()}`);
  const combined = `${subCaps} · ${item.pack}`;
  const combinedSize = Math.min(item.kind === "dropper" ? 3.4 : 3.3, fit(combined, band.w - 18, 3.4, 0.1));
  // Small print is a touch heavier on the sage label, where it is light on mid-tone.
  const fineWeight = label === LABEL.sage ? 500 : 400;

  const printArt = (dx: number): ReactNode => (
    <g transform={`translate(${dx} 0)`}>
      {/* botanical sprigs at the ends of the label, as on the real jars */}
      {p.sprigs.includes("left") && (
        <Sprig x={band.x + p.sprigInset} y={band.y + band.h - 4} h={p.sprigH} ink={label.sprig} berries />
      )}
      {p.sprigs.includes("right") && (
        <Sprig x={band.x + band.w - p.sprigInset} y={band.y + band.h - (p.sprigs.length === 1 ? 5 : 4)} h={p.sprigH} ink={label.sprig} flip={p.sprigs.length === 2} />
      )}

      {/* the wordmark, letters in label ink, leaf in green */}
      <g
        transform={`translate(${cx - p.logoW / 2} ${band.y + p.logoY}) scale(${p.logoW / BABA_MARK_VIEWBOX.w})`}
        aria-hidden
      >
        {BABA_MARK_PATHS.map((path, i) => (
          <path key={i} d={path.d} fill={path.leaf ? label.leaf : label.ink} />
        ))}
      </g>

      {nameLines.map((line, i) => (
        <text
          key={line}
          x={cx + p.textDx}
          y={band.y + nameTop + i * lineGap}
          fill={label.ink}
          fontSize={nameSize}
          fontWeight="500"
          letterSpacing={nameSize * p.track}
          textAnchor="middle"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {line}
        </text>
      ))}

      {p.stack === "split" ? (
        <>
          {/* the size reads at about half the name's weight on the real label, never larger than the name */}
          <text
            x={cx + p.textDx}
            y={band.y + p.lineY + extra / 2}
            fill={label.ink}
            fontSize={Math.min(5.6, nameSize * 0.82)}
            fontWeight={fineWeight}
            textAnchor="middle"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {item.pack}
          </text>
          <text
            x={cx + p.textDx}
            y={band.y + p.subY + extra / 2}
            fill={label.fine}
            fontSize="3.2"
            fontWeight={fineWeight}
            letterSpacing="0.34"
            textAnchor="middle"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {subCaps}
          </text>
        </>
      ) : (
        <text
          x={cx + p.textDx}
          y={band.y + p.lineY + extra / 2}
          fill={label.fine}
          fontSize={combinedSize}
          fontWeight={fineWeight}
          letterSpacing={combinedSize * 0.1}
          textAnchor="middle"
          style={{ fontFamily: "var(--font-sans)" }}
        >
          {combined}
        </text>
      )}

      {/* where the label's own seam falls once the pack has been turned half way round */}
      <line x1={cx + period / 2} y1={band.y} x2={cx + period / 2} y2={band.y + band.h + 2 * sag} stroke="rgba(0,0,0,0.16)" strokeWidth="0.5" />
    </g>
  );

  // The thumbnail crops to where this kind's artwork starts instead of the full 300-unit
  // canvas, so a short jar does not sit under a large empty sky. The product page keeps the
  // uncropped canvas and frames it with pageZoom on its own wrapper.
  const cropTop = tight ? Math.max(0, EXTENT[item.kind].top - 14) : 0;
  const viewBox = `0 ${cropTop} 200 ${300 - cropTop}`;

  const stops = (list: Ramp) => list.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />);

  /** The flat top of a jar lid seen from slightly above: a pale ellipse along the upper edge. */
  const lidFace = (lx: number, ly: number, lw: number) => (
    <>
      <ellipse cx={lx + lw / 2} cy={ly + 2.6} rx={lw / 2 - 2.5} ry="2.4" fill="#F6E4BC" opacity="0.5" />
      <ellipse cx={lx + lw / 2} cy={ly + 2.6} rx={lw / 2 - 2.5} ry="2.4" fill="none" stroke="#7B5819" strokeOpacity="0.35" strokeWidth="0.5" />
    </>
  );

  /** Brass lid or cap: a rounded cylinder with a bright top edge, a dark seam and two soft glints. */
  const brass = (lx: number, ly: number, lw: number, lh: number, r: number, extra?: ReactNode) => (
    <g>
      <path d={rr(lx, ly, lw, lh, r)} fill={`url(#${id}-gold)`} />
      <path d={rr(lx, ly, lw, lh, r)} fill={`url(#${id}-goldv)`} />
      <path d={`M${lx + r} ${ly + 0.9} H${lx + lw - r}`} stroke="#FFF3CC" strokeOpacity="0.85" strokeWidth="1" strokeLinecap="round" />
      <rect x={lx + lw * 0.17} y={ly + 2.5} width={lw * 0.09} height={lh - 5} rx={lw * 0.045} fill={`url(#${id}-glint)`} />
      <rect x={lx + lw * 0.66} y={ly + 2.5} width={lw * 0.05} height={lh - 5} rx={lw * 0.025} fill={`url(#${id}-glint)`} opacity="0.5" />
      <path d={`M${lx} ${ly + lh - 1} H${lx + lw}`} stroke="#3A2708" strokeOpacity="0.55" strokeWidth="1.2" />
      {extra}
    </g>
  );

  return (
    <svg viewBox={viewBox} className={className} aria-hidden overflow="visible">
      <defs>
        <linearGradient id={`${id}-body`} x1="0" x2="1">
          {stops(glass ? GLASS : VELVET[tone])}
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" x2="1">
          {stops(item.kind === "bottle" ? GOLD_POLISHED : GOLD)}
        </linearGradient>
        <linearGradient id={`${id}-goldv`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.25" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.2" />
        </linearGradient>
        {/* a soft glint across a lid or cap, brightest in the middle and fading both sides */}
        <linearGradient id={`${id}-glint`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}-wood`} x1="0" x2="1">
          {stops(WOOD)}
        </linearGradient>
        <linearGradient id={`${id}-bulb`} x1="0" x2="1">
          {stops(BULB)}
        </linearGradient>
        {/* cylinder shading laid over body and label together, so the paper wraps with the pack; shadows are warm, as photographed */}
        <linearGradient id={`${id}-shade`} x1="0" x2="1">
          <stop offset="0" stopColor="#3A2810" stopOpacity="0.2" />
          <stop offset="0.06" stopColor="#3A2810" stopOpacity="0.07" />
          <stop offset="0.18" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.34" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.55" stopColor="#fff" stopOpacity="0.02" />
          <stop offset="0.8" stopColor="#3A2810" stopOpacity="0.05" />
          <stop offset="0.93" stopColor="#3A2810" stopOpacity="0.1" />
          <stop offset="1" stopColor="#3A2810" stopOpacity="0.22" />
        </linearGradient>
        {/* ambient occlusion: darkest right under the lid or cap, then lit, then a little darker toward the base */}
        <linearGradient id={`${id}-vshade`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A2810" stopOpacity="0.3" />
          <stop offset="0.07" stopColor="#3A2810" stopOpacity="0.1" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="0.07" />
          <stop offset="0.34" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.82" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#3A2810" stopOpacity="0.2" />
        </linearGradient>
        {/* velvet pile catches light along the silhouette */}
        <linearGradient id={`${id}-rim`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.12" />
          <stop offset="0.025" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.965" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.14" />
        </linearGradient>
        {/* the printed layer fades out as it rolls round the limb instead of being sliced at full ink */}
        <linearGradient id={`${id}-limbg`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.02" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="0.05" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.95" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.98" stopColor="#fff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id={`${id}-limb`} maskUnits="userSpaceOnUse" x={band.x} y={band.y} width={band.w} height={band.h + 4 * sag}>
          <rect x={band.x} y={band.y} width={band.w} height={band.h + 4 * sag} fill={`url(#${id}-limbg)`} />
        </mask>
        {glass && (
          <>
            {/* thick glass at the base, a diffuse frost over the whole body, and a soft sheen streak */}
            <linearGradient id={`${id}-thick`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5F7A62" stopOpacity="0" />
              <stop offset="1" stopColor="#5F7A62" stopOpacity="0.38" />
            </linearGradient>
            <linearGradient id={`${id}-sheen`} x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.42" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </>
        )}
        <radialGradient id={`${id}-floor`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.26" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <path d={g.body} />
        </clipPath>
        <clipPath id={`${id}-band`}>
          <path d={bandPath} />
        </clipPath>
      </defs>

      {/* soft floor shadow and the dark line where the pack meets the shelf */}
      <ellipse cx="100" cy="287" rx={box.w * 0.7} ry="6" fill={`url(#${id}-floor)`} />
      <ellipse cx="100" cy="286.3" rx={box.w * 0.47} ry="1.4" fill="#000" opacity="0.32" />

      {/* dropper only: the wooden bulb sits behind the collar and the glass shoulder */}
      {glass && (
        <g>
          <path d="M89.5 140 V124 C89.5 114 94 106.5 100 106.5 C106 106.5 110.5 114 110.5 124 V140 Z" fill={`url(#${id}-bulb)`} />
          <path d="M92.8 126 C92.8 118 95.6 112.5 99 111.4" fill="none" stroke="#FFE9CC" strokeOpacity="0.26" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      <path d={g.body} fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-clip)`}>
        {glass ? (
          <>
            {/* frosted glass: a diffuse frost, the dropper tube showing faintly through, thick glass at the base */}
            <rect x={box.x} y={box.y} width={box.w} height={box.h} fill="#E9F0E1" opacity="0.14" />
            <rect x="96" y="166" width="8" height="82" rx="3" fill="#fff" opacity="0.4" />
            <rect x="96" y="166" width="8" height="82" rx="3" fill="none" stroke="#9FB39E" strokeOpacity="0.2" strokeWidth="0.6" />
            <rect x={box.x} y="258" width={box.w} height="28" fill={`url(#${id}-thick)`} />
            {/* a soft sheen streak on the glass, under the label: paper is matte, and a streak over the print bleaches the letters it crosses */}
            <rect x={box.x + box.w * 0.07} y={box.y + 4} width={box.w * 0.16} height={box.h - 8} rx={box.w * 0.08} fill={`url(#${id}-sheen)`} />
          </>
        ) : (
          <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={napFill} opacity={napStrength} />
        )}

        {/* label paper: static, since a label goes all the way round */}
        <path d={bandPath} fill={label.fill} />
        <path d={bandPath} fill={`url(#${GRAIN_ID})`} opacity={label === LABEL.paper ? 0.13 : 0.18} />
        <path d={edgeTop} fill="none" stroke={label.edge} strokeWidth="0.8" />
        <path d={edgeBottom} fill="none" stroke={label.edge} strokeWidth="0.8" />

        {/* the printed layer, two copies one circumference apart so it wraps (thumbnails never spin, so they draw one) */}
        <g clipPath={`url(#${id}-band)`} mask={`url(#${id}-limb)`}>
          <m.g style={{ x }}>
            {printArt(0)}
            {spin ? printArt(period) : null}
          </m.g>
        </g>

        <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#${id}-shade)`} />
        <rect x={box.x} y={box.y} width={box.w} height={box.h} fill={`url(#${id}-vshade)`} />
        {!glass && tone !== "cream" && (
          <>
            {/* pile rim light on the velvet above and below the label, not on the paper */}
            <rect x={box.x} y={box.y} width={box.w} height={band.y - box.y} fill={`url(#${id}-rim)`} />
            <rect x={box.x} y={band.y + band.h + sag} width={box.w} height={box.y + box.h - (band.y + band.h + sag)} fill={`url(#${id}-rim)`} />
          </>
        )}
      </g>
      <path d={g.body} fill="none" stroke="#000" strokeOpacity={glass ? 0.2 : 0.05} strokeWidth="0.7" />

      {/* lids, caps and collars */}
      {item.kind === "jar" && brass(62, 165, 76, 20, 4, lidFace(62, 165, 76))}
      {item.kind === "tall" && brass(66, 152, 68, 19, 4, lidFace(66, 152, 68))}
      {item.kind === "bottle" &&
        brass(
          77,
          80,
          46,
          48,
          3,
          <>
            {/* the flip-top: a hinge seam near the top and a D-shaped thumb scoop hanging from it, with a bright lower lip */}
            <path d="M77.5 90.7 H122.5" stroke="#4A3410" strokeOpacity="0.45" strokeWidth="0.6" />
            <path d="M90 90.7 H110 C110 97 105.5 102 100 102 C94.5 102 90 97 90 90.7 Z" fill="#3A2708" opacity="0.18" />
            <path d="M90.8 91.6 C91.4 97 95 101.2 100 101.2 C105 101.2 108.6 97 109.2 91.6" fill="none" stroke="#FFEFC2" strokeOpacity="0.85" strokeWidth="0.8" />
          </>,
        )}
      {item.kind === "dropper" && (
        <g>
          <path d={rr(80, 138, 40, 26, 3)} fill={`url(#${id}-wood)`} />
          {[85, 90.5, 96, 101.5, 107, 112, 117].map((gx, i) => (
            <path
              key={gx}
              d={`M${gx} 140 C${gx + (i % 2 ? 0.8 : -0.8)} 149 ${gx + (i % 2 ? -0.6 : 0.7)} 157 ${gx} 163`}
              fill="none"
              stroke="#3A1E0A"
              strokeOpacity={0.14 + (i % 3) * 0.05}
              strokeWidth="0.45"
            />
          ))}
          <path d="M83 139 H117" stroke="#FFE6C4" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" />
          <path d="M80 163 H120" stroke="#2E1A08" strokeOpacity="0.45" strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
}
