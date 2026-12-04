import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProducts } from "@/content/products";
import { Container } from "@/components/ui/Container";

const spotlights = [
  { id: "amalaki-rasayana", image: "amalaki-product-card.jpg", title: "Amalaki" },
  { id: "ashwagandha-churna", image: "ashwagandha-product-card.jpg", title: "Ashwagandha" },
  { id: "brahmi-churna", image: "brahmi-product-card.jpg", title: "Brahmi" },
  { id: "shilajit-resin", image: "shilajit-product-card.jpg", title: "Shilajit" },
];

export function ProductSpotlight() {

  return (
    <section id="product-spotlight" aria-labelledby="spotlight-heading" className="bg-[#FAF6F0] py-12 sm:py-16">
      <Container width="wide">
        <div className="mx-auto max-w-6xl">
          <h2 id="spotlight-heading" className="mb-6 text-center font-serif text-4xl font-medium text-brand-primary sm:mb-8 sm:text-5xl">
            Products in the spotlight
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {spotlights.map(({ id, image, title }) => {
              const product = featuredProducts.find((item) => item.id === id);
              if (!product) return null;
              return (
                <li key={id}>
                  <Link href={`/products/${product.id}`} aria-label={`View ${product.name}`}
                    className="group relative isolate flex aspect-[3/5] w-full items-end overflow-hidden rounded-xl bg-[#30271C] p-3 text-left text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary sm:p-5">
                    <Image src={`/brand/products/${image}`} alt="" fill sizes="(min-width: 768px) 25vw, 48vw"
                      className="-z-20 object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    <span aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                    <span className="flex w-full items-end justify-between gap-1">
                      <span className="font-serif text-[clamp(1.1rem,4vw,2rem)] leading-tight">{title}</span>
                      <ArrowUpRight aria-hidden="true" className="mb-1 size-4 shrink-0" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
