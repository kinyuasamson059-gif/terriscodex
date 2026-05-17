import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Gift, Mic, Play, Search, ShieldCheck, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products, services } from "@/lib/data";

const stats = [
  ["284k", "monthly shoppers"],
  ["8.6%", "creator conversion"],
  ["42m", "realtime events"],
  ["4.9", "service rating"]
];

const featureCards: Array<[LucideIcon, string, string]> = [
  [Mic, "Voice and AI search", "Smart suggestions, shade matching, routines, and quiz-driven recommendations."],
  [CalendarDays, "Book beauty services", "Realtime availability, video consults, home appointments, reminders, and packages."],
  [Gift, "Retention engine", "Spin-to-win, loyalty tiers, referrals, subscriptions, and abandoned cart recovery."]
];

const platformCards: Array<[LucideIcon, string]> = [
  [ShieldCheck, "RBAC dashboards"],
  [Zap, "Socket.IO realtime"],
  [Sparkles, "AI moderation"],
  [Gift, "Affiliate payouts"]
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative z-10">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne/40 bg-white/60 px-4 py-2 text-sm font-semibold text-rosewood backdrop-blur">
              <Sparkles size={16} /> AI-powered beauty marketplace
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] sm:text-7xl">
              GlowCart
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70 dark:text-petal/70">
              Shop luxury beauty, book vetted pros, discover creator storefronts, and convert live shopping moments into one-click orders.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button asChild><Link href="/products"><Search size={18} /> Shop smart</Link></Button>
              <Button asChild variant="secondary"><Link href="/feed"><Play size={18} /> Watch shoppable feed</Link></Button>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label} className="glass rounded-[22px] p-4">
                  <div className="text-2xl font-bold">{value}</div>
                  <div className="text-xs font-medium uppercase tracking-[0.14em] text-ink/55 dark:text-petal/55">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative min-h-[560px]">
            <div className="absolute inset-0 overflow-hidden rounded-[42px] shadow-glow">
              <Image src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1400&auto=format&fit=crop" alt="Luxury cosmetics and beauty products" fill priority className="object-cover" />
            </div>
            <div className="glass absolute bottom-6 left-6 right-6 rounded-[28px] p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-rosewood dark:text-blush">Live purchase</p>
                  <p className="mt-1 font-display text-2xl font-semibold">Maya sold 48 Lip Clouds</p>
                </div>
                <div className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-petal">Only 18 left</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Trending now</p>
            <h2 className="font-display text-4xl font-semibold">Products built to convert</h2>
          </div>
          <Button asChild variant="ghost" className="hidden sm:inline-flex"><Link href="/products">View all</Link></Button>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {products.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:grid-cols-3">
        {featureCards.map(([Icon, title, copy]) => (
          <div key={title} className="glass rounded-[28px] p-6">
            <Icon className="text-champagne" />
            <h3 className="mt-5 font-display text-2xl font-semibold">{title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-petal/65">{copy}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="glass overflow-hidden rounded-[34px]">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="p-7 sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Marketplace services</p>
              <h2 className="mt-3 font-display text-4xl font-semibold">Fiverr-style booking for beauty pros</h2>
              <div className="mt-8 grid gap-3">
                {services.map((service) => (
                  <div key={service.id} className="flex items-center justify-between rounded-2xl bg-white/60 p-4 dark:bg-white/10">
                    <div>
                      <p className="font-semibold">{service.title}</p>
                      <p className="text-sm text-ink/60 dark:text-petal/60">{service.provider} · {service.mode}</p>
                    </div>
                    <span className="font-bold">${service.price}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[420px]">
              <Image src="https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1400&auto=format&fit=crop" alt="Beauty service provider applying makeup" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 lg:grid-cols-4">
        {platformCards.map(([Icon, label]) => (
          <div key={label} className="rounded-[24px] border border-champagne/30 bg-ink p-6 text-petal">
            <Icon className="text-champagne" />
            <p className="mt-5 font-display text-2xl font-semibold">{label}</p>
          </div>
        ))}
      </section>
    </>
  );
}
