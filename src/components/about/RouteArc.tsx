"use client";

import * as m from "motion/react-m";
import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";

const EASE = [0.22, 0.61, 0.36, 1] as const;
const VIEW = { once: true, margin: "0px 0px -15% 0px" } as const;

/** Medallion centres + radius. The route starts and ends on the medallion rims. */
const RJ = { x: 100, y: 120 } as const;
const GW = { x: 380, y: 300 } as const;
const R = 62;
const ROUTE = "M144 164 C 190 240, 270 185, 336 256";

/** Evenly spaced battlements: `count` merlons of width `w` starting at `x0`. */
function merlons(x0: number, y: number, count: number, w: number, gap: number, h: number) {
  return Array.from({ length: count }, (_, i) => (
    <rect key={i} x={x0 + i * (w + gap)} y={y} width={w} height={h} />
  ));
}

/**
 * Rajasthan to Gwalior as an illustrated route. Each end is a round medallion holding a
 * small scene: a desert for Rajasthan (dunes, low sun, a sandstone fort, a cactus) and
 * the hill fort and town for Gwalior. A gold route draws itself between them and a small
 * traveller follows it. Geography is honest: Gwalior lies south-east of Rajasthan.
 */
export function RouteArc() {
  const reduce = usePrefersReducedMotion();

  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div
        className="relative overflow-hidden rounded-[28px] border border-[#DFCDB7] bg-[#FAF5ED] shadow-sm"
        style={{
          backgroundImage: "radial-gradient(rgba(140,94,40,0.16) 1.4px, transparent 1.4px)",
          backgroundSize: "22px 22px",
        }}
      >
        <svg
          viewBox="0 0 480 420"
          className="block h-auto w-full"
          role="img"
          aria-label="Illustrated route from Rajasthan, shown as a desert with dunes and a sandstone fort in the north-west, to Gwalior, shown as a hill fort above a town in the south-east."
        >
          <defs>
            <linearGradient id="about-sky-rj" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F8EBCB" />
              <stop offset="1" stopColor="#EBC57E" />
            </linearGradient>
            <linearGradient id="about-sky-gw" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#F6EEDB" />
              <stop offset="1" stopColor="#D7DDB8" />
            </linearGradient>
            <clipPath id="about-clip-rj">
              <circle cx={RJ.x} cy={RJ.y} r={R} />
            </clipPath>
            <clipPath id="about-clip-gw">
              <circle cx={GW.x} cy={GW.y} r={R} />
            </clipPath>
            <radialGradient id="about-glow-rj" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#E3B965" stopOpacity="0.32" />
              <stop offset="1" stopColor="#E3B965" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="about-glow-gw" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#5C5E27" stopOpacity="0.22" />
              <stop offset="1" stopColor="#5C5E27" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Soft ground glow behind each medallion */}
          <circle cx={RJ.x} cy={RJ.y} r="120" fill="url(#about-glow-rj)" />
          <circle cx={GW.x} cy={GW.y} r="120" fill="url(#about-glow-gw)" />

          {/* Faint terrain contours so the space between reads as a map */}
          <g fill="none" stroke="#8C5E28" strokeOpacity="0.1" strokeWidth="1">
            <path d="M-10 250 C 60 220, 120 270, 200 250 S 330 200, 490 230" />
            <path d="M-10 280 C 70 250, 130 300, 210 280 S 330 232, 490 262" />
            <path d="M-10 310 C 80 282, 140 330, 220 310 S 320 264, 490 294" />
            <path d="M-10 70 C 60 40, 200 90, 300 60 S 430 30, 490 50" />
          </g>

          {/* Compass */}
          <g transform="translate(48 372)" aria-hidden="true">
            <circle r="15" fill="none" stroke="#8C5E28" strokeOpacity="0.35" />
            <path d="M0 -12 L3.5 0 L0 12 L-3.5 0Z" fill="#8C5E28" fillOpacity="0.45" />
            <path d="M0 -12 L3.5 0 L-3.5 0Z" fill="#5C2E06" />
            <text y="-20" textAnchor="middle" className="fill-[#8C5E28] font-sans text-[8px] font-bold">
              N
            </text>
          </g>

          {/* ---------------------------------------------------------- */}
          {/* RAJASTHAN: desert, low sun, sandstone fort, cactus          */}
          {/* ---------------------------------------------------------- */}
          <m.g
            data-reveal
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 1, ease: EASE }}
          >
            <g clipPath="url(#about-clip-rj)">
              <g transform={`translate(${RJ.x} ${RJ.y})`}>
                <rect x="-62" y="-62" width="124" height="124" fill="url(#about-sky-rj)" />

                {/* sun + halo */}
                <circle cx="22" cy="-12" r="26" fill="#E3B965" fillOpacity="0.28" />
                <circle cx="22" cy="-12" r="16" fill="#E0A93E" />

                {/* birds */}
                <g fill="none" stroke="#8C5E28" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M-34 -30 q4 -5 8 0 q4 -5 8 0" />
                  <path d="M-12 -44 q3 -4 6 0 q3 -4 6 0" />
                </g>

                {/* far dunes */}
                <path d="M-62 22 C -40 8, -18 10, 0 22 S 40 30, 62 14 L62 62 L-62 62Z" fill="#DDBA82" />

                {/* sandstone fort on the far dune */}
                <g fill="#7A4E1E">
                  <rect x="-47" y="2" width="42" height="20" />
                  {merlons(-47, -1, 6, 4, 3.2, 3)}
                  <rect x="-52" y="-5" width="9" height="27" />
                  {merlons(-52, -8, 2, 3.4, 2.2, 3)}
                  <rect x="-12" y="-10" width="9" height="32" />
                  {merlons(-12, -13, 2, 3.4, 2.2, 3)}
                  <path d="M-31 22 V12 a4.5 4.5 0 0 1 9 0 V22Z" fill="#3E240C" />
                  <rect x="-45" y="8" width="2" height="4" fill="#F0E4D3" fillOpacity="0.8" />
                  <rect x="-9" y="2" width="2" height="4" fill="#F0E4D3" fillOpacity="0.8" />
                </g>

                {/* mid + near dunes */}
                <path d="M-62 36 C -30 20, -4 38, 24 32 S 52 24, 62 30 L62 62 L-62 62Z" fill="#C49A45" />
                <path d="M-62 51 C -34 41, -6 57, 22 51 S 50 45, 62 49 L62 62 L-62 62Z" fill="#8C5E28" />

                {/* cactus */}
                <g fill="none" stroke="#5C5E27" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M42 50 V25" />
                  <path d="M42 39 H35.5 V31" />
                  <path d="M42 35 H48.5 V28" />
                </g>
              </g>
            </g>
            <circle cx={RJ.x} cy={RJ.y} r={R} fill="none" stroke="#8C5E28" strokeWidth="2" />
            <circle cx={RJ.x} cy={RJ.y} r={R + 7} fill="none" stroke="#8C5E28" strokeOpacity="0.3" />
          </m.g>

          <text x={RJ.x} y="200" textAnchor="middle" className="fill-[#2A1808] font-serif text-[22px] font-medium">
            Rajasthan
          </text>
          <text
            x={RJ.x}
            y="217"
            textAnchor="middle"
            className="fill-[#8C5E28] font-sans text-[9px] font-semibold uppercase tracking-[0.2em]"
          >
            Where we came from
          </text>

          {/* ---------------------------------------------------------- */}
          {/* The route: dotted track, gold line that draws, a traveller  */}
          {/* ---------------------------------------------------------- */}
          <path
            id="about-route-path"
            d={ROUTE}
            fill="none"
            stroke="#8C5E28"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
          <m.path
            data-reveal
            d={ROUTE}
            fill="none"
            stroke="#8C5E28"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={VIEW}
            transition={{ duration: 2.4, ease: EASE, delay: 0.5 }}
          />

          <text className="fill-[#5C2E06] font-serif text-[17px] italic" dy="-10">
            <textPath href="#about-route-path" startOffset="50%" textAnchor="middle">
              nearly 159 years ago
            </textPath>
          </text>

          {!reduce ? (
            <circle r="4.5" fill="#5C2E06" stroke="#F0E4D3" strokeWidth="2">
              <animateMotion dur="7s" repeatCount="indefinite" path={ROUTE} calcMode="spline" keySplines="0.45 0 0.55 1" keyTimes="0;1" />
            </circle>
          ) : null}

          {/* ---------------------------------------------------------- */}
          {/* GWALIOR: hill fort with domed towers, and the town below    */}
          {/* ---------------------------------------------------------- */}
          {!reduce ? (
            <m.circle
              data-reveal
              cx={GW.x}
              cy={GW.y}
              r={R}
              fill="none"
              stroke="#8C5E28"
              strokeWidth="1.5"
              animate={{ r: [R, R + 22], opacity: [0.6, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeOut", delay: 2.6 }}
            />
          ) : null}
          <m.g
            data-reveal
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={{ duration: 1, ease: EASE, delay: 0.9 }}
          >
            <g clipPath="url(#about-clip-gw)">
              <g transform={`translate(${GW.x} ${GW.y})`}>
                <rect x="-62" y="-62" width="124" height="124" fill="url(#about-sky-gw)" />

                {/* soft sun */}
                <circle cx="-24" cy="-30" r="9" fill="#E3B965" fillOpacity="0.75" />
                <g fill="#FFFFFF" fillOpacity="0.7">
                  <ellipse cx="-4" cy="-38" rx="11" ry="3.4" />
                  <ellipse cx="4" cy="-41" rx="7" ry="3" />
                  <ellipse cx="30" cy="-22" rx="9" ry="2.8" />
                </g>

                {/* birds */}
                <g fill="none" stroke="#5C5E27" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M20 -44 q3 -4 6 0 q3 -4 6 0" />
                  <path d="M38 -34 q3 -4 6 0 q3 -4 6 0" />
                </g>

                {/* the rock the fort stands on */}
                <path d="M-62 34 C -54 20, -38 12, -22 8 L22 8 C 38 12, 54 20, 62 34 V62 H-62Z" fill="#A67C4B" />
                <path d="M-62 44 C -30 37, 20 49, 62 39 V62 H-62Z" fill="#7F5B34" />

                {/* fort wall + battlements */}
                <rect x="-40" y="-12" width="80" height="19" fill="#C99A5B" />
                <g fill="#C99A5B">{merlons(-40, -15, 11, 4.4, 2.8, 3)}</g>

                {/* four round towers with domes */}
                {[-30, -10, 10, 30].map((cx) => (
                  <g key={cx}>
                    <rect x={cx - 4.5} y="-25" width="9" height="32" fill="#D9A86A" />
                    <path d={`M${cx - 6} -25 Q ${cx} -40 ${cx + 6} -25Z`} fill="#E6D3BA" />
                    <path d={`M${cx} -33 V-38`} stroke="#5C2E06" strokeWidth="1.2" strokeLinecap="round" />
                    <rect x={cx - 1} y="-18" width="2" height="5" fill="#5C2E06" fillOpacity="0.55" />
                  </g>
                ))}

                {/* gate + windows */}
                <path d="M-6 7 V-4 a6 6 0 0 1 12 0 V7Z" fill="#3E240C" />
                <g fill="#5C2E06" fillOpacity="0.5">
                  <rect x="-22" y="-6" width="3" height="5" />
                  <rect x="19" y="-6" width="3" height="5" />
                </g>

                {/* the town at the foot of the hill */}
                <g fill="#5C3A1A">
                  <rect x="-60" y="42" width="14" height="20" />
                  <rect x="-44" y="37" width="13" height="25" />
                  <path d="M-29 62 V44 a8 8 0 0 1 16 0 V62Z" />
                  <rect x="-11" y="40" width="15" height="22" />
                  <rect x="6" y="35" width="13" height="27" />
                  <path d="M21 62 V46 a7 7 0 0 1 14 0 V62Z" />
                  <rect x="37" y="41" width="14" height="21" />
                  <rect x="53" y="38" width="12" height="24" />
                </g>
                <g fill="#F0E4D3" fillOpacity="0.85">
                  <rect x="-56" y="48" width="2.4" height="3" />
                  <rect x="-40" y="44" width="2.4" height="3" />
                  <rect x="-7" y="46" width="2.4" height="3" />
                  <rect x="10" y="42" width="2.4" height="3" />
                  <rect x="41" y="47" width="2.4" height="3" />
                  <rect x="57" y="45" width="2.4" height="3" />
                </g>
                {/* trees */}
                <circle cx="-48" cy="36" r="5" fill="#5C5E27" />
                <circle cx="2" cy="36" r="4.5" fill="#5C5E27" />
                <circle cx="52" cy="34" r="5.5" fill="#5C5E27" />
              </g>
            </g>
            <circle cx={GW.x} cy={GW.y} r={R} fill="none" stroke="#8C5E28" strokeWidth="2" />
            <circle cx={GW.x} cy={GW.y} r={R + 7} fill="none" stroke="#8C5E28" strokeOpacity="0.3" />
          </m.g>

          <text x={GW.x} y="388" textAnchor="middle" className="fill-[#2A1808] font-serif text-[22px] font-medium">
            Gwalior
          </text>
          <text
            x={GW.x}
            y="405"
            textAnchor="middle"
            className="fill-[#8C5E28] font-sans text-[9px] font-semibold uppercase tracking-[0.2em]"
          >
            Maharaj Bada
          </text>
        </svg>
      </div>
      <figcaption className="mt-4 text-center font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8C5E28]">
        Our ancestors&rsquo; journey &middot; Rajasthan to Gwalior
      </figcaption>
    </figure>
  );
}
