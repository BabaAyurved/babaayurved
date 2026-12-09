"use client";

import { useState, useSyncExternalStore } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, ShoppingBag, Heart, ChevronDown } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SiteMenu } from "@/components/layout/SiteMenu";
import { collectionLinks } from "@/components/layout/nav-data";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/** How far the homepage must scroll before the hero's own bar is gone and this header takes over. */
const HOME_REVEAL_AFTER_PX = 100;

function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

/**
 * Global SiteHeader matching the sleek dark floating glassmorphic navbar UI/UX
 * (Reversed BrandLogo, floating pill navigation, circular user & cart buttons).
 *
 * On every page except the homepage it is a sticky bar. On the homepage the hero hosts the
 * same navbar over its image, so this header stays out of sight until the visitor scrolls
 * past that bar, then slides in and stays: the menu and cart are reachable for the whole page.
 */
export function SiteHeader() {
  const {data: session} = useSession();
  const firstName = session?.user?.name?.split(" ")[0];
  const pathname = usePathname();
  const { totalCount, openCart } = useCart();
  const { totalCount: wishlistCount } = useWishlist();
  const [isCollectionOpen, setIsCollectionOpen] = useState(false);

  const isHome = pathname === "/";
  const scrolledPastHeroBar = useSyncExternalStore(
    subscribeToScroll,
    () => window.scrollY > HOME_REVEAL_AFTER_PX,
    () => false,
  );
  const hidden = isHome && !scrolledPastHeroBar;

  return (
    <header
      // `inert` keeps the off-screen copy out of the tab order while the hero's own bar is showing.
      inert={hidden}
      className={cn(
        "z-50 w-full border-b border-white/10 bg-[#0A0D11]/95 px-6 py-4 md:px-12 backdrop-blur-xl text-white shadow-2xl",
        isHome
          ? "fixed inset-x-0 top-0 transition-[transform,opacity] duration-300 ease-out"
          : "sticky top-0",
        hidden && "pointer-events-none -translate-y-full opacity-0",
      )}
    >
      <div className="relative mx-auto flex max-w-7xl items-center justify-between">
        {/* Brand Wordmark & Authentic Logo (Top-Left) */}
        <Link
          href="/"
          aria-label={`${site.name}, home`}
          className="flex items-center hover:opacity-85 transition-opacity"
        >
          <BrandLogo
            variant="primary"
            tone="reversed"
            size="sm"
            className="h-8 md:h-10 w-auto"
            priority
            alt="Baba Ayurved Pharmacy"
          />
        </Link>

        {/* About Us: centred in the bar on mobile only (the pill nav covers lg+). Plain tracked caps. */}
        <Link
          href="/about"
          aria-current={pathname === "/about" ? "page" : undefined}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap py-2 pl-[0.28em] font-sans text-[11px] font-semibold uppercase tracking-[0.28em] transition-colors hover:text-white md:hidden ${pathname === "/about" ? "text-white" : "text-white/75"}`}
        >
          About Us
        </Link>

        {/* Center Floating Pill Menu */}
        <nav
          aria-label="Site navigation"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            borderColor: "rgba(255, 255, 255, 0.12)"
          }}
          className="hidden lg:flex items-center gap-1 rounded-full border p-1.5 backdrop-blur-xl shadow-2xl"
        >
          <Link
            href="/"
            className="rounded-full px-5 py-2 font-sans text-xs font-semibold text-white/93 hover:text-white hover:bg-white/10 transition-colors"
          >
            Home
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsCollectionOpen(!isCollectionOpen)}
              style={{ color: "rgba(255, 255, 255, 0.85)" }}
              className="flex items-center gap-1.5 rounded-full px-4 py-2 font-sans text-xs font-semibold hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Collection</span>
              <ChevronDown className="h-3.5 w-3.5 opacity-60" />
            </button>

            {isCollectionOpen && (
              <div
                style={{ backgroundColor: "rgba(18, 22, 30, 0.98)", borderColor: "rgba(255, 255, 255, 0.15)" }}
                className="absolute left-0 top-full mt-2 w-52 rounded-2xl border p-2 backdrop-blur-2xl shadow-2xl z-40"
                onMouseLeave={() => setIsCollectionOpen(false)}
              >
                {collectionLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsCollectionOpen(false)}
                    style={{ color: "rgba(255, 255, 255, 0.85)" }}
                    className="block rounded-xl px-3 py-2 font-sans text-xs hover:bg-white/10 hover:text-white"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/rituals"
            style={{ color: "rgba(255, 255, 255, 0.85)" }}
            className="rounded-full px-4 py-2 font-sans text-xs font-semibold hover:text-white hover:bg-white/10 transition-colors"
          >
            Rituals
          </Link>

          <Link
            href="/about"
            style={{ color: "rgba(255, 255, 255, 0.85)" }}
            className="rounded-full px-4 py-2 font-sans text-xs font-semibold hover:text-white hover:bg-white/10 transition-colors"
          >
            About Us
          </Link>

          <Link
            href="/community"
            style={{ color: "rgba(255, 255, 255, 0.85)" }}
            className="rounded-full px-4 py-2 font-sans text-xs font-semibold hover:text-white hover:bg-white/10 transition-colors"
          >
            Community
          </Link>
        </nav>

        {/* Right Action Icons (Account, Wishlist & Bag) */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/account"
            style={{ backgroundColor: "#FFFFFF", color: "#0A0D11" }}
            className="hidden h-10 min-w-10 gap-2 px-3 items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95 shadow-md md:flex"
            aria-label="Account profile"
          >
            <User className="h-4 w-4" />{firstName && <span>Hi, {firstName}</span>}
          </Link>

          <Link
            href="/wishlist"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderColor: "rgba(255, 255, 255, 0.2)",
              color: "#FFFFFF",
            }}
            className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105 active:scale-95 shadow-md"
            aria-label={`Open wishlist (${wishlistCount} items)`}
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span
                style={{ backgroundColor: "#FFFFFF", color: "#0A0D11" }}
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full font-sans text-[12px] font-bold shadow-md"
              >
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart hidden below md — the bottom dock already covers it on mobile */}
          <button
            type="button"
            onClick={openCart}
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              borderColor: "rgba(255, 255, 255, 0.2)",
              color: "#FFFFFF"
            }}
            className="relative hidden h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105 active:scale-95 shadow-md cursor-pointer md:flex"
            aria-label={`Open shopping cart (${totalCount} items)`}
          >
            <ShoppingBag className="h-4 w-4" />
            {totalCount > 0 && (
              <span
                style={{ backgroundColor: "#FFFFFF", color: "#0A0D11" }}
                className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full font-sans text-[12px] font-bold shadow-md"
              >
                {totalCount}
              </span>
            )}
          </button>

          {/* Phones and tablets: the pill menu above only shows from lg up. */}
          <SiteMenu />
        </div>
      </div>
    </header>
  );
}
