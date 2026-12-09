import { Suspense } from "react";
import { SignInPage } from "@/components/ui/sign-in";
import { isLocalAccountPreview } from "@/lib/local-account-preview";

export default function LoginPage() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;

  return (
    <Suspense fallback={<p className="px-6 py-16 text-center">Loading sign-in…</p>}>
      <SignInPage
        customerApiEnabled={Boolean(domain && process.env.SHOPIFY_CUSTOMER_CLIENT_ID)}
        localPreview={isLocalAccountPreview()}
      />
    </Suspense>
  );
}
