"use client";

import { accountFont } from "@/lib/fonts";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Heart, LogOut, Mail, MapPin, Package, UserRound } from "lucide-react";

type Order = {
  id: string;
  name: string;
  processedAt: string;
  statusPageUrl: string | null;
  totalPrice: { amount: string; currencyCode: string };
};

type Customer = {
  firstName: string | null;
  lastName: string | null;
  emailAddress: { emailAddress: string } | null;
  orders: { nodes: Order[]; pageInfo: { hasNextPage: boolean; endCursor: string | null } };
};

const dateFormatter = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" });
const accountActions = [
  { href: "/account/addresses", label: "Profile and addresses", detail: "Manage your contact details and delivery addresses", icon: MapPin },
  { href: "/wishlist", label: "Wishlist", detail: "Browse your saved products", icon: Heart },
  { href: "mailto:hello@babaayurved.com", label: "Contact us", detail: "Email us for help with your account or order", icon: Mail },
];

const sampleCustomer: Customer = {
  firstName: "Guest",
  lastName: null,
  emailAddress: { emailAddress: "guest@example.com" },
  orders: {
    nodes: [{
      id: "sample-order",
      name: "Sample order #1001",
      processedAt: "2026-12-01T12:00:00Z",
      statusPageUrl: null,
      totalPrice: { amount: "220.00", currencyCode: "INR" },
    }],
    pageInfo: { hasNextPage: false, endCursor: null },
  },
};

export function CustomerDashboard({ orders = false, preview = false }: { orders?: boolean; preview?: boolean }) {
  const [customer, setCustomer] = useState<Customer | null>(preview ? sampleCustomer : null);
  const [request, setRequest] = useState<{ cursor?: string }>({});
  const [loadError, setLoadError] = useState(false);
  const [loading, setLoading] = useState(!preview);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState(false);

  useEffect(() => {
    if (preview) return;
    const controller = new AbortController();
    const cursor = request.cursor;

    async function load() {
      try {
        const query = cursor ? "?" + new URLSearchParams({ after: cursor }) : "";
        const response = await fetch("/api/customer" + query, { cache: "no-store", signal: controller.signal });
        if (response.status === 401) {
          window.location.replace(orders ? "/login?orders=1" : "/login");
          return;
        }
        if (!response.ok) throw new Error("Account request failed");

        const data: Customer = await response.json();
        if (controller.signal.aborted) return;
        setCustomer((previous) => {
          if (!cursor || !previous) return data;
          const merged = new Map([...previous.orders.nodes, ...data.orders.nodes].map((order) => [order.id, order]));
          return { ...data, orders: { ...data.orders, nodes: Array.from(merged.values()) } };
        });
      } catch {
        if (!controller.signal.aborted) setLoadError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    void load();
    return () => controller.abort();
  }, [orders, preview, request]);

  function loadOrders(cursor?: string) {
    setLoading(true);
    setLoadError(false);
    setRequest({ cursor });
  }

  async function logout() {
    setSigningOut(true);
    setSignOutError(false);

    try {
      const response = await fetch("/api/customer/logout", { method: "POST" });
      if (!response.ok) throw new Error("Sign-out request failed");
      const { url } = await response.json();
      await signOut({ redirect: false });
      window.location.replace(url);
    } catch {
      setSignOutError(true);
      setSigningOut(false);
    }
  }

  const firstName = customer?.firstName?.trim();
  const entries = customer?.orders.nodes ?? [];
  const visibleOrders = orders ? entries : entries.slice(0, 3);
  const nextCursor = customer?.orders.pageInfo.hasNextPage ? customer.orders.pageInfo.endCursor : null;
  const overviewHref = preview ? "/account/preview" : "/account";
  const ordersHref = `${overviewHref}/orders`;

  return (
    <section className={`${accountFont.className} bg-brand-off-white px-5 pb-16 pt-8 text-body text-brand-primary sm:px-10 sm:py-14 lg:px-16`}>
      <div className="mx-auto max-w-6xl">
        {preview && <p className="mb-5 text-base font-semibold">Local preview · Sample account and order</p>}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-brand-sand pb-6 sm:pb-8">
          <div className="min-w-0">
            <h1 className="text-[2rem] font-semibold leading-tight tracking-tight sm:text-5xl">
              {orders ? "My orders" : firstName ? `Hi, ${firstName}` : "My account"}
            </h1>
            {!orders && customer?.emailAddress && (
              <p className="mt-2 break-all text-base">{customer.emailAddress.emailAddress}</p>
            )}
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-base font-semibold underline-offset-4 hover:underline">
            Continue shopping <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </header>

        <nav aria-label="Customer account" className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base font-semibold">
          <Link href={overviewHref} aria-current={orders ? undefined : "page"} className="py-2 aria-[current=page]:underline underline-offset-8 hover:underline">
            Overview
          </Link>
          <Link href={ordersHref} aria-current={orders ? "page" : undefined} className="py-2 aria-[current=page]:underline underline-offset-8 hover:underline">
            Orders
          </Link>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-10">
          <section aria-labelledby="orders-heading" className="min-w-0 rounded-2xl border border-brand-sand bg-white px-5 py-6 sm:px-8 sm:py-8">
            <div className="flex items-center justify-between gap-4">
              <h2 id="orders-heading" className="text-[1.75rem] font-semibold leading-tight sm:text-4xl">{orders ? "Order history" : "Recent orders"}</h2>
              {!orders && entries.length > 0 && (
                <Link href={ordersHref} className="inline-flex shrink-0 items-center gap-1 text-base font-semibold underline-offset-4 hover:underline">
                  All orders <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>

            {loadError && (
              <p role="alert" className="mt-5 text-base">
                Orders could not be loaded.{" "}
                <button className="font-semibold underline" onClick={() => loadOrders(request.cursor)}>Try again</button>
              </p>
            )}
            {loading && <p role="status" className="mt-5 text-base">{customer ? "Loading more orders…" : "Loading your account…"}</p>}
            {customer && entries.length === 0 && (
              <div className="mt-5 flex flex-col items-center rounded-xl bg-brand-cream/55 px-4 py-9 text-center sm:py-12">
                <span className="grid size-12 place-items-center rounded-full bg-white"><Package size={23} aria-hidden="true" /></span>
                <p className="mt-4 text-xl font-semibold leading-snug sm:text-2xl">You haven’t placed an order yet.</p>
                <p className="mt-2 text-base">Orders placed with this email will appear here.</p>
                <Link href="/shop" className="mt-5 rounded-full bg-brand-primary px-5 py-2.5 text-base font-semibold text-white hover:bg-brand-primary/90">
                  Explore the store
                </Link>
              </div>
            )}
            {visibleOrders.length > 0 && (
              <ul className="mt-3 divide-y divide-brand-sand">
                {visibleOrders.map((order) => (
                  <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                    <div>
                      <p className="font-semibold">{order.name}</p>
                      <time dateTime={order.processedAt} className="mt-1 block text-base">{dateFormatter.format(new Date(order.processedAt))}</time>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                      <strong className="text-base">{new Intl.NumberFormat("en-IN", {
                        style: "currency", currency: order.totalPrice.currencyCode,
                      }).format(Number(order.totalPrice.amount))}</strong>
                      {order.statusPageUrl && (
                        <a href={order.statusPageUrl} aria-label={`View order ${order.name}`} className="inline-flex items-center gap-1 text-base underline underline-offset-4">
                          View order <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {orders && nextCursor && !loadError && (
              <button disabled={loading} onClick={() => loadOrders(nextCursor)} className="mt-4 inline-flex items-center gap-2 rounded-full border border-brand-primary px-4 py-2 text-base font-semibold disabled:opacity-60">
                Load more orders <ArrowDownRight size={15} aria-hidden="true" />
              </button>
            )}
          </section>

          <aside aria-labelledby="account-links-heading" className="self-start rounded-2xl bg-brand-cream px-5 py-6 sm:px-6">
            <h2 id="account-links-heading" className="flex items-center gap-2 text-xl font-semibold leading-snug sm:text-2xl">
              <UserRound size={19} aria-hidden="true" /> Account settings
            </h2>
            <ul className="mt-3 divide-y divide-brand-sand">
              {accountActions.filter(({ href }) => !preview || href !== "/account/addresses").map(({ href, label, detail, icon: Icon }) => (
                <li key={label}>
                  <a href={href} className="group flex items-start gap-3 py-4">
                    <Icon size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="block text-base font-semibold underline-offset-4 group-hover:underline">{label}</span>
                      <span className="mt-1 block text-[15px] leading-relaxed">{detail}</span>
                    </span>
                    <ArrowUpRight size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            {customer && !preview && (
              <button onClick={logout} disabled={signingOut} className="mt-3 inline-flex items-center gap-2 text-base font-semibold underline-offset-4 hover:underline disabled:opacity-60">
                <LogOut size={16} aria-hidden="true" /> {signingOut ? "Signing out…" : "Sign out"}
              </button>
            )}
            {signOutError && <p role="alert" className="mt-3 text-base">Sign-out could not finish. Please try again.</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
