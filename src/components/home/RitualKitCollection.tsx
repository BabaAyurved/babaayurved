import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";

const kits = [
  { id: "mens-ritual-kit", title: "Men’s ritual kit", photo: "/brand/rituals/mens-ritual-kit.webp", href: null },
  { id: "womens-ritual-kit", title: "Women’s ritual kit", photo: "/brand/rituals/womens-ritual-kit.webp", href: null },
  { id: "gut-health-kit", title: "Gut health ritual kit", photo: "/brand/rituals/gut-health-ritual-kit.webp", href: "/rituals/unhurried-gut-health" },
] as const;

export function RitualKitCollection() {
  return (
    <section id="ritual-kits" aria-labelledby="ritual-kits-heading" className="scroll-mt-24 bg-[#F4EADD] py-8 sm:py-12 lg:py-16">
      <Container width="wide">
        <div className="mx-auto max-w-7xl">
          <h2 id="ritual-kits-heading" className="mb-5 font-serif text-4xl font-medium leading-none tracking-tight text-brand-primary sm:mb-8 sm:text-6xl">
            Our ritual kits
          </h2>
          <ul className="mx-auto grid max-w-sm gap-4 sm:max-w-none sm:grid-cols-3 lg:gap-6">
            {kits.map((kit, index) => (
              <li id={kit.id} key={kit.id} className="min-w-0 scroll-mt-24">
                <Reveal delay={index * 0.07} className="h-full">
                  <article className="relative h-full overflow-hidden rounded-xl bg-brand-cream text-brand-primary">
                    <div className="relative aspect-[4/3] bg-brand-sand">
                      <Image
                        src={kit.photo}
                        alt=""
                        fill
                        sizes="(min-width: 1360px) 411px, (min-width: 640px) 32vw, (min-width: 440px) 384px, 100vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start gap-2 p-4 lg:p-5">
                      <h3 className="font-serif text-2xl font-medium leading-tight sm:min-h-[2lh] lg:text-3xl xl:min-h-0">{kit.title}</h3>
                      {kit.href ? (
                        <Link href={kit.href} aria-label={`Explore the ${kit.title.toLowerCase()}`}
                          className="inline-flex items-center gap-2 font-sans text-sm font-semibold underline underline-offset-4 after:absolute after:inset-0 focus-visible:after:outline-2 focus-visible:after:-outline-offset-4">
                          Explore kit <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                      ) : (
                        <p className="font-sans text-sm">Kit details coming soon</p>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
