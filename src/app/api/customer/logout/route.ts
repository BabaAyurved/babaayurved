import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin || origin !== new URL(process.env.NEXTAUTH_URL!).origin) return new Response(null,{status:403});
  const token=await getToken({req});
  if(!token?.customerIdentity) return NextResponse.json({url:"/"});
  const response=await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/.well-known/openid-configuration`,{next:{revalidate:3600}});
  if(!response.ok) return new Response(null,{status:502});
  const {end_session_endpoint}=await response.json();
  const url=new URL(end_session_endpoint);
  url.searchParams.set("id_token_hint",String(token.customerIdentity));
  url.searchParams.set("post_logout_redirect_uri",origin+"/");
  return NextResponse.json({url:url.href},{headers:{"Cache-Control":"private, no-store"}});
}
