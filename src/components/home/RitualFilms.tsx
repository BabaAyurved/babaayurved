"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { ScrollRow } from "@/components/ui/ScrollRow";

const productPhotos = [
  { title: "Triphala", src: "/brand/products/triphala-bottle.jpg" },
  { title: "Ashwagandha", src: "/brand/products/ashwagandha-pack.jpg" },
  { title: "Brahmi", src: "/brand/products/brahmi-bottle.jpg" },
  { title: "Shilajit", src: "/brand/products/shilajit-tub.jpg" },
];

const cardClassName = "w-[clamp(12rem,68vw,17rem)] shrink-0 snap-start sm:w-[clamp(15rem,28vw,19.5rem)]";
const mediaClassName = "aspect-[9/16] w-full overflow-hidden rounded-xl";

export function RitualFilms() {
  return (
    <section id="ritual-films" aria-labelledby="films-heading" className="scroll-mt-24 border-t border-brand-sand bg-brand-cream py-10 sm:py-16">
      <Container width="wide">
        <div className="mx-auto max-w-[90rem]">
          <h2 id="films-heading" className="mb-5 font-serif text-4xl font-medium text-brand-primary sm:mb-8 sm:text-5xl">
            Baba in motion
          </h2>
          <ScrollRow edgeFade={false} tabIndex={0} aria-labelledby="films-heading" className="gap-3 pb-3 sm:gap-4">
            {productPhotos.map(({ title, src }) => (
              <li key={src} className={cardClassName}>
                <figure>
                  <div className={`${mediaClassName} relative bg-white`}>
                    <Image
                      src={src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) clamp(240px, 28vw, 312px), clamp(192px, 68vw, 272px)"
                      className="object-contain"
                    />
                  </div>
                  <figcaption className="mt-2 font-serif text-xl text-brand-primary">{title}</figcaption>
                </figure>
              </li>
            ))}
            <li className={cardClassName}>
              <figure>
                <video
                  autoPlay
                  loop
                  muted
                  playsInline
                  poster="/brand/heritage/apothecary-counter.webp"
                  aria-label="At the apothecary"
                  className={`${mediaClassName} block bg-[#35291E] object-cover`}
                >
                  <source src="/videos/apothecary.mp4" type="video/mp4" />
                </video>
                <figcaption className="mt-2 font-serif text-xl text-brand-primary">At the apothecary</figcaption>
              </figure>
            </li>
          </ScrollRow>
        </div>
      </Container>
    </section>
  );
}
