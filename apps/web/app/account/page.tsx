import { Bell, Crown, Heart, MapPin, Package, Repeat, Wallet, type LucideIcon } from "lucide-react";

export const metadata = { title: "Account" };

const items: Array<[LucideIcon, string, string]> = [
  [Package, "Order history", "Track deliveries, reorder, returns"],
  [MapPin, "Saved addresses", "Home, work, service locations"],
  [Wallet, "Wallet", "$24.50 balance and COD records"],
  [Crown, "Loyalty", "Rose Gold tier, 1,240 points"],
  [Heart, "Beauty profile", "Dry skin, warm neutral, fragrance-free"],
  [Repeat, "Subscriptions", "Quarterly glow box active"],
  [Bell, "Notifications", "Push, email, SMS preferences"]
];

export default function AccountPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="glass rounded-[32px] p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Customer hub</p>
        <h1 className="font-display text-4xl font-semibold">Ava Rose</h1>
        <p className="mt-3 text-ink/65 dark:text-petal/65">Personalized routines, saved services, referral rewards, and subscriptions.</p>
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([Icon, title, copy]) => (
          <div key={title} className="glass rounded-[24px] p-5">
            <Icon className="text-champagne" />
            <h2 className="mt-4 font-display text-2xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-ink/60 dark:text-petal/60">{copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
