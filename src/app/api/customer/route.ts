import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

function json(value: unknown, status=200) {
  return NextResponse.json(value,{status,headers:{"Cache-Control":"private, no-store"}});
}
export async function GET(request: NextRequest) {
  const token = await getToken({req:request});
  if (!token?.customerAccess || Number(token.customerExpires) <= Date.now()/1000) return json({error:"Sign in to view your account."},401);
  const after = request.nextUrl.searchParams.get("after");
  try {
    const discovery = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/.well-known/customer-account-api`,{next:{revalidate:3600}});
    if (!discovery.ok) throw new Error();
    const {graphql_api} = await discovery.json();
    const response = await fetch(graphql_api,{
      method:"POST",cache:"no-store",headers:{"Content-Type":"application/json",Authorization:String(token.customerAccess)},
      body:JSON.stringify({query:`query Account($after:String){customer{firstName lastName emailAddress{emailAddress}
        orders(first:20,after:$after,sortKey:PROCESSED_AT,reverse:true){nodes{id name processedAt statusPageUrl totalPrice{amount currencyCode}} pageInfo{endCursor hasNextPage}}}}`,variables:{after}}),
    });
    if(response.status===401) return json({error:"Please sign in again."},401);
    if(!response.ok) throw new Error();
    const result=await response.json();
    if(result.errors || !result.data?.customer) throw new Error();
    return json(result.data.customer);
  } catch { return json({error:"Your Shopify account could not be loaded. Please try again."},502); }
}
