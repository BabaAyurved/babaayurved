import { Suspense } from "react";
export default function AccountLayout({children}:{children:React.ReactNode}) {
  return <Suspense fallback={<p className="p-6">Loading account…</p>}>{children}</Suspense>;
}
