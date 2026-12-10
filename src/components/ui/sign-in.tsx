"use client";

import { accountFont } from "@/lib/fonts";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";

type SignInPageProps = {
  customerApiEnabled: boolean;
  localPreview?: boolean;
};

const actionClass = "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-6 py-3 font-semibold text-brand-ivory hover:bg-brand-primary/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-leaf-green disabled:opacity-60";

export function SignInPage({ customerApiEnabled, localPreview }: SignInPageProps) {
  const params = useSearchParams();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const orderLogin = params.get("orders") === "1";

  async function startSignIn(email?: string) {

    if (pending) return;

    setFailed(false);
    setPending(true);
    try {
      const result = await signIn("shopify", {
        callbackUrl: orderLogin ? "/account/orders" : "/account",
      }, email ? { login_hint: email } : undefined);
      if (result?.error) setFailed(true);
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <section aria-labelledby="sign-in-heading" className={`${accountFont.className} bg-brand-cream px-5 py-8 text-body text-brand-primary sm:px-8 sm:py-12`}>
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-brand-off-white lg:grid-cols-2">
        <div className="px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-sm">
            <Link href="/" className="inline-flex rounded focus-visible:outline-2 focus-visible:outline-offset-4">
              <BrandLogo variant="v2-primary" width={132} />
            </Link>
            <h1 id="sign-in-heading" className="mt-8 text-[2rem] font-semibold leading-tight tracking-tight sm:text-5xl">
              {orderLogin ? "Sign in to view orders" : "Sign in to your account"}
            </h1>
            <p className="mt-3 text-base leading-relaxed">
              {customerApiEnabled ? "Use an email code or choose Google on the next screen." : localPreview ? "Local preview. Customer sign-in is available on the live Baba Ayurveda site." : "Customer accounts"}
            </p>
            {(failed || params.has("error")) && (
              <p role="alert" className="mt-4 text-base text-red-800">Sign-in was interrupted. Please try again.</p>
            )}
            {customerApiEnabled ? (
              <form className="mt-7 space-y-4" onSubmit={(event) => {
                event.preventDefault();
                void startSignIn(String(new FormData(event.currentTarget).get("email") ?? "").trim());
              }}>
                <div>
                  <label htmlFor="sign-in-email" className="mb-2 block text-base font-semibold">Email address</label>
                  <input id="sign-in-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required
                    className="min-h-12 w-full rounded-xl border border-brand-sand bg-white px-4 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-leaf-green" />
                </div>
                <button type="submit" disabled={pending} className={actionClass}>
                  {pending ? "Opening secure sign-in…" : "Continue with email"} <ArrowRight size={16} aria-hidden="true" />
                </button>
                <button type="button" disabled={pending} onClick={() => void startSignIn()}
                  className="min-h-12 w-full rounded-full border border-brand-primary bg-white px-6 py-3 font-semibold disabled:opacity-60">
                  Continue with Google
                </button>
              </form>
            ) : localPreview ? (
              <a href={orderLogin ? "https://baba-ayurved.vercel.app/account/orders" : "https://baba-ayurved.vercel.app/account"} className={`mt-7 ${actionClass}`}>
                Sign in on the live Baba Ayurveda site <ArrowRight size={16} aria-hidden="true" />
              </a>
            ) : <p role="status" className="mt-6 text-base">Sign-in is currently unavailable.</p>}
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base underline underline-offset-4">
              <Link href="/shop">Back to the store</Link>
              {localPreview && <Link href={orderLogin ? "/account/preview/orders" : "/account/preview"}>Preview sample account</Link>}
            </div>
          </div>
        </div>
        <div className="relative hidden min-h-[34rem] lg:block">
          <Image src="/brand/heritage/apothecary-counter.webp" alt="" fill sizes="(min-width: 1152px) 576px, 50vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
