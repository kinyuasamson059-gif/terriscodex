import { DashboardGrid } from "@/components/dashboard-grid";
import { dashboards } from "@/lib/data";

export const metadata = { title: "Admin Dashboard" };

export default function AdminDashboardPage() {
  return <DashboardGrid title="Marketplace control tower" items={dashboards.admin} />;
}
