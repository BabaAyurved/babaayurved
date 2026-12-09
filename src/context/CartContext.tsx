"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Product } from "@/content/products";

export type CartItem = { lineId: string; product: Product; quantity: number };
type Snapshot = { items: CartItem[]; subtotal: number; totalCount: number };
const empty: Snapshot = { items: [], subtotal: 0, totalCount: 0 };

function useShopCart() {
  const [cart, setCart] = useState(empty);
  const [products, setProducts] = useState<Product[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<
    "loading" | "ready" | "error"
  >("loading");
  const [isOpen, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const pending = useRef(false);
  const revision = useRef(0);
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal, cache: "no-store" as const };
    fetch("/api/catalog", options)
      .then(async (r) => {
        if (!r.ok) throw new Error();
        setProducts(await r.json());
        setCatalogStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setCatalogStatus("error");
      });
    const refresh = async () => {
      const version = revision.current;
      try {
        const r = await fetch("/api/cart", options);
        if (!r.ok) throw new Error();
        const data = await r.json();
        if (!pending.current && revision.current === version) setCart(data);
      } catch {
        if (!controller.signal.aborted)
          setMessage("Your cart could not be loaded. Refresh to try again.");
      }
    };
    void refresh();
    window.addEventListener("focus", refresh);
    return () => {
      controller.abort();
      window.removeEventListener("focus", refresh);
    };
  }, []);
  async function change(body: Record<string, unknown>) {
    if (pending.current) return false;
    pending.current = true;
    revision.current++;
    setBusy(true);
    setOpen(true);
    setMessage("");
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not update cart.");
      setCart(data);
      setMessage(data.message ?? "");
      return !data.message;
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Could not update cart.",
      );
      return false;
    } finally {
      pending.current = false;
      setBusy(false);
      revision.current++;
    }
  }
  async function addToCart(product: Product, quantity = 1) {
    const live = product.variantId
      ? product
      : products.find((item) => item.id === product.id);
    if (!live?.available) {
      setOpen(true);
      setMessage(
        live
          ? "This product is sold out."
          : "This product is currently unavailable.",
      );
      return false;
    }
    return change({ action: "add", variantId: live.variantId, quantity });
  }
  const closeCart = useCallback(() => setOpen(false), []);
  return {
    ...cart,
    products,
    catalogStatus,
    isOpen,
    busy,
    message,
    closeCart,
    openCart: () => setOpen(true),
    addToCart,
    removeFromCart: (lineId: string) =>
      change({ action: "set", lineId, quantity: 0 }),
    updateQuantity: (lineId: string, quantity: number) =>
      change({ action: "set", lineId, quantity }),
  };
}
const Context = createContext<ReturnType<typeof useShopCart> | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const value = useShopCart();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useCart() {
  const ctx = useContext(Context);
  if (!ctx) throw new Error("Cart provider missing");
  return ctx;
}
