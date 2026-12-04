import Image from "next/image";
import { RosetteSurround, type Treatment } from "@/components/brand/RosetteSurround";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const motifs = [
  {
    treatment: "sunray",
    name: "Sunray Dots",
    inspiration: "The warmth of the morning sun.",
    product: "Triphala Rasayana",
    image: "/brand/products/triphala-bottle-cutout.png",
  },
  {
    treatment: "halfmoon",
    name: "Half-Moon Ring",
    inspiration: "The stillness of the evening.",
    product: "Ashwagandha Churna",
    image: "/brand/products/ashwagandha-pack-cutout.png",
  },
  {
    treatment: "rays",
    name: "Radiating Lines",
    inspiration: "The rhythm of changing seasons.",
    product: "Shuddha Shilajit Rasayana",
    image: "/brand/products/shilajit-tub-cutout.png",
  },
] as const satisfies readonly {
  treatment: Treatment;
  name: string;
  inspiration: string;
  product: string;
  image: string;
}[];

export function ArtworkSection() {
  return (
    <section
      id="artwork"
      aria-labelledby="artwork-heading"
      className="scroll-mt-24 border-y border-[#E6D3BA] bg-[#FAF6F0] py-12 sm:py-16"
    >
      <span id="provenance-ledger" className="sr-only" aria-hidden="true" />
      <Container width="wide">
        <div className="mx-auto max-w-5xl">
          <h2
            id="artwork-heading"
            className="font-serif text-4xl leading-tight text-[#2A1808] sm:text-5xl"
          >
            The motifs behind our packaging
          </h2>
          <ul className="mt-6 grid list-none gap-3 p-0 sm:grid-cols-3 sm:gap-4">
            {motifs.map((motif) => (
              <li
                key={motif.treatment}
                className="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] overflow-hidden rounded-2xl border border-[#E6D3BA] bg-[#FFFDF9] sm:grid-cols-1"
              >
                <div className="relative grid min-h-28 place-items-center overflow-hidden bg-[#F0E4D3] text-[#8A6220] sm:min-h-48">
                  <RosetteSurround
                    size={152}
                    treatment={motif.treatment}
                    className="pointer-events-none absolute left-0 top-0 h-auto w-full max-w-40 opacity-35 sm:left-[12%]"
                  />
                  <div className="relative h-24 w-4/5 sm:h-40 sm:w-2/3">
                    <Image
                      src={motif.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 28vw, (max-width: 1100px) 22vw, 215px"
                      className="object-contain drop-shadow-md"
                    />
                  </div>
                </div>
                <div className="self-center p-3 sm:self-start sm:p-5">
                  <h3 className="font-serif text-xl font-semibold leading-tight text-[#2A1808] sm:text-2xl">
                    {motif.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C2E06] sm:text-sm">
                    {motif.inspiration}
                  </p>
                  <p className="mt-2 text-xs font-semibold leading-snug text-[#5C5E27]">
                    {motif.product}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Button href="/products" className="rounded-full">Shop products</Button>
            <p className="max-w-md text-xs leading-relaxed text-[#5C2E06]">
              When we commission Gond artwork, we credit the artist, village and GI licence.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
