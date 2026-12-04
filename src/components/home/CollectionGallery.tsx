import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const collections = [
  { title: "Single Herbs", href: "/shop?category=single-herbs#catalog-grid", image: "/brand/packaging/packaging-amber-jars.webp", position: "50% 50%" },
  { title: "Medicated Oils", href: "/shop?category=oils#catalog-grid", image: "/brand/hero-baba-taila-dropper-vertical.jpg", position: "50% 55%" },
  { title: "Classical Formulations", href: "/shop?category=classical-formulations#catalog-grid", image: "/brand/hero-baba-triphala-tin-vertical.jpg", position: "50% 55%" },
  { title: "Avaleh & Rasayana", href: "/shop?category=pak-avaleh#catalog-grid", image: "/brand/products/shilajit-product-card.jpg", position: "50% 50%" },
  { title: "Ritual Kits", href: "#ritual-kits", image: "/brand/hero-baba-carton-pouch-vertical.jpg", position: "50% 60%" },
  { title: "All Preparations", href: "/shop#catalog-grid", image: "/brand/hero-baba-multi-product-vertical.jpg", position: "50% 55%" },
];

export function CollectionGallery() {
  return (
    <section id="shop-by-collection" aria-labelledby="collection-gallery-heading" className="border-t border-brand-sand bg-[#FAF6F0] py-12 sm:py-20">
      <Container width="wide">
        <div className="mx-auto max-w-6xl">
          <h2 id="collection-gallery-heading" className="mb-7 font-serif text-4xl font-medium leading-tight text-brand-primary sm:mb-10 sm:text-5xl">
            Shop by collection
          </h2>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-6 md:grid-cols-3 md:gap-x-6 md:gap-y-8">
            {collections.map(({ title, href, image, position }) => (
              <li key={href} className="min-w-0">
                <Link href={href} className="group block h-full overflow-hidden rounded-xl bg-brand-cream ring-1 ring-brand-sand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary">
                  <div className="relative aspect-square overflow-hidden bg-brand-sand">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 368px, (min-width: 768px) 31vw, 46vw"
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                      style={{ objectPosition: position }}
                    />
                  </div>
                  <span className="block border-t border-brand-sand px-3 py-3 font-serif text-xl leading-tight text-brand-primary group-hover:underline group-hover:underline-offset-4 sm:px-5 sm:py-4 sm:text-2xl">
                    {title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
