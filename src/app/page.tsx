import { ArtworkSection } from "@/components/home/ArtworkSection";
import { ClosingMoment } from "@/components/home/ClosingMoment";
import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { Heritage } from "@/components/home/Heritage";
import { GutKitHeroBanner } from "@/components/home/GutKitHeroBanner";
import { ProductShelf } from "@/components/home/ProductShelf";
import { Provenance } from "@/components/home/Provenance";
import { Rituals } from "@/components/home/Rituals";

/**
 * Homepage, in the order a first-time visitor decides: who we are (hero, trust strip), what we
 * sell (the shelf, then the one kit), how it is lived (rituals), why to trust us (heritage,
 * provenance, artwork), and the way on (closing). The two selling blocks sit together instead of
 * being split by a teaching section.
 *
 * StaggerTestimonials is left out until real customer stories exist: content/testimonials.ts only
 * holds "awaiting a customer story" placeholders, which read as an unfinished page.
 */
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProductShelf />
      <GutKitHeroBanner />
      <Rituals />
      <Heritage />
      <Provenance />
      <ArtworkSection />
      <ClosingMoment />
    </>
  );
}
