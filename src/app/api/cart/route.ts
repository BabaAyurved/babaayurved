import { NextRequest, NextResponse } from "next/server";
import {
  storefront,
  listingFields,
  variantFields,
  mapProduct,
  type Variant,
} from "@/lib/shopify";
const cookie = "baba_shopify_cart";
const fields = `id checkoutUrl totalQuantity cost { subtotalAmount { amount } } lines(first:250){ nodes { id quantity merchandise { ... on ProductVariant { ${variantFields} product { ${listingFields} } } } } }`;
type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: { amount: string } };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      merchandise: Variant & { product: Parameters<typeof mapProduct>[0] };
    }[];
  };
};
type Result = {
  cart: Cart | null;
  userErrors: { message: string }[];
  warnings: { message: string }[];
};
function reply(cart: Cart | null, message?: string) {
  const response = NextResponse.json(
    {
      items:
        cart?.lines.nodes
          .filter((l) => l.quantity > 0)
          .map((l) => ({
            lineId: l.id,
            quantity: l.quantity,
            product: mapProduct(l.merchandise.product, l.merchandise),
          })) ?? [],
      subtotal: Number(cart?.cost.subtotalAmount.amount ?? 0),
      totalCount: cart?.totalQuantity ?? 0,
      message,
    },
    { headers: { "Cache-Control": "private, no-store" } },
  );
  if (cart)
    response.cookies.set(cookie, cart.id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 86400 * 10,
    });
  else response.cookies.delete(cookie);
  return response;
}
async function current(req: NextRequest) {
  const id = req.cookies.get(cookie)?.value;
  if (!id) return null;
  return (
    await storefront<{ cart: Cart | null }>(
      `query($id:ID!){cart(id:$id){${fields}}}`,
      { id },
      ip(req),
    )
  ).cart;
}
function ip(req: NextRequest) {
  return process.env.VERCEL
    ? req.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim()
    : undefined;
}
function fail(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}
export async function GET(req: NextRequest) {
  try {
    return reply(await current(req));
  } catch {
    return fail("Could not load your cart.", 502);
  }
}
export async function POST(req: NextRequest) {
  if (
    req.headers.get("origin") !==
      `${req.nextUrl.protocol}//${req.headers.get("host")}` ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return fail("Invalid cart request.", 403);
  try {
    const { action, variantId, lineId, quantity } = await req.json();
    const cart = await current(req);
    if (action === "checkout")
      return cart?.totalQuantity
        ? NextResponse.json({ url: cart.checkoutUrl })
        : fail("Your cart is empty.", 409);
    if (!Number.isInteger(quantity) || quantity < 0 || quantity > 999)
      return fail("Invalid quantity.");
    const payload = `cart { ${fields} } userErrors { message } warnings { message }`;
    let mutation: string, variables: Record<string, unknown>;
    if (
      action === "add" &&
      quantity > 0 &&
      typeof variantId === "string" &&
      /^gid:\/\/shopify\/ProductVariant\/\d+$/.test(variantId)
    ) {
      const lines = [{ merchandiseId: variantId, quantity }];
      mutation = cart
        ? `mutation($id:ID!,$lines:[CartLineInput!]!){ result:cartLinesAdd(cartId:$id,lines:$lines){${payload}} }`
        : `mutation($lines:[CartLineInput!]!){ result:cartCreate(input:{lines:$lines}){${payload}} }`;
      variables = cart ? { id: cart.id, lines } : { lines };
    } else if (
      action === "set" &&
      cart &&
      cart.lines.nodes.some((l) => l.id === lineId)
    ) {
      mutation = quantity
        ? `mutation($id:ID!,$lines:[CartLineUpdateInput!]!){result:cartLinesUpdate(cartId:$id,lines:$lines){${payload}}}`
        : `mutation($id:ID!,$line:ID!){result:cartLinesRemove(cartId:$id,lineIds:[$line]){${payload}}}`;
      variables = quantity
        ? { id: cart.id, lines: [{ id: lineId, quantity }] }
        : { id: cart.id, line: lineId };
    } else return fail("This item is unavailable.", 409);
    const { result } = await storefront<{ result: Result }>(
      mutation,
      variables,
      ip(req),
    );
    if (result.userErrors.length || !result.cart)
      return fail(result.userErrors[0]?.message ?? "Cart update failed.", 409);
    return reply(result.cart, result.warnings[0]?.message);
  } catch {
    return fail(
      "Shopify could not update your cart. Refresh and try again.",
      502,
    );
  }
}
