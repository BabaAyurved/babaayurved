"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { imageSlots } from "@/content/assets";
import { GondTreeOfLife, GondLeafIcon, GondPatternBorder } from "@/components/brand/GondArt";

const metadataItems = [
  { label: "OUR LINEAGE", value: "159 Years of Ayurvedic Tradition" },
  { label: "OUR JOURNEY", value: "From Rajasthan to Gwalior" },
  { label: "OUR HERITAGE", value: "Preserved in Handwritten Family Records (Pothis)" },
];

// Each card bullet carries the writer's full line (shown on mobile, where the
// cards stack full-width) and a condensed line for >= sm, where the cards float
// over the photo and long copy overflows.
const ourPrinciples = [
  { lead: "Care before commerce", leadShort: "Care before commerce", text: "Understanding people's needs and recommending formulations with care has always come first.", short: "People's needs come before sales." },
  { lead: "Knowledge passed down through generations", leadShort: "Knowledge passed down", text: "Our family's Ayurvedic wisdom has been preserved in handwritten Pothis and continues to guide our work.", short: "Preserved in our handwritten Pothis." },
  { lead: "Respect for nature", leadShort: "Respect for nature", text: "We value the medicinal plants and botanical resources found in the forests and natural landscapes of Madhya Pradesh.", short: "Botanicals from Madhya Pradesh's forests." },
];

const everyFormulation = [
  { lead: "Thoughtful ingredients", leadShort: "Thoughtful ingredients", text: "We avoid synthetic binders, talc and harsh purgatives in our formulations.", short: "No synthetic binders, talc or harsh purgatives." },
  { lead: "Rooted in classical Ayurveda", leadShort: "Classical Ayurveda", text: "Our formulations are guided by traditional Ayurvedic texts, including the Shastras.", short: "Guided by the classical Shastras." },
  { lead: "Carefully prepared botanicals", leadShort: "Careful preparation", text: "We follow traditional methods of processing and preparing herbs, including hand-milling where appropriate.", short: "Traditional processing, including hand-milling." },
];

const continueToBuildOn = [
  { text: "A family tradition of Ayurvedic practice spanning nearly 159 years.", short: "Nearly 159 years of family practice." },
  { text: "A dedicated manufacturing facility in Gwalior, established in 1999.", short: "A dedicated Gwalior facility since 1999." },
  { text: "A deep connection with Madhya Pradesh's indigenous medicinal plants and botanical heritage.", short: "Rooted in Madhya Pradesh's medicinal plants." },
  { text: "A commitment to keeping traditional Ayurvedic knowledge alive through every generation.", short: "Traditional knowledge kept alive each generation." },
];

export function Heritage() {
  const heritageImage = imageSlots.heritage;

  return (
    <section
      id="heritage"
      aria-labelledby="heritage-heading"
      className="relative overflow-hidden bg-[#FAF6F0] py-16 sm:py-20 md:py-28 border-t border-b border-[#DFCDB7]"
      style={{
        backgroundImage: `radial-gradient(rgba(140, 94, 40, 0.15) 1.5px, transparent 1.5px)`,
        backgroundSize: "24px 24px",
      }}
    >
      <Container width="wide">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column: Lineage Profile & Metadata */}
          <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-6 lg:pr-4">
            
            {/* Pill Tag */}
            <div className="inline-flex w-fit items-center gap-2.5 rounded-full border border-[#DFCDB7] bg-[#FAF5ED] px-1.5 py-1 shadow-xs backdrop-blur-xs">
              <span className="rounded-full bg-[#3E240C] px-3 py-0.5 font-sans text-[13px] font-bold tracking-wider text-[#FAF6F0] uppercase">
                PHOOLCHAND
              </span>
              <span className="pr-3 font-sans text-[13px] font-bold tracking-[0.2em] text-[#8C5E28] uppercase">
                FAMILY LEGACY
              </span>
            </div>

            {/* Main Headline (Split Dark Coffee Sans + Warm Caramel Italic) */}
            <div className="flex flex-col">
              <h2
                id="heritage-heading"
                className="font-sans text-5xl font-black tracking-tight text-[#2A1808] sm:text-6xl md:text-7xl lg:text-[76px] leading-[1.02]"
              >
                Phoolchand
              </h2>
              <span className="font-sans text-5xl italic font-normal tracking-tight text-[#8C5E28] sm:text-6xl md:text-7xl lg:text-[76px] leading-[1.02]">
                Aushdhalaya
              </span>
              <p className="mt-3 font-sans text-base sm:text-lg font-medium text-[#5C2E06]/85">
                A Family Legacy of Ayurveda Since the 1860s
              </p>
            </div>

            {/* Metadata strip: one column on phones, three equal columns with hairline dividers above */}
            <dl className="grid grid-cols-1 divide-y divide-[#DFCDB7] border-y border-[#DFCDB7] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {metadataItems.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5 px-0 py-4 sm:px-5 sm:py-5 sm:first:pl-0 sm:last:pr-0">
                  <dt className="font-sans text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.2em] text-[#8C5E28]">
                    {item.label}
                  </dt>
                  <dd className="font-serif text-lg sm:text-xl font-medium leading-snug text-[#2A1808] text-balance [font-variant-numeric:lining-nums]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Bio Paragraph */}
            <div className="flex flex-col gap-3">
              <p className="max-w-xl font-sans text-base sm:text-lg lg:text-xl font-normal leading-relaxed text-[#5C2E06]/90">
                Nearly 159 years ago, our family made its way from Rajasthan to Gwalior, carrying with it a deep knowledge of traditional healing and Ayurveda.
              </p>
              <p className="max-w-xl font-sans text-sm sm:text-base font-normal leading-relaxed text-[#5C2E06]/80">
                Our ancestors practised as Hakims around Maharaj Bada, one of Gwalior&rsquo;s oldest marketplaces. In those days, Ayurvedic medicines were prepared by the practitioners themselves. Our family followed the same tradition, carefully preparing herbal powders (churnas), syrups and tablets by hand.
              </p>
              <p className="max-w-xl font-sans text-sm sm:text-base font-normal leading-relaxed text-[#5C2E06]/80">
                The knowledge behind these formulations was passed down through generations and preserved in handwritten family records known as <em className="font-serif italic text-brand-primary">Pothis</em>. These records continue to remind us of where we come from and the responsibility we carry forward.
              </p>
              <p className="max-w-xl font-sans text-sm sm:text-base font-normal leading-relaxed text-[#5C2E06]/80">
                In 1999, our father took this legacy a step further by establishing a dedicated, state-approved manufacturing facility in Gwalior under <strong className="font-semibold text-brand-primary">Manufacturing Licence No. 25D/23/99</strong>. The aim was simple: to carry forward the formulations and practices our family had trusted for generations, while making them available to more people.
              </p>
              <p className="max-w-xl font-sans text-sm sm:text-base font-normal leading-relaxed text-[#5C2E06]/80">
                Today, Baba Ayurveda continues to follow the same principles that shaped our family&rsquo;s journey: respect for traditional knowledge, care in every formulation and a commitment to preserving the purity of Ayurveda.
              </p>
            </div>

            {/* Gond Art Heritage Callout */}
            <div className="flex items-center gap-3 pt-2">
              <GondLeafIcon className="h-5 w-5 text-brand-leaf-green shrink-0" />
              <p className="font-sans text-xs tracking-wide text-[#8C5E28]">
                Deeply rooted in Madhya Pradesh &middot; Guided by classical Shastras and indigenous forest terroir
              </p>
            </div>

          </div>

          {/* Right Column: Laboratory Compounding Imagery + Overlapping Cards */}
          <div className="relative mx-auto w-full max-w-lg lg:col-span-6 lg:max-w-none">
            
            {/* Background Gond Tree Watermark */}
            <div className="absolute -right-16 -top-16 opacity-10 pointer-events-none text-brand-primary hidden sm:block">
              <GondTreeOfLife className="w-80 h-80" />
            </div>

            {/* Main Photo Frame */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[460px] overflow-hidden rounded-[32px] border border-[#DFCDB7] bg-[#FAF5ED] shadow-xl">
              <Image
                src={heritageImage.src || "/brand/heritage/vaidya-research.jpg"}
                alt={heritageImage.alt}
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 460px, 100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Floating Card 1: Top Left (Living Principles) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-left-4 sm:top-6 lg:-left-10 lg:top-8 z-20 w-full sm:w-64 lg:w-72 rounded-2xl border border-[#DFCDB7] bg-[#FAF5ED]/95 p-4.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:scale-[1.02]">
              <h3 className="font-sans text-[15px] font-bold text-[#2A1808]">
                Our Principles Have Remained the Same
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2 font-sans text-xs sm:text-[14px] text-[#5C2E06]/85">
                {ourPrinciples.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5C5E27]" />
                    <span className="sm:hidden">
                      <strong className="font-semibold text-[#2A1808]">{item.lead}:</strong> {item.text}
                    </span>
                    <span className="hidden sm:inline">
                      <strong className="font-semibold text-[#2A1808]">{item.leadShort}:</strong> {item.short}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating Card 2: Middle Right (Zero Compromise / Authentic Standard) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-right-4 sm:top-[34%] lg:-right-8 lg:top-[36%] z-20 w-full sm:w-64 lg:w-72 rounded-2xl border border-[#DFCDB7] bg-[#FAF5ED]/95 p-4.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:scale-[1.02]">
              <h3 className="font-sans text-[15px] font-bold text-[#2A1808]">
                What Goes Into Every Formulation
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2 font-sans text-xs sm:text-[14px] text-[#5C2E06]/85">
                {everyFormulation.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5C5E27]" />
                    <span className="sm:hidden">
                      <strong className="font-semibold text-[#2A1808]">{item.lead}:</strong> {item.text}
                    </span>
                    <span className="hidden sm:inline">
                      <strong className="font-semibold text-[#2A1808]">{item.leadShort}:</strong> {item.short}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating Card 3: Bottom Left (Apothecary Espresso & Warm Ivory Card) */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-left-4 sm:bottom-6 lg:-left-10 lg:bottom-8 z-20 w-full sm:w-72 lg:w-80 rounded-2xl bg-[#3E240C] p-5 text-[#FAF6F0] shadow-2xl shadow-[#3E240C]/25 border border-[#5C2E06] transition-transform duration-300 hover:scale-[1.02]">
              <h3 className="font-sans text-[15px] font-bold text-[#FAF6F0]">
                What We Continue to Build On
              </h3>
              <ul className="mt-2.5 flex flex-col gap-2 font-sans text-xs sm:text-[14px] text-[#F0E4D3]/90">
                {continueToBuildOn.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#5C5E27]" />
                    <span className="sm:hidden">{item.text}</span>
                    <span className="hidden sm:inline">{item.short}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}

