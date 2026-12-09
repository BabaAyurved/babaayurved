"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/content/products";

import type { Variant } from "@/lib/shopify";
export function ProductPurchase({
  product,
  variants,
}: {
  product: Product;
  variants: Variant[];
}) {
  const [variantId, setVariantId] = useState(product.variantId);
  const selected = variants.find((v) => v.id === variantId);
  const item = selected
    ? {
        ...product,
        variantId: selected.id,
        available: selected.availableForSale,
        indicativePrice: Number(selected.price.amount),
      }
    : product;
  const [quantity, setQuantity] = useState(1);
  const { addToCart, closeCart } = useCart();
  const router = useRouter();

  async function buyNow() {
    if (!(await addToCart(item, quantity))) return;
    closeCart();
    router.push("/checkout");
  }

  if (variants.length < 2 && !product.available)
    return (
      <p role="status" className="font-semibold">
        {product.variantId ? "Sold out" : "Currently unavailable"}
      </p>
    );

  return (
    <div className="space-y-4">
      {variants.length > 1 && (
        <label className="flex flex-wrap items-center gap-3">
          Choose an option
          <select
            value={variantId}
            onChange={(e) => setVariantId(e.target.value)}
          >
            {variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.title}
              </option>
            ))}
          </select>
          <strong>₹{item.indicativePrice}</strong>{" "}
          {item.available ? "" : "Sold out"}
        </label>
      )}
      <label className="flex items-center gap-3 font-semibold">
        Quantity
        <select
          value={quantity}
          onChange={(event) => setQuantity(Number(event.target.value))}
          className="rounded-lg border border-brand-sand bg-white px-3 py-2"
        >
          {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          disabled={!item.available}
          type="button"
          onClick={() => addToCart(item, quantity)}
          className="rounded-xl border border-brand-primary px-5 py-3 font-semibold hover:bg-brand-sand/40"
        >
          Add to cart
        </button>
        <button
          disabled={!item.available}
          type="button"
          onClick={buyNow}
          className="rounded-xl bg-brand-primary px-5 py-3 font-semibold text-brand-ivory hover:bg-brand-primary/90"
        >
          Buy now
        </button>
      </div>
    </div>
  );
}
