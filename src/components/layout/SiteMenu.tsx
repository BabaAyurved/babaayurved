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

const rowClass = "inline-flex min-h-11 items-center gap-3 py-1 text-left font-serif text-xl leading-snug hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-2xl";
const utilityClass = "inline-flex min-h-11 items-center font-sans text-sm font-medium underline-offset-4 hover:underline";

/**
 * Side drawer for phones and tablets (hidden from lg up, where the pill menu shows).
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
                className="fixed inset-0 z-[960]"
              >
                <div aria-hidden="true" onClick={() => close(true)} className="absolute inset-0 bg-[#21170e]/55" />
                <m.div
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.28, ease: EASE }}
                  className="relative h-full w-[calc(100%-2.5rem)] max-w-sm overflow-y-auto overscroll-contain bg-[#FAF6F0] text-brand-primary shadow-xl"
                >
                  <div className="sticky top-0 z-10 flex min-h-16 items-center justify-between border-b border-brand-sand bg-[#FAF6F0] px-5 sm:px-7">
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

                  <nav aria-label="Primary" className="px-5 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom,0px))] sm:px-7">
                    <ul>
                      <li>
                        <button type="button" className={rowClass} aria-expanded={collectionOpen} aria-controls={collectionId} onClick={() => setCollectionOpen((current) => !current)}>
                          Shop by category
                          {collectionOpen ? <Minus aria-hidden="true" size={17} /> : <Plus aria-hidden="true" size={17} />}
                        </button>
                        <ul id={collectionId} hidden={!collectionOpen} className="mb-2 ml-1 border-l border-brand-sand pl-4">
                          {collectionOpen && collectionLinks.slice(1).map((link) => (
                            <li key={link.href}>
                              <Link href={link.href} onClick={() => close(false)} className={utilityClass}>{link.label}</Link>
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

                    <div className="mt-4 flex flex-wrap gap-x-6 border-t border-brand-sand pt-2">
                      <Link
                        href={siteLinks.wishlist.href}
                        onClick={() => close(false)}
                        className={utilityClass}
                      >
                        {siteLinks.wishlist.label}
                        {wishlistCount > 0 ? ` (${wishlistCount})` : ""}
                      </Link>
                      <Link
                        href={siteLinks.account.href}
                        onClick={() => close(false)}
                        className={utilityClass}
                      >
                        {siteLinks.account.label}
                      </Link>
                    </div>

                    <div className="mt-3 border-t border-brand-sand pt-4">
                      <p className="font-serif text-lg">Need help?</p>
                      <a href="mailto:hello@babaayurved.com" className={`${utilityClass} break-all`}>hello@babaayurved.com</a>
                    </div>
                  </nav>
                </m.div>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
