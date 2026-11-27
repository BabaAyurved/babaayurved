"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ChevronRight, Heart, Menu, User, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { collectionLinks, siteLinks } from "@/components/layout/nav-data";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/cn";

const FOCUSABLE = "a[href], button:not([disabled])";
const EASE = [0.22, 0.61, 0.36, 1] as const;

const subscribeNone = () => () => {};

/** Pages in the order they appear in the desktop pill menu; "Collection" gets its sub-list. */
const primary = [
  siteLinks.home,
  siteLinks.shop,
  siteLinks.rituals,
  siteLinks.about,
  siteLinks.community,
] as const;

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

  const isActive = (href: string) => {
    const path = href.split(/[?#]/)[0];
    return path === "/" ? pathname === "/" : pathname.startsWith(path);
  };

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpenedOn(pathname)}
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
                className="fixed inset-0 z-[960] flex flex-col overflow-y-auto overscroll-contain bg-[#0A0D11] text-white"
              >
                {/* soft warm glow so the sheet reads as brand, not a flat black slab */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_70%_100%_at_50%_0%,rgba(140,94,40,0.22),transparent)]"
                />

                <div className="relative flex items-center justify-between px-6 py-4 md:px-12">
                  <Link href={siteLinks.home.href} onClick={() => close(false)} aria-label="Baba Ayurved Pharmacy, home">
                    <BrandLogo
                      variant="primary"
                      tone="reversed"
                      size="sm"
                      className="h-8 w-auto md:h-10"
                      alt="Baba Ayurved Pharmacy"
                    />
                  </Link>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => close(true)}
                    aria-label="Close menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all hover:bg-white/20 active:scale-95"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <nav aria-label="Primary" className="relative flex flex-1 flex-col px-6 pb-10 pt-4 md:px-12">
                  <ul className="flex flex-col">
                    {primary.map((link, i) => (
                      <m.li
                        key={link.label}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.06 + i * 0.05 }}
                        className="border-b border-[#CFB99A]/20"
                      >
                        <Link
                          href={link.href}
                          onClick={() => close(false)}
                          aria-current={isActive(link.href) ? "page" : undefined}
                          className={cn(
                            "flex min-h-16 items-center justify-between font-serif text-[2rem] leading-none transition-colors hover:text-[#E6D3BA] md:text-[2.4rem]",
                            isActive(link.href) ? "text-[#E6D3BA]" : "text-[#F0E4D3]",
                          )}
                        >
                          {link.label}
                          <ChevronRight aria-hidden="true" className="h-5 w-5 text-[#CFB99A]/70" />
                        </Link>

                        {link.href === siteLinks.shop.href && (
                          <ul className="-mt-1 mb-4 flex flex-wrap gap-2">
                            {collectionLinks.map((sub) => (
                              <li key={sub.href}>
                                <Link
                                  href={sub.href}
                                  onClick={() => close(false)}
                                  className="inline-flex min-h-10 items-center rounded-full border border-[#CFB99A]/30 px-4 font-sans text-[12px] font-semibold tracking-wide text-[#E6D3BA] transition-colors hover:border-[#E6D3BA] hover:bg-white/5"
                                >
                                  {sub.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </m.li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      href={siteLinks.wishlist.href}
                      onClick={() => close(false)}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/20 px-6 font-sans text-sm font-semibold text-[#F0E4D3] transition-colors hover:bg-white/10"
                    >
                      <Heart aria-hidden="true" className="h-4 w-4" />
                      {siteLinks.wishlist.label}
                      {wishlistCount > 0 ? ` (${wishlistCount})` : ""}
                    </Link>
                    <Link
                      href={siteLinks.account.href}
                      onClick={() => close(false)}
                      className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-white/20 px-6 font-sans text-sm font-semibold text-[#F0E4D3] transition-colors hover:bg-white/10"
                    >
                      <User aria-hidden="true" className="h-4 w-4" />
                      {siteLinks.account.label}
                    </Link>
                  </div>

                  <p className="mt-auto pt-12 font-sans text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-[#CFB99A]/80">
                    Rooted in Tradition. Made with Care. Guided by Nature.
                  </p>
                </nav>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
