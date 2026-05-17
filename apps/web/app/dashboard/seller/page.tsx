import { DashboardGrid } from "@/components/dashboard-grid";
import { dashboards } from "@/lib/data";

export const metadata = { title: "Seller Dashboard" };

export default function SellerDashboardPage() {
  return <DashboardGrid title="Seller growth cockpit" items={dashboards.seller} />;
}
