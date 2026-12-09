import { NextRequest, NextResponse } from "next/server";

// Shopify's customer form handles consent, CAPTCHA and the submission receipt.
export async function POST(request: NextRequest) {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  if (!domain)
    return new Response("Newsletter is unavailable.", { status: 503 });
  if (
    request.headers.get("origin") !==
    `${request.nextUrl.protocol}//${request.headers.get("host")}`
  )
    return new Response(null, { status: 403 });
  return NextResponse.redirect(`https://${domain}/contact#contact_form`, 307);
}
