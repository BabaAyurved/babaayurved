"use client";
import { signIn } from "next-auth/react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
function Login(){
  const params=useSearchParams();
  return <section className="mx-auto max-w-md px-6 py-20"><h1 className="font-serif text-4xl">Your account</h1>
    <p className="my-5">Sign in with your email to see your orders.</p>
    {params.has("error") && <p role="alert" className="mb-4">Sign-in was interrupted. Please try again.</p>}
    <button className="rounded-xl bg-brand-primary px-6 py-3 text-white" onClick={()=>signIn("shopify",{callbackUrl:params.get("orders")==="1"?"/account/orders":"/account"})}>Sign in with Shopify</button>
  </section>;
}
export default function LoginPage(){return <Suspense><Login/></Suspense>;}
