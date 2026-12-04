"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/content/products";

export function ProductPurchase({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, closeCart } = useCart();
  const router = useRouter();

  function buyNow() {
    addToCart(product, quantity);
    closeCart();
    router.push("/checkout");
  }

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-3 font-semibold">
        Quantity
        <select value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} className="rounded-lg border border-brand-sand bg-white px-3 py-2">
          {Array.from({ length: 10 }, (_, index) => index + 1).map((value) => (
            <option key={value} value={value}>{value}</option>
          ))}
        </select>
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" onClick={() => addToCart(product, quantity)} className="rounded-xl border border-brand-primary px-5 py-3 font-semibold hover:bg-brand-sand/40">Add to cart</button>
        <button type="button" onClick={buyNow} className="rounded-xl bg-brand-primary px-5 py-3 font-semibold text-brand-ivory hover:bg-brand-primary/90">Buy now</button>
      </div>
    </div>
  );
}
