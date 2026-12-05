"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Menu, Minus, Plus, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { collectionLinks, siteLinks } from "@/components/layout/nav-data";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/cn";

const FOCUSABLE = "a[href], button:not([disabled])";
const EASE = [0.22, 0.61, 0.36, 1] as const;

const subscribeNone = () => () => {};

const primary = [
  { label: "Track your order", href: "/account/orders" },
  { label: "Shop all", href: siteLinks.shop.href },
  { label: "Best sellers", href: "/shop?category=best-sellers#catalog-grid" },
  siteLinks.rituals,
  siteLinks.about,
  siteLinks.community,
  siteLinks.home,
] as const;

const rowClass = "flex min-h-12 w-full items-center gap-3 px-4 py-3 text-left font-sans text-sm font-medium leading-snug hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-offset-[-2px] sm:px-6 sm:text-base";

/**
 * Full-screen menu for phones and tablets (hidden from lg up, where the pill menu shows).
 * It exists because the homepage header used to carry no menu at all below lg, and the phone
 * bottom dock has no Rituals or Community entry.
 *
 * Behaviour: focus moves to the Close button on open and returns to the toggle on Escape;
 * Tab stays inside the sheet; page scroll is locked; it closes on Escape, on choosing a
 * link, on any route change, and when the window grows to the desktop layout.
 *
 * The sheet is portaled to <body>: the headers carry `backdrop-filter`, which would
 * otherwise become the containing block of a `position: fixed` child and shrink it to
 * the header's box.
 */
export function SiteMenu({ className }: { className?: string }) {
  const pathname = usePathname();
  const { totalCount: wishlistCount } = useWishlist();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  // `document` only exists in the browser; this flag stays false while hydrating.
  const isClient = useSyncExternalStore(subscribeNone, () => true, () => false);

  // The menu is open only on the page it was opened from, so any route change closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const collectionId = `${panelId}-collection`;
  if (openedOn !== null && openedOn !== pathname) setOpenedOn(null);
  const open = openedOn !== null;

  const close = useCallback((returnFocus: boolean) => {
    setOpenedOn(null);
    if (returnFocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close(true);
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      const stops = Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []);
      if (stops.length === 0) return;
      const first = stops[0];
      const last = stops[stops.length - 1];
      const active = document.activeElement;
      const outside = !panel?.contains(active);

      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (query.matches) setOpenedOn(null);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const isActive = (href: string) => pathname === href.split("#")[0];

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => {
          setCollectionOpen(false);
          setOpenedOn(pathname);
        }}
        className={cn(
          "flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white shadow-md backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20 active:scale-95 sm:h-10 sm:w-10 lg:hidden",
          className,
        )}
      >
        <Menu className="h-4 w-4" />
      </button>

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                key="site-menu"
                ref={panelRef}
                id={panelId}
                role="dialog"
                aria-modal="true"
                aria-label="Site menu"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="fixed inset-0 z-[960] flex flex-col overflow-y-auto overscroll-contain bg-[#FAF6F0] text-brand-primary"
              >
                <div className="sticky top-0 z-10 flex min-h-14 shrink-0 items-center justify-between border-b border-brand-sand bg-brand-cream px-4 sm:px-6">
                  <span className="font-sans text-base font-semibold">Menu</span>
                  <Link href={siteLinks.home.href} onClick={() => close(false)} aria-label="Baba Ayurved Pharmacy, home">
                    <BrandLogo variant="primary" size="sm" className="h-7 w-auto" alt="Baba Ayurved Pharmacy" />
                  </Link>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => close(true)}
                    aria-label="Close menu"
                    className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-brand-sand/60 focus-visible:outline-2"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Primary" className="pb-[env(safe-area-inset-bottom,0px)]">
                  <ul className="divide-y divide-brand-sand border-b border-brand-sand bg-brand-off-white">
                    <li>
                      <button type="button" className={`${rowClass} justify-between`} aria-expanded={collectionOpen} aria-controls={collectionId} onClick={() => setCollectionOpen((current) => !current)}>
                        Shop by category
                        {collectionOpen ? <Minus aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
                      </button>
                      <ul id={collectionId} hidden={!collectionOpen} className="border-t border-brand-sand bg-brand-cream/55 py-1">
                        {collectionOpen && collectionLinks.slice(1).map((link) => (
                          <li key={link.href}>
                            <Link href={link.href} onClick={() => close(false)} className="flex min-h-11 items-center py-2 pl-8 pr-4 text-sm hover:underline sm:pl-10">{link.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                    {primary.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onClick={() => close(false)}
                          aria-current={isActive(link.href) ? "page" : undefined}
                          className={rowClass}
                        >
                          {link.label}
                        </Link>

                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 grid grid-cols-2 divide-x divide-brand-sand border-y border-brand-sand bg-brand-off-white">
                    <Link
                      href={siteLinks.wishlist.href}
                      onClick={() => close(false)}
                      className={rowClass}
                    >
                      {siteLinks.wishlist.label}
                      {wishlistCount > 0 ? ` (${wishlistCount})` : ""}
                    </Link>
                    <Link
                      href={siteLinks.account.href}
                      onClick={() => close(false)}
                      className={rowClass}
                    >
                      {siteLinks.account.label}
                    </Link>
                  </div>

                </nav>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
