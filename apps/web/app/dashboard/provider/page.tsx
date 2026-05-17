import { DashboardGrid } from "@/components/dashboard-grid";
import { dashboards } from "@/lib/data";

export const metadata = { title: "Provider Dashboard" };

export default function ProviderDashboardPage() {
  return <DashboardGrid title="Provider booking studio" items={dashboards.provider} />;
}
