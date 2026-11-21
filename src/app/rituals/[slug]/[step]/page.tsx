import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { RosetteSurround, type Treatment } from "@/components/brand/RosetteSurround";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { ritualBySlug, type Ritual } from "@/content/rituals";
import {
  allStepParams,
  getStep,
  ritualSteps,
  stepHref,
  stepModes,
  type RitualStep,
} from "@/content/ritual-steps";

type Params = Promise<{ slug: string; step: string }>;

const DOTS = {
  backgroundImage: "radial-gradient(rgba(140, 94, 40, 0.15) 1.5px, transparent 1.5px)",
  backgroundSize: "24px 24px",
} as const;

const label = "font-sans text-[11px] font-semibold uppercase tracking-[0.28em]";

export function generateStaticParams() {
  return allStepParams();
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug, step } = await params;
  const found = getStep(slug, step);
  const ritual = ritualBySlug(slug);
  if (!found || !ritual) return {};
  return {
    title: `${found.step.practice} | ${ritual.name}`,
    description: `${found.step.term}, from ${ritual.term}. ${found.step.actionGuidance}`,
  };
}

/**
 * One page per ritual step. Every real step is listed in generateStaticParams, so `params`
 * is awaited here, outside Suspense (the Cache Components guidance for that case). That also
 * lets an unknown URL return a genuine 404 status rather than a streamed "not found" page.
 */
export default async function RitualStepPage({ params }: { params: Params }) {
  const { slug, step } = await params;
  const found = getStep(slug, step);
  const ritual = ritualBySlug(slug);
  if (!found || !ritual) notFound();
  return <StepContent found={found} ritual={ritual} />;
}

function StepContent({
  found,
  ritual,
}: {
  found: NonNullable<ReturnType<typeof getStep>>;
  ritual: Ritual;
}) {
  const { mode, step, steps, prev, next } = found;

  // Where "next" leads when this is the last step: the first step of the next ritual of the day.
  const modeIndex = stepModes.indexOf(mode);
  const nextMode = stepModes[(modeIndex + 1) % stepModes.length];
  const nextRitual = ritualBySlug(nextMode);
  const nextModeFirst = ritualSteps[nextMode][0];

  const prevCard = prev
    ? { kicker: "Previous step", title: prev.practice, href: stepHref(mode, prev.id) }
    : { kicker: "The whole ritual", title: ritual.name, href: `/rituals/${mode}` };
  const nextCard = next
    ? { kicker: "Next step", title: next.practice, href: stepHref(mode, next.id) }
    : {
        kicker: `Continue to ${nextRitual?.name ?? "the next ritual"}`,
        title: nextModeFirst.practice,
        href: stepHref(nextMode, nextModeFirst.id),
      };

  return (
    <>
      {/* ------------------------------------------------------------ */}
      {/* Hero: what it is, how to do it, and the Devanagari plate       */}
      {/* ------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-[#FAF6F0]" style={DOTS} aria-labelledby="step-heading">
        <Container
          width="wide"
          className="grid gap-12 pb-16 pt-8 md:pb-24 md:pt-12 lg:grid-cols-12 lg:items-center lg:gap-16"
        >
          <div className="flex flex-col gap-7 lg:col-span-7">
            <nav aria-label="Breadcrumb">
              <ol className={`${label} flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[#8C5E28]`}>
                <li>
                  <Link href="/rituals" className="transition-colors hover:text-[#2A1808]">
                    Rituals
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#CFB99A]">
                  &rsaquo;
                </li>
                <li>
                  <Link href={`/rituals/${mode}`} className="transition-colors hover:text-[#2A1808]">
                    {ritual.name}
                  </Link>
                </li>
              </ol>
            </nav>

            <Reveal className="flex flex-col gap-4">
              <span className={`${label} text-[#8C5E28]`}>
                {ritual.term} &middot; {step.tag}
              </span>
              <h1
                id="step-heading"
                className="font-serif text-[clamp(2.4rem,5.2vw,4.6rem)] font-medium leading-[1.04] tracking-[-0.015em] text-[#2A1808] text-balance"
              >
                {step.practice}
              </h1>
              <p className="font-serif text-xl italic text-[#8C5E28] md:text-2xl">{step.term}</p>
            </Reveal>

            <Reveal delay={0.08} className="flex max-w-2xl flex-col gap-3">
              <span className={`${label} text-[#5C2E06]/70`}>How to practice</span>
              <p className="border-l-2 border-[#CFB99A] pl-5 font-serif text-[1.45rem] leading-[1.5] text-[#3E240C] md:text-[1.7rem]">
                {step.actionGuidance}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <dl className="grid gap-x-8 gap-y-6 border-t border-[#DFCDB7] pt-7 sm:grid-cols-3">
                <Fact term="When" detail={step.timing} />
                <Fact term="You will need" detail={step.vesselOrTool} />
                <Fact term="From the texts" detail={step.classicalText} italic />
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.05} className="lg:col-span-5">
            <Plate step={step} treatment={ritual.treatment} caption={ritual.term} />
          </Reveal>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* The whole ritual, with your place in it                        */}
      {/* ------------------------------------------------------------ */}
      <section className="bg-[#F0E4D3] py-16 md:py-24" aria-labelledby="ritual-steps-heading">
        <Container width="wide" className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-3 lg:col-span-4">
            <span className={`${label} text-[#8C5E28]`}>{ritual.term}</span>
            <h2
              id="ritual-steps-heading"
              className="font-serif text-[clamp(1.9rem,3.4vw,3rem)] font-medium leading-[1.08] tracking-[-0.01em] text-[#2A1808] text-balance"
            >
              {ritual.name}, <span className="italic text-[#8C5E28]">step by step</span>
            </h2>
            <p className="max-w-xs font-sans text-[15px] leading-[1.8] text-[#5C2E06]/80">
              {ritual.summary}
            </p>
          </Reveal>

          <ol className="flex flex-col lg:col-span-8">
            {steps.map((item) => {
              const current = item.id === step.id;
              return (
                <li key={item.id} className="border-t border-[#CFB99A]/70 last:border-b">
                  {current ? (
                    <div
                      aria-current="step"
                      className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-[#FAF6F0] px-4 py-5 sm:px-6"
                    >
                      <StepRow item={item} />
                      <span className={`${label} ml-auto text-[#5C2E06]`}>You are here</span>
                    </div>
                  ) : (
                    <Link
                      href={stepHref(mode, item.id)}
                      className="group flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-5 transition-colors hover:bg-[#FAF6F0]/70 sm:px-6"
                    >
                      <StepRow item={item} />
                      <ArrowRight
                        aria-hidden="true"
                        className="ml-auto size-5 text-[#8C5E28] transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ------------------------------------------------------------ */}
      {/* Previous / next                                                 */}
      {/* ------------------------------------------------------------ */}
      <section className="bg-[#FAF6F0] pb-32 pt-14 md:pb-28 md:pt-20" aria-label="Move through the ritual">
        <Container width="wide" className="flex flex-col gap-8">
          <div className="grid gap-4 md:grid-cols-2 md:gap-6">
            <NavCard {...prevCard} direction="prev" />
            <NavCard {...nextCard} direction="next" dark />
          </div>
          <p className="text-center">
            <Link
              href="/#rituals"
              className={`${label} text-[#8C5E28] underline-offset-[0.5em] transition-colors hover:text-[#2A1808] hover:underline`}
            >
              Back to all rituals
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}

function Fact({ term, detail, italic = false }: { term: string; detail: string; italic?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className={`${label} text-[#5C2E06]/70`}>{term}</dt>
      <dd className={`font-serif text-lg leading-snug text-[#2A1808] text-balance ${italic ? "italic" : ""}`}>{detail}</dd>
    </div>
  );
}

function StepRow({ item }: { item: RitualStep }) {
  return (
    <>
      <span className="flex min-w-0 flex-1 basis-56 flex-col gap-1">
        <span className="font-serif text-xl text-[#2A1808] md:text-2xl">{item.practice}</span>
        <span lang="hi" className="font-hindi text-base text-[#5C5E27]">
          {item.sanskrit}
        </span>
      </span>
      <span className="basis-44 font-sans text-sm text-[#5C2E06]/75">{item.timing}</span>
    </>
  );
}

/** The step's Devanagari name, large, in an arch: the page's image, made from the brand. */
function Plate({ step, treatment, caption }: { step: RitualStep; treatment: Treatment; caption: string }) {
  return (
    <div className="relative mx-auto w-full max-w-[26rem]">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full rounded-b-[28px] border border-[#CFB99A]/70"
      />
      <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-6 overflow-hidden rounded-t-full rounded-b-[28px] bg-[#2A1808] px-8 pt-[16%] text-center shadow-[0_40px_80px_-40px_rgba(42,24,8,0.6)]">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2">
          <RosetteSurround size={440} treatment={treatment} color="rgba(230,211,186,0.16)" lineWidth={1} spin />
        </div>

        <p
          lang="hi"
          className="relative font-hindi text-[clamp(2.6rem,6.4vw,4.2rem)] leading-[1.3] text-[#F0E4D3] text-balance"
        >
          {step.sanskrit}
        </p>
        <span className={`${label} relative text-[#E6D3BA]`}>{step.term}</span>
        <span className={`${label} absolute bottom-8 text-[#CFB99A]/60`}>{caption}</span>
      </div>
    </div>
  );
}

function NavCard({
  kicker,
  title,
  href,
  direction,
  dark = false,
}: {
  kicker: string;
  title: string;
  href: string;
  direction: "prev" | "next";
  dark?: boolean;
}) {
  const Arrow = direction === "prev" ? ArrowLeft : ArrowRight;
  return (
    <Link
      href={href}
      className={`group flex items-center gap-5 rounded-[24px] border p-6 transition-all duration-300 hover:-translate-y-1 md:p-8 ${
        direction === "next" ? "flex-row-reverse text-right" : ""
      } ${
        dark
          ? "border-[#2A1808] bg-[#2A1808] text-[#F0E4D3] hover:bg-[#1d1209]"
          : "border-[#DFCDB7] bg-[#FBF7F3] text-[#2A1808] hover:border-[#CFB99A]"
      }`}
    >
      <Arrow
        aria-hidden="true"
        className={`size-6 shrink-0 transition-transform duration-300 ${
          direction === "prev" ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"
        } ${dark ? "text-[#E6D3BA]" : "text-[#8C5E28]"}`}
      />
      <span className="flex min-w-0 flex-1 flex-col gap-1.5">
        <span className={`${label} ${dark ? "text-[#E6D3BA]" : "text-[#8C5E28]"}`}>{kicker}</span>
        <span className="font-serif text-2xl leading-tight md:text-[1.7rem]">{title}</span>
      </span>
    </Link>
  );
}
