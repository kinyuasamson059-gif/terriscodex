import { ArrowUpRight } from "lucide-react";

export function DashboardGrid({ title, items }: { title: string; items: string[][] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Role dashboard</p>
          <h1 className="font-display text-4xl font-semibold">{title}</h1>
        </div>
        <ArrowUpRight className="text-champagne" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([label, value, detail]) => (
          <div key={label} className="glass rounded-[24px] p-5">
            <p className="text-sm text-ink/60 dark:text-petal/60">{label}</p>
            <div className="mt-4 text-3xl font-bold">{value}</div>
            <p className="mt-3 text-sm font-medium text-rosewood dark:text-blush">{detail}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
        <div className="glass rounded-[28px] p-6">
          <h2 className="font-display text-2xl font-semibold">Realtime command center</h2>
          <div className="mt-6 grid gap-3">
            {["Live orders synced", "Inventory alerts routed", "Creator conversions attributed", "AI moderation queue scored"].map((item) => (
              <div key={item} className="flex items-center justify-between rounded-2xl bg-white/55 p-4 text-sm font-semibold dark:bg-white/10">
                {item}
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs text-emerald-700">online</span>
              </div>
            ))}
          </div>
        </div>
        <div className="glass rounded-[28px] p-6">
          <h2 className="font-display text-2xl font-semibold">Automation</h2>
          <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-petal/65">Smart coupons, abandoned cart flows, push campaigns, affiliate attribution, and fraud signals are modeled for production APIs.</p>
        </div>
      </div>
    </section>
  );
}
