import { DashboardGrid } from "@/components/dashboard-grid";
import { dashboards } from "@/lib/data";

export const metadata = { title: "Influencer Dashboard" };

export default function InfluencerDashboardPage() {
  return <DashboardGrid title="Creator commerce suite" items={dashboards.influencer} />;
}
