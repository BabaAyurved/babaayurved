export type NavLink = { label: string; href: string };

/**
 * Entries of the "Collection" menu. Each one opens the catalogue grid with that filter
 * already applied (ProductCatalog reads `?category=`), so the four entries no longer all
 * land on the same unfiltered page. The ids match `productCategories` in content/products.ts.
 */
export const collectionLinks: readonly NavLink[] = [
  { label: "All Classical Formulations", href: "/shop#catalog-grid" },
  { label: "Single Herbs (Churna)", href: "/shop?category=single-herbs#catalog-grid" },
  { label: "Medicated Oils (Taila)", href: "/shop?category=oils#catalog-grid" },
  { label: "Avaleh & Rasayana", href: "/shop?category=pak-avaleh#catalog-grid" },
];

/** Top-level pages, in the same order as the desktop pill menu (the Collection menu sits after Home). */
export const siteLinks = {
  home: { label: "Home", href: "/" },
  shop: { label: "Collection", href: "/shop#catalog-grid" },
  rituals: { label: "Rituals", href: "/rituals" },
  about: { label: "About Us", href: "/about" },
  community: { label: "Community", href: "/community" },
  wishlist: { label: "Wishlist", href: "/wishlist" },
  account: { label: "Account", href: "/account" },
} as const satisfies Record<string, NavLink>;
