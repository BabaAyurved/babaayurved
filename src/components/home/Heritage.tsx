import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { imageSlots } from "@/content/assets";

export function Heritage() {
  const heritageImage = imageSlots.heritage;

  return (
    <section
      id="heritage"
      aria-labelledby="heritage-heading"
      className="border-y border-[#DFCDB7] bg-[#FAF6F0] py-10 sm:py-14 lg:py-16"
      style={{
        backgroundImage: "radial-gradient(rgba(140, 94, 40, 0.12) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <Container width="wide">
        <div className="mx-auto grid max-w-5xl items-center gap-6 md:grid-cols-2 md:gap-12">
          <div>
            <h2
              id="heritage-heading"
              className="font-serif text-4xl leading-tight text-[#2A1808] sm:text-5xl"
            >
              Our Gwalior roots
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-primary sm:text-base">
              Baba carries forward the Ayurvedic practice of our family&rsquo;s
              Phoolchand Aushdhalaya.
            </p>
            <Button href="/about" variant="text" className="mt-3">Read our story</Button>
          </div>

          <div className="relative aspect-[2/1] overflow-hidden rounded-3xl border border-[#DFCDB7] bg-[#FAF5ED] md:aspect-[16/10]">
            <Image
              src={heritageImage.src || "/brand/heritage/apothecary-counter.webp"}
              alt={heritageImage.alt}
              fill
              className="object-cover"
              sizes="(min-width: 1100px) 490px, (min-width: 768px) 45vw, 90vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
