import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Heritage } from "@/components/home/Heritage";
import { RitualKitCollection } from "@/components/home/RitualKitCollection";
import { ProductShelf } from "@/components/home/ProductShelf";
import { ProductSpotlight } from "@/components/home/ProductSpotlight";
import { RitualFilms } from "@/components/home/RitualFilms";
import { CollectionGallery } from "@/components/home/CollectionGallery";

/**
 * Place the assurance strip between the hero and the three ritual kits.
 *
 * StaggerTestimonials is left out until real customer stories exist: content/testimonials.ts only
 * holds "awaiting a customer story" placeholders, which read as an unfinished page.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <RitualKitCollection />
      <ProductShelf />
      <Heritage />
      <ProductSpotlight />
      <RitualFilms />
      <CollectionGallery />
    </>
  );
}
