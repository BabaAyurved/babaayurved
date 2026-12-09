import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Clock3, Leaf, Package } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FooterNewsletterForm } from "@/components/layout/FooterNewsletterForm";
import { ModernProductCard } from "@/components/shop/ModernProductCard";
import { ProductPurchase } from "@/components/shop/ProductPurchase";
import { ProductReviews } from "@/components/shop/ProductReviews";
import { imageSlots } from "@/content/assets";
import { catalog, productVariants } from "@/lib/shopify";
import { Suspense } from "react";
import { featuredProducts, productCategories } from "@/content/products";

type ProductPageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return featuredProducts.map(({ id }) => ({ id }));
}

async function getProduct(params: ProductPageProps["params"]) {
  const { id } = await params;
  const product = (await catalog()).find((item) => item.id === id) ?? featuredProducts.find((item) => item.id === id);
  if (!product) notFound();
  return product;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = await getProduct(params);
  return { title: product.name, description: product.description };
}

export default function ProductPage(props: ProductPageProps) {
  return <Suspense fallback={<p className="p-8">Loading product…</p>}><ProductContent {...props} /></Suspense>;
}

async function ProductContent({ params }: ProductPageProps) {
  const product = await getProduct(params);
  const variants = product.variantId ? await productVariants(product.id) : [];
  const slot = imageSlots[product.imageSlot];
  const category = productCategories.find(({ id }) => id === product.category);
  const otherProducts = (await catalog()).filter(({ id }) => id !== product.id);
  const related = [
    ...otherProducts.filter(({ category }) => category === product.category),
    ...otherProducts.filter(({ category }) => category !== product.category),
  ].slice(0, 4);

  return (
    <div className="bg-[#FAF6F0] text-brand-primary">
      <Container className="max-w-7xl py-8 sm:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-x-2 text-sm">
          <Link href="/shop#catalog-grid" className="underline underline-offset-4">Shop</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{product.name}</span>
        </nav>
        <div className="grid items-start gap-6 md:grid-cols-2 md:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-brand-sand bg-brand-cream">
            {slot.src ? (
              <Image src={product.image || slot.src!} alt={slot.alt} fill sizes="(min-width: 1280px) 600px, (min-width: 768px) 48vw, 100vw" className="object-cover object-center" />
            ) : <p className="grid h-full place-items-center">Photograph pending</p>}
          </div>
          <div className="space-y-4 rounded-2xl border border-brand-sand bg-white p-5 sm:p-8">
            {category && <Link href={`/shop?category=${category.id}#catalog-grid`} className="text-sm underline underline-offset-4">{category.label}</Link>}
            <h1 className="font-serif text-4xl leading-tight sm:text-5xl">{product.name}</h1>
            <p lang="sa" className="font-hindi text-lg">{product.sanskritName}</p>
            <p>{product.packSize} · {product.form}</p>
            {variants.length < 2 && <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold">₹{product.indicativePrice}</span>
              {product.originalPrice && <del className="text-brand-primary/70">₹{product.originalPrice}</del>}
            </div>}
            <p className="leading-relaxed">{product.description}</p>
            <ProductPurchase key={product.id} product={product} variants={variants} />
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm underline-offset-4">
              <a href="#product-details" className="underline">Product details</a>
              <a href="#reviews" className="underline">Product reviews</a>
            </div>
          </div>
        </div>
        <section id="product-details" aria-labelledby="product-details-heading" className="mt-10 scroll-mt-24 border-t border-brand-sand py-8 sm:mt-14 sm:py-12">
          <h2 id="product-details-heading" className="mb-5 font-serif text-3xl sm:mb-7 sm:text-4xl">Product details</h2>
          <div className="grid gap-4 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-6">
            <div className="rounded-2xl border border-brand-sand bg-white px-5 py-6 sm:p-8">
              <h3 className="flex items-center gap-3 font-serif text-2xl"><Leaf size={20} aria-hidden="true" /> Ingredients</h3>
              <ul className="mt-4 flex flex-wrap gap-2" role="list">
                {product.botanicals.map((ingredient) => (
                  <li key={ingredient} className="rounded-lg bg-brand-cream px-3 py-1.5 font-sans text-sm leading-relaxed">{ingredient}</li>
                ))}
              </ul>
              <div className="mt-6 border-t border-brand-sand pt-5">
                <h3 className="font-serif text-2xl">Traditional use</h3>
                <p className="mt-2 max-w-prose font-sans leading-relaxed">{product.classicalGuidance}</p>
              </div>
            </div>
            <dl className="divide-y divide-brand-sand rounded-2xl bg-brand-cream px-5 py-2 font-sans sm:px-7">
              <div className="py-4">
                <dt className="flex items-center gap-3 font-semibold"><Package size={18} aria-hidden="true" /> Preparation and pack</dt>
                <dd className="mt-1 pl-[30px] leading-relaxed">{product.form}<br />{product.packSize}</dd>
              </div>
              <div className="py-4">
                <dt className="flex items-center gap-3 font-semibold"><Clock3 size={18} aria-hidden="true" /> Ritual timing</dt>
                <dd className="mt-1 pl-[30px] leading-relaxed">{product.ritualTiming}</dd>
              </div>
              <div className="py-4">
                <dt className="flex items-center gap-3 font-semibold"><BookOpen size={18} aria-hidden="true" /> Classical reference</dt>
                <dd className="mt-1 pl-[30px] leading-relaxed">{product.classicalReference}</dd>
              </div>
            </dl>
          </div>
        </section>
        <ProductReviews key={product.id} productId={product.id} />
        <section aria-labelledby="product-newsletter-heading" className="mb-10 rounded-2xl border border-brand-sand bg-brand-cream px-5 py-10 text-center sm:mb-14 sm:px-8 sm:py-14">
          <h2 id="product-newsletter-heading" className="font-serif text-3xl sm:text-4xl">Baba Ayurved Newsletter</h2>
          <p className="mb-5 mt-2">Seasonal ritual notes and news from the pharmacy.</p>
          <FooterNewsletterForm variant="product" />
        </section>
        <section aria-labelledby="related-products-heading" className="border-t border-brand-sand pt-10 sm:pt-14">
          <h2 id="related-products-heading" className="mb-5 font-serif text-3xl sm:text-4xl">Similar products</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => <ModernProductCard key={item.id} product={item} />)}
          </div>
        </section>
      </Container>
    </div>
  );
}
