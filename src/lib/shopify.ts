import "server-only";
import { cache } from "react";
import { featuredProducts, type Product } from "@/content/products";

export async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
  buyerIP?: string,
) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;
  if (!domain || !token)
    throw new Error("Shopify storefront configuration missing");
  const response = await fetch(
    `https://${domain}/api/${process.env.SHOPIFY_STOREFRONT_API_VERSION || "2026-10"}/graphql.json`,
    {
      method: "POST",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
      headers: {
        "Content-Type": "application/json",
        "Shopify-Storefront-Private-Token": token,
        ...(buyerIP ? { "Shopify-Storefront-Buyer-IP": buyerIP } : {}),
      },
      body: JSON.stringify({ query, variables }),
    },
  );
  if (!response.ok) throw new Error("Shopify request failed");
  const result = await response.json();
  if (result.errors?.length || !result.data)
    throw new Error("Shopify could not fulfill the request");
  return result.data as T;
}

type Money = { amount: string; currencyCode: string };
export type Variant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: Money;
  compareAtPrice: Money | null;
};
type Listing = {
  collections?: { nodes: { handle: string }[] };
  handle: string;
  title: string;
  description: string;
  featuredImage: { url: string; altText: string | null } | null;
  selectedOrFirstAvailableVariant: Variant | null;
};
export const variantFields =
  "id title availableForSale price { amount currencyCode } compareAtPrice { amount currencyCode }";
export const listingFields =
  "handle title description featuredImage { url altText }";
export function mapProduct(
  p: Omit<Listing, "selectedOrFirstAvailableVariant">,
  v: Variant | null,
): Product {
  const editorial = featuredProducts.find((item) => item.id === p.handle);
  const category = p.collections?.nodes
    .map((c) => c.handle)
    .find(
      (id): id is Product["category"] =>
        id === "single-herbs" ||
        id === "classical-formulations" ||
        id === "pak-avaleh" ||
        id === "oils",
    );
  return {
    sanskritName: "",
    form: "",
    botanicals: [],
    classicalReference: "",
    ritualTiming: "",
    classicalGuidance: "",
    imageSlot: "packagingTins",
    ...editorial,
    category: category ?? editorial?.category ?? "classical-formulations",
    id: p.handle,
    name: p.title,
    description: p.description,
    image: p.featuredImage?.url,
    variantId: v?.id,
    available: Boolean(v?.availableForSale),
    indicativePrice: Number(v?.price.amount ?? 0),
    originalPrice: v?.compareAtPrice
      ? Number(v.compareAtPrice.amount)
      : undefined,
    packSize:
      v && v.title !== "Default Title" ? v.title : (editorial?.packSize ?? ""),
  };
}
export const catalog = cache(async () => {
  const products: Product[] = [];
  let after: string | null = null;
  do {
    const data: {
      products: {
        nodes: Listing[];
        pageInfo: { endCursor: string | null; hasNextPage: boolean };
      };
    } = await storefront(
      `query Catalog($after:String){ products(first:100,after:$after){ nodes { ${listingFields} collections(first:30){nodes{handle}} selectedOrFirstAvailableVariant { ${variantFields} } } pageInfo{endCursor hasNextPage} } }`,
      { after },
    );
    products.push(
      ...data.products.nodes.map((p) =>
        mapProduct(p, p.selectedOrFirstAvailableVariant),
      ),
    );
    after = data.products.pageInfo.hasNextPage
      ? data.products.pageInfo.endCursor
      : null;
  } while (after);
  return products;
});

export const productVariants = cache(async (handle: string) => {
  const options: Variant[] = [];
  let after: string | null = null;
  do {
    const result: {
      product: {
        variants: {
          nodes: Variant[];
          pageInfo: { hasNextPage: boolean; endCursor: string | null };
        };
      } | null;
    } = await storefront(
      `query($handle:String!, $after:String){product(handle:$handle){variants(first:100,after:$after){ nodes { ${variantFields} } pageInfo { hasNextPage endCursor } }}}`,
      { handle, after },
    );
    if (!result.product) break;
    options.push(...result.product.variants.nodes);
    after = result.product.variants.pageInfo.hasNextPage
      ? result.product.variants.pageInfo.endCursor
      : null;
  } while (after);
  return options;
});
