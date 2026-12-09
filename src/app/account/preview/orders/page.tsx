import { notFound } from "next/navigation";
import { CustomerDashboard } from "@/components/account/CustomerDashboard";
import { isLocalAccountPreview } from "@/lib/local-account-preview";

export default function OrderPreview() {
  if (!isLocalAccountPreview()) notFound();
  return <CustomerDashboard orders preview />;
}
