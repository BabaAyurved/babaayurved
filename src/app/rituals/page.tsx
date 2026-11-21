import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ImageFrame } from "@/components/ui/ImageFrame";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { imageSlots, type ImageSlot } from "@/content/assets";
import { rituals } from "@/content/rituals";

export const metadata: Metadata = {
  title: "Daily Rituals",
  description:
    "Three classical Ayurvedic practices (the Morning, the Evening, and the Rasayana) reframed as collections you can actually live by.",
};

export default function RitualsIndexPage() {
  return (
    <Section spacing="none" className="pt-8 pb-16 md:pt-12 md:pb-24">
      <Container className="flex flex-col gap-10 md:gap-12">
        {/* Editorial masthead: title holds the left field, the copy sits in a
            second column so neither side is left stranded on wide screens. */}
        <header className="flex flex-col gap-8">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-12 lg:items-start">
            <div className="flex flex-col gap-4 lg:col-span-6 xl:col-span-5">
              <Eyebrow>The Art of Everyday Wellness</Eyebrow>
              <Heading as="h1" size="display" className="max-w-[14ch]">
                Make Ayurveda a Part of Your Everyday.
              </Heading>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-6 lg:border-l lg:border-line lg:pl-10 xl:col-span-6 xl:col-start-7">
              <Text className="max-w-measure text-ink sm:text-step">
                Ayurveda is not just something we turn to when we don&rsquo;t feel our best. It is a
                way of living that encourages us to care for ourselves every day.
              </Text>
              <Text muted className="max-w-measure">
                From the food we eat to the routines we follow, small everyday choices can make a
                difference to how we feel. Inspired by the wisdom of classical Ayurvedic texts, we
                are bringing together collections that make it easier to bring these traditional
                practices into modern life.
              </Text>
              <Text muted className="max-w-measure">
                Because taking care of yourself should not be an occasional effort. It should be a
                part of your everyday routine.
              </Text>
            </div>
          </div>

          {/* Index rule: turns the gap above the grid into a deliberate divider. */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-4">
            <Eyebrow as="span">{rituals.length} Collections</Eyebrow>
            <span aria-hidden="true" className="text-tone-muted">
              &middot;
            </span>
            <span className="font-serif text-sm text-tone-muted">
              {rituals.map((ritual) => ritual.name).join("  ·  ")}
            </span>
          </div>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rituals.map((ritual) => {
            const slot = (imageSlots as Record<string, ImageSlot>)[ritual.slug] || imageSlots.hero;
            return (
              <Link
                key={ritual.slug}
                href={`/rituals/${ritual.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-line bg-paper-deep transition-shadow hover:shadow-md"
              >
                <div className="relative aspect-4/5 w-full overflow-hidden bg-paper">
                  <ImageFrame
                    src={slot.src}
                    alt={slot.alt}
                    focal={slot.focal}
                    ratio="4/5"
                    placeholderLabel="Photo pending"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="font-sans text-[12px] font-semibold uppercase tracking-label text-indigo">
                    {ritual.term}
                  </span>
                  <h2 className="mt-0.5 font-serif text-lg font-medium text-ink group-hover:text-indigo">
                    {ritual.name}
                  </h2>
                  <p className="mt-1 line-clamp-3 font-serif text-xs text-tone-muted">
                    {ritual.summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
