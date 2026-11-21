import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { AboutHero } from "@/components/about/AboutHero";
import { CountUp } from "@/components/about/CountUp";
import { JourneyTimeline } from "@/components/about/JourneyTimeline";
import { RouteArc } from "@/components/about/RouteArc";
import { GondLeafIcon, GondPatternBorder } from "@/components/brand/GondArt";
import { RosetteSurround, type Treatment } from "@/components/brand/RosetteSurround";
import { Reveal } from "@/components/motion/Reveal";
import { Marquee } from "@/components/ui/Marquee";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nearly 159 years of Ayurveda in one family, from a Hakim's practice at Maharaj Bada in Gwalior to Baba Ayurved Pharmacy's own manufacturing unit, established 1999.",
};

const DOTS = {
  backgroundImage: "radial-gradient(rgba(140, 94, 40, 0.15) 1.5px, transparent 1.5px)",
  backgroundSize: "24px 24px",
} as const;

const eyebrow =
  "font-sans text-[11px] font-semibold uppercase tracking-[0.3em]";
const body = "font-sans text-[15px] leading-[1.8] text-[#5C2E06]/80 md:text-base";

const promises: readonly { treatment: Treatment; verb: string; text: string }[] = [
  {
    treatment: "sunray",
    verb: "Honour",
    text: "A responsibility to honour the knowledge passed down through generations.",
  },
  {
    treatment: "halfmoon",
    verb: "Value",
    text: "A responsibility to value the trust people place in our family.",
  },
  {
    treatment: "rays",
    verb: "Ensure",
    text: "A responsibility to ensure that the wisdom of Ayurveda continues to have a meaningful place in the world ahead.",
  },
];

const nextTraits: readonly { text: string; treatment: Treatment }[] = [
  { text: "A background in engineering", treatment: "sunray" },
  { text: "An interest in entrepreneurship", treatment: "halfmoon" },
  { text: "A fresh perspective", treatment: "rays" },
];

const marqueeWords = ["Tradition", "Care", "Trust", "Legacy", "Ayurveda"] as const;

export default function AboutPage() {
  return (
    <>
      <AboutHero />

      {/* ============================================================ */}
      {/* 1. Stat band — dark, continues straight out of the hero        */}
      {/* ============================================================ */}
      <section aria-label="Baba Ayurved at a glance" className="relative bg-[#120c07] text-[#F0E4D3]">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 text-[#CFB99A]/40">
          <GondPatternBorder className="h-4 w-full" />
        </div>
        <div className="mx-auto grid w-full max-w-[1720px] gap-px px-gutter py-14 sm:grid-cols-3 md:py-20">
          {[
            { node: <CountUp to={159} from={0} />, label: "Years of Ayurvedic tradition", sub: "In one family" },
            { node: <CountUp to={1999} from={1860} duration={2.6} />, label: "Our own manufacturing unit", sub: "Established in Gwalior" },
            { node: <span>Gwalior</span>, label: "Home since the 1860s", sub: "Where the journey began" },
          ].map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 0.12}
              className="flex flex-col gap-2 border-[#F0E4D3]/12 py-6 sm:border-l sm:px-10 sm:py-2 sm:first:border-l-0 sm:first:pl-0"
            >
              <span className="font-serif text-[clamp(3.5rem,7vw,6.5rem)] font-medium leading-none tracking-[-0.02em] text-[#F0E4D3] [font-variant-numeric:lining-nums]">
                {stat.node}
              </span>
              <span className={`${eyebrow} mt-2 text-[#E6D3BA]`}>{stat.label}</span>
              <span className="font-serif text-lg italic text-[#F0E4D3]/60">{stat.sub}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. How it began — drop-cap story + the route that draws itself */}
      {/* ============================================================ */}
      <section
        id="story"
        aria-labelledby="story-heading"
        className="relative overflow-hidden bg-[#FAF6F0] py-20 md:py-32"
        style={DOTS}
      >
        <div className="mx-auto grid w-full max-w-[1720px] items-center gap-14 px-gutter lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-7 lg:pr-6">
            <Reveal className="flex flex-col gap-5">
              <span className={`${eyebrow} flex items-center gap-3 text-[#8C5E28]`}>
                How it began
              </span>
              <h2
                id="story-heading"
                className="font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#2A1808]"
              >
                The journey began{" "}
                <span className="italic text-[#8C5E28]">in Gwalior.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl font-serif text-xl leading-[1.6] text-[#3E240C] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-[5.4rem] first-letter:font-medium first-letter:leading-[0.78] first-letter:text-[#8C5E28] md:text-[1.65rem]">
                The journey of Baba Ayurved Pharmacy began in Gwalior, when our ancestors moved from
                Rajasthan and established their roots in traditional healing. What started with our
                great-grandfather, a Hakim who practised around the historic Maharaj Bada
                marketplace, gradually evolved into a family enterprise built on Ayurvedic
                knowledge, dedication, and the trust of generations.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <p className={`max-w-2xl ${body}`}>
                Over the years, our family expanded from traditional medicine preparation and
                wholesale distribution to establishing its own manufacturing unit in 1999. This
                marked an important milestone in our journey, allowing us to carry forward the
                knowledge we had inherited while building our own identity in Ayurvedic
                manufacturing.
              </p>
            </Reveal>
          </div>

          <Reveal variant="plate" className="lg:col-span-5">
            <RouteArc />
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. Journey — scroll-drawn timeline                              */}
      {/* ============================================================ */}
      <JourneyTimeline />

      {/* ============================================================ */}
      {/* 4. Roots — arch photograph + the handwritten pothi              */}
      {/* ============================================================ */}
      <section
        aria-labelledby="roots-heading"
        className="relative overflow-hidden bg-[#F0E4D3] py-20 md:py-32"
      >
        <div className="mx-auto grid w-full max-w-[1720px] items-center gap-16 px-gutter lg:grid-cols-12 lg:gap-20">
          {/* Arch photograph with offset gold outline and a tilted diary card */}
          <Reveal className="mx-auto w-full max-w-[26rem] pb-10 lg:col-span-5 lg:max-w-none lg:pb-0">
            <div className="relative mx-auto w-full max-w-[26rem]">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full border border-[#CFB99A]/70"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full border border-[#DFCDB7] bg-[#E6D3BA] shadow-[0_40px_80px_-40px_rgba(62,36,12,0.55)]">
                <Image
                  src="/brand/packaging/packaging-amber-jars.webp"
                  alt="A Baba Ayurved Triphala jar on a stone ledge beside a wooden bowl of dried amalaki and harad, with fresh leaves and a stone mortar."
                  fill
                  sizes="(min-width: 1024px) 26rem, 90vw"
                  className="object-cover"
                  style={{ objectPosition: "60% 50%" }}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#3E240C]/35 via-transparent to-transparent" />
              </div>

              {/* The pothi: ruled paper, punched holes, Devanagari title */}
              <div
                className="absolute -bottom-9 -right-3 w-[15.5rem] rotate-[3.5deg] rounded-md border border-[#DFCDB7] bg-[#FBF7F3] px-6 pb-6 pt-5 shadow-[0_28px_50px_-20px_rgba(62,36,12,0.6)] md:-right-10 md:w-[17rem]"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(transparent 0, transparent 26px, rgba(92,46,6,0.11) 26px, rgba(92,46,6,0.11) 27px)",
                  backgroundPosition: "0 52px",
                }}
              >
                <span aria-hidden="true" className="absolute left-2.5 top-6 size-2 rounded-full bg-[#E6D3BA] shadow-inner" />
                <span aria-hidden="true" className="absolute left-2.5 bottom-6 size-2 rounded-full bg-[#E6D3BA] shadow-inner" />
                <p lang="hi" className="font-hindi text-[2.6rem] leading-none text-[#5C2E06]">
                  पोथी
                </p>
                <p className={`${eyebrow} mt-3 text-[10px] text-[#8C5E28]`}>Handwritten formulation diaries</p>
                <p className="mt-5 font-serif text-[15px] italic leading-snug text-[#3E240C]">
                  Passed down through generations, and still with us today.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-6 lg:col-span-7 lg:pl-4">
            <Reveal className="flex flex-col gap-5">
              <span className={`${eyebrow} flex items-center gap-3 text-[#8C5E28]`}>
                Our Roots
              </span>
              <h2
                id="roots-heading"
                className="font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#2A1808]"
              >
                Our Roots <span className="italic text-[#8C5E28]">Define Us</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl font-serif text-xl leading-[1.6] text-[#3E240C] md:text-[1.6rem]">
                Our connection with Ayurveda comes from generations of hands-on experience. Long
                before modern manufacturing facilities became commonplace, medicines were prepared
                by hand, with herbs carefully sourced, processed, and transformed into traditional
                formulations.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className={`max-w-2xl ${body}`}>
                Even today, our family preserves handwritten formulation diaries passed down through
                generations. These records hold the formulations, methods, and knowledge that
                connect us to our ancestors.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={`max-w-2xl ${body}`}>
                For us, they represent more than historical documents. They are a reminder of the
                care, discipline, and responsibility that come with preserving traditional
                Ayurvedic knowledge.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <blockquote className="relative mt-4 max-w-2xl border-l-2 border-[#CFB99A] pl-7">
                <span
                  aria-hidden="true"
                  className="absolute -top-5 left-6 font-serif text-7xl leading-none text-[#CFB99A]/60"
                >
                  &ldquo;
                </span>
                <p className="font-serif text-2xl italic leading-snug text-[#2A1808] md:text-[1.9rem]">
                  We believe that progress should never mean losing touch with the wisdom that
                  brought us here.
                </p>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. Tradition meets the present — then / now                    */}
      {/* ============================================================ */}
      <section
        aria-labelledby="present-heading"
        className="relative overflow-hidden bg-[#FAF6F0] py-20 md:py-32"
        style={DOTS}
      >
        <div className="mx-auto w-full max-w-[1720px] px-gutter">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
            <Reveal className="flex flex-col gap-5 lg:col-span-6">
              <span className={`${eyebrow} flex items-center gap-3 text-[#8C5E28]`}>
                Then &amp; now
              </span>
              <h2
                id="present-heading"
                className="font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#2A1808]"
              >
                Tradition Meets{" "}
                <span className="italic text-[#8C5E28]">the Present</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="lg:col-span-6">
              <p className="max-w-xl font-serif text-xl leading-[1.6] text-[#3E240C] md:text-[1.6rem]">
                The world of Ayurveda has evolved, and so have the ways in which Ayurvedic
                preparations are developed and manufactured.
              </p>
            </Reveal>
          </div>

          {/* Then → Now */}
          <div className="mt-14 grid items-stretch gap-5 md:mt-20 md:grid-cols-[1fr_auto_1fr] md:gap-0">
            <Reveal>
              <article className="relative h-full overflow-hidden rounded-[28px] border border-[#DFCDB7] bg-[#FBF7F3] p-8 shadow-[0_30px_60px_-40px_rgba(62,36,12,0.4)] md:rounded-r-none md:p-12">
                <GondLeafIcon className="absolute -right-4 -top-4 h-28 w-28 text-[#5C5E27]/12" />
                <span className={`${eyebrow} text-[#8C5E28]`}>Then</span>
                <h3 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#2A1808] md:text-5xl">
                  Prepared by hand.
                </h3>
                <p className={`mt-4 max-w-sm ${body}`}>
                  Herbs carefully sourced, processed, and transformed into traditional formulations,
                  one preparation at a time.
                </p>
              </article>
            </Reveal>

            <div aria-hidden="true" className="relative z-10 flex items-center justify-center md:-mx-6">
              <span className="flex size-12 items-center justify-center rounded-full border border-[#CFB99A] bg-[#F0E4D3] text-[#5C2E06] shadow-lg md:size-14">
                <ArrowRight className="hidden size-5 md:block" />
                <ArrowDown className="size-5 md:hidden" />
              </span>
            </div>

            <Reveal delay={0.1}>
              <article className="relative h-full overflow-hidden rounded-[28px] bg-[#2A1808] p-8 text-[#F0E4D3] shadow-[0_30px_60px_-30px_rgba(42,24,8,0.7)] md:rounded-l-none md:p-12">
                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12">
                  <RosetteSurround
                    size={220}
                    treatment="rays"
                    color="rgba(230,211,186,0.22)"
                    lineWidth={1}
                    spin
                  />
                </div>
                <span className={`${eyebrow} text-[#E6D3BA]`}>Now</span>
                <h3 className="mt-4 font-serif text-4xl font-medium leading-tight text-[#FBF7F3] md:text-5xl">
                  Evolving, <span className="italic text-[#E6D3BA]">with care.</span>
                </h3>
                <p className="mt-4 max-w-sm font-sans text-[15px] leading-[1.8] text-[#F0E4D3]/75 md:text-base">
                  Preparations developed and manufactured in new ways, guided by the same principles
                  that have always shaped our family.
                </p>
              </article>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 md:mt-20 md:grid-cols-2 md:gap-14">
            <Reveal>
              <p className={`${body} md:text-lg`}>
                Our journey has always been guided by the belief that traditional knowledge deserves
                to be carried forward with care and respect. We remain deeply connected to the
                principles and practices that have shaped our family&rsquo;s association with
                Ayurveda.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className={`${body} md:text-lg`}>
                As we move ahead, our focus is on bringing this heritage to more people while
                continuing to honour the values on which our journey was built.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. Marquee band                                                 */}
      {/* ============================================================ */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#DFCDB7] bg-[#F0E4D3] py-6 md:py-9"
      >
        <Marquee speed={48} pauseOnHover={false}>
          {marqueeWords.map((word) => (
            <span key={word} className="flex items-center gap-8 pr-8">
              <span className="font-serif text-[clamp(2.75rem,6.5vw,5.5rem)] font-normal italic leading-none tracking-[-0.01em] text-[#5C2E06]">
                {word}
              </span>
              <GondLeafIcon className="h-7 w-7 shrink-0 text-[#5C5E27] md:h-9 md:w-9" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* ============================================================ */}
      {/* 7. Next generation — Gwalior → India → the world                */}
      {/* ============================================================ */}
      <section
        aria-labelledby="next-heading"
        className="relative overflow-hidden bg-[#1d1209] py-20 text-[#F0E4D3] md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_80%_50%,rgba(207,185,154,0.16),transparent_70%)]"
        />
        <div className="relative mx-auto grid w-full max-w-[1720px] gap-10 px-gutter lg:grid-cols-12 lg:items-start lg:gap-x-16">
          {/* Heading + lead (left on desktop) */}
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-1 lg:pr-8">
            <Reveal className="flex flex-col gap-5">
              <span className={`${eyebrow} flex items-center gap-3 text-[#E6D3BA]`}>
                The next generation
              </span>
              <h2
                id="next-heading"
                className="font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.06] tracking-[-0.015em] text-[#FBF7F3] text-balance"
              >
                A Legacy Carried Forward{" "}
                <span className="block italic text-[#E6D3BA] lg:inline">by Generations</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl font-serif text-xl leading-[1.6] text-[#F0E4D3] md:text-[1.55rem]">
                Growing up in a family with such a deep association with Ayurveda, our present
                generation has always been connected to this heritage. However, carrying a legacy
                forward also means finding new ways to give it direction and purpose.
              </p>
            </Reveal>
          </div>

          {/* The three traits as a tidy list, then the rest of the story (right on desktop) */}
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:pt-3">
            <Reveal delay={0.04}>
              <ul className="divide-y divide-[#F0E4D3]/10 border-y border-[#F0E4D3]/10">
                {nextTraits.map((trait) => (
                  <li key={trait.text} className="flex items-center gap-4 py-4">
                    <RosetteSurround
                      size={36}
                      treatment={trait.treatment}
                      color="rgba(230,211,186,0.8)"
                      lineWidth={1.3}
                      className="shrink-0"
                    />
                    <span className="font-serif text-xl text-[#F0E4D3] md:text-2xl">{trait.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl font-sans text-[15px] leading-[1.8] text-[#F0E4D3]/72 md:text-base">
                With a background in engineering and an interest in entrepreneurship, the next
                generation brings a fresh perspective to the family&rsquo;s journey. The vision is
                to take Baba Ayurved Pharmacy beyond its roots in Gwalior, reaching households
                across India and eventually around the world.
              </p>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="max-w-2xl font-sans text-[15px] leading-[1.8] text-[#F0E4D3]/72 md:text-base">
                We want more people to discover the knowledge, history, and values behind our
                family, while creating a future that respects the foundations laid by those before
                us.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. Our promise                                                  */}
      {/* ============================================================ */}
      <section
        aria-labelledby="promise-heading"
        className="relative overflow-hidden bg-[#FAF6F0] py-20 md:py-32"
        style={DOTS}
      >
        <div className="mx-auto w-full max-w-[1720px] px-gutter">
          <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-5 text-center">
            <span className={`${eyebrow} flex items-center gap-3 text-[#8C5E28]`}>
              Our Promise
            </span>
            <h2
              id="promise-heading"
              className="font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.08] tracking-[-0.015em] text-[#2A1808]"
            >
              A privilege and{" "}
              <span className="italic text-[#8C5E28]">a responsibility</span>
            </h2>
            <p className="max-w-xl font-serif text-xl leading-[1.6] text-[#3E240C] md:text-2xl">
              At Baba Ayurved Pharmacy, we see our heritage as both a privilege and a
              responsibility.
            </p>
          </Reveal>

          <ul className="mt-14 grid gap-5 md:mt-20 md:grid-cols-3 md:gap-6">
            {promises.map((promise, i) => (
              <li key={promise.verb}>
                <Reveal delay={i * 0.1} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#DFCDB7] bg-[#FBF7F3] p-8 shadow-[0_30px_60px_-45px_rgba(62,36,12,0.5)] transition-all duration-500 hover:-translate-y-2 hover:border-[#CFB99A] hover:shadow-[0_40px_70px_-35px_rgba(62,36,12,0.55)] md:p-10">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none transition-transform duration-700 ease-out group-hover:rotate-[24deg]"
                    >
                      <RosetteSurround
                        size={88}
                        treatment={promise.treatment}
                        color="#8C5E28"
                        lineWidth={1.2}
                      />
                    </div>
                    <h3 className="mt-7 font-serif text-4xl font-medium text-[#2A1808]">
                      {promise.verb}
                    </h3>
                    <p className={`mt-3 ${body}`}>{promise.text}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="mx-auto mt-20 max-w-4xl text-center md:mt-28">
            <span aria-hidden="true" className="block font-serif text-8xl leading-[0.6] text-[#CFB99A]/70">
              &ldquo;
            </span>
            <blockquote>
              <p className="mt-2 font-serif text-[clamp(1.75rem,3.6vw,3.1rem)] font-medium italic leading-[1.22] tracking-[-0.01em] text-[#2A1808]">
                Because a legacy is not defined only by how long it has existed, but by how
                thoughtfully it is carried forward.
              </p>
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. Closing                                                      */}
      {/* ============================================================ */}
      <section
        aria-label="Closing"
        className="relative isolate overflow-hidden bg-[#120c07] py-24 text-center text-[#F0E4D3] md:py-36"
      >
        <div aria-hidden="true" className="absolute inset-x-0 top-0 text-[#CFB99A]/40">
          <GondPatternBorder className="h-4 w-full" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2"
        >
          <RosetteSurround size={760} treatment="sunray" color="rgba(230,211,186,0.14)" lineWidth={1} spin />
        </div>

        <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center gap-7 px-gutter">
          <Reveal className="flex flex-col items-center gap-7">
            <span className={`${eyebrow} text-[#E6D3BA]`}>Baba Ayurved Pharmacy</span>
            <p className="font-serif text-[clamp(2rem,4.8vw,4.25rem)] font-medium leading-[1.1] tracking-[-0.015em] text-[#FBF7F3]">
              Generations have brought us here.{" "}
              <span className="italic text-[#E6D3BA]">Your trust inspires us to carry it forward.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full bg-[#FBF7F3] px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#1d1209] transition-all duration-300 hover:scale-105 hover:bg-[#E6D3BA]"
            >
              Explore our collection
            </Link>
            <Link
              href="/rituals"
              className="rounded-full border border-[#E6D3BA]/60 px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.18em] text-[#F0E4D3] transition-colors duration-300 hover:border-[#E6D3BA] hover:bg-[#E6D3BA]/10"
            >
              Daily rituals
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
