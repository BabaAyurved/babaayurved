"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Checkout() {
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    async function checkout() {
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          signal: controller.signal,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "checkout" }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        if (!controller.signal.aborted) window.location.replace(data.url);
      } catch (err) {
        if (!controller.signal.aborted)
          setError(
            err instanceof Error ? err.message : "Checkout is unavailable.",
          );
      }
    }
    void checkout();
    return () => controller.abort();
  }, []);
  return (
    <main className="mx-auto max-w-lg px-6 py-20">
      <h1 className="font-serif text-3xl">Checkout</h1>
      <p role="status" className="my-4">
        {error || "Opening secure Shopify checkout…"}
      </p>
      {error && (
        <Link className="underline" href="/shop">
          Return to shop
        </Link>
      )}
    </main>
  );
}
