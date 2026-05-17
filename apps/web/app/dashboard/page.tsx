import Link from "next/link";
import { ArrowRight, BadgeDollarSign, Brush, Shield, Store, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const roles: Array<[LucideIcon, string, string, string]> = [
  [Store, "Seller / Brand", "/dashboard/seller", "Products, stock, coupons, ads, orders, SEO, affiliate setup."],
  [Brush, "Beauty Provider", "/dashboard/provider", "Calendar, portfolio, availability, dynamic pricing, earnings."],
  [BadgeDollarSign, "Influencer", "/dashboard/influencer", "Affiliate links, content, campaigns, livestreams, commission."],
  [Shield, "Admin", "/dashboard/admin", "Moderation, KYC, fraud, analytics, campaigns, audit logs."]
];

export const metadata = { title: "Dashboards" };

export default function DashboardPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">RBAC workspace</p>
        <h1 className="font-display text-4xl font-semibold">Role-based dashboards</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {roles.map(([Icon, title, href, copy]) => (
          <Link key={href} href={href} className="glass group rounded-[28px] p-6 transition hover:-translate-y-1">
            <Icon className="text-champagne" />
            <h2 className="mt-5 font-display text-3xl font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-petal/65">{copy}</p>
            <Button className="mt-6" variant="secondary">Open <ArrowRight size={17} /></Button>
          </Link>
        ))}
      </div>
    </section>
  );
}
