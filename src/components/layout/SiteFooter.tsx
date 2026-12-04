import Link from "next/link";
import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { BrandLockup } from "@/components/brand/BrandLockup";
import { Container } from "@/components/ui/Container";
import { collectionLinks } from "@/components/layout/nav-data";
import { rituals } from "@/content/rituals";
import { site } from "@/lib/site";
import { FooterNewsletterForm } from "@/components/layout/FooterNewsletterForm";

const linkClass = "inline-flex min-h-9 items-center text-sm leading-snug underline-offset-4 hover:underline lg:min-h-7";

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
    <details className="group min-w-0 border-b border-brand-primary/15 last-of-type:border-b-0 lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 font-sans font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 [&::-webkit-details-marker]:hidden">
          {title}
          <Plus aria-hidden="true" size={17} strokeWidth={1.5} className="shrink-0 motion-safe:transition-transform group-open:rotate-45" />
        </summary>
        <div className="pb-4">{children}</div>
      </details>
      <div className="hidden min-w-0 lg:block">
        <h2 className="mb-4 font-serif text-xl font-medium text-brand-primary">{title}</h2>
        <div className="font-sans text-brand-primary/85">{children}</div>
      </div>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-brand-sand bg-brand-cream pt-5 pb-[calc(5rem+env(safe-area-inset-bottom,0px))] text-brand-primary md:pb-6 lg:pt-10">
      <Container className="max-w-7xl">
        <div className="mb-6 hidden lg:block">
          <BrandLockup layout="horizontal" size="sm" />
        </div>
        <nav aria-label="Footer" className="border-b border-brand-primary/15 lg:grid lg:grid-cols-4 lg:gap-8 lg:pb-8 xl:gap-12">
          <FooterGroup title="Get in touch">
            <a href="mailto:hello@babaayurved.com" className={linkClass}>hello@babaayurved.com</a>
            <p className="text-sm leading-relaxed">Baba Ayurved Pharmacy, Industrial Area, Gwalior, M.P.</p>
          </FooterGroup>
          <FooterGroup title="Shop by category">
            <ul>
              {collectionLinks.map(({ href, label }) => (
                <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>
              ))}
            </ul>
          </FooterGroup>
          <FooterGroup title="About the pharmacy">
            <ul>
              <li><Link href="/about" className={linkClass}>About us</Link></li>
              <li><Link href="/#heritage" className={linkClass}>Family heritage</Link></li>
              <li><Link href="/community" className={linkClass}>Community stories</Link></li>
              <li><Link href="/design-system" className={linkClass}>Design system</Link></li>
              <li><Link href="/brand/contact-sheet.html" className={linkClass}>Brand contact sheet</Link></li>
            </ul>
            <p className="mt-2 text-xs leading-relaxed">Mfg. Lic. No. 25D/23/99. Formulations prepared in accordance with the Ayurvedic Pharmacopoeia of India. No disease cure or treatment claims are made.</p>
          </FooterGroup>
          <FooterGroup title="Rituals & newsletter">
            <ul className="mb-3">
              {rituals.map(({ name, slug }) => (
                <li key={slug}><Link href={`/rituals/${slug}`} className={linkClass}>{name}</Link></li>
              ))}
              <li><Link href="/rituals" className={linkClass}>All rituals</Link></li>
            </ul>
            <p className="mb-2 text-sm font-semibold">Seasonal Ritual Notes</p>
            <FooterNewsletterForm variant="product" />
          </FooterGroup>
        </nav>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-4 lg:justify-end">
          <BrandLockup layout="horizontal" size="sm" className="lg:hidden" />
          <p className="text-xs">&copy; 2026 {site.name} · Pharmacy founded {site.foundedYear}</p>
        </div>
      </Container>
    </footer>
  );
}
