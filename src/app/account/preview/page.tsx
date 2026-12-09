import { notFound } from "next/navigation";
import { CustomerDashboard } from "@/components/account/CustomerDashboard";
import { isLocalAccountPreview } from "@/lib/local-account-preview";

export default function AccountPreview() {
  if (!isLocalAccountPreview()) notFound();
  return <CustomerDashboard preview />;
}
