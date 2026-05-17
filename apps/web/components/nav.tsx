import Link from "next/link";
import { Bell, Heart, Search, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems: Array<[string, string]> = [
  ["Shop", "/products"],
  ["Services", "/services"],
  ["Feed", "/feed"],
  ["Live", "/livestream"],
  ["Dashboards", "/dashboard"]
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/50 bg-petal/80 backdrop-blur-xl dark:border-white/10 dark:bg-ink/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-semibold tracking-normal">
          <span className="grid size-9 place-items-center rounded-full bg-ink text-petal dark:bg-petal dark:text-ink"><Sparkles size={18} /></span>
          GlowCart
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map(([label, href]) => (
            <Link key={href} href={href} className="text-sm font-medium text-ink/70 transition hover:text-rosewood dark:text-petal/70 dark:hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" className="hidden size-10 px-0 sm:inline-flex" aria-label="Search"><Search size={18} /></Button>
          <Button variant="ghost" className="hidden size-10 px-0 sm:inline-flex" aria-label="Wishlist"><Heart size={18} /></Button>
          <Button variant="ghost" className="size-10 px-0" aria-label="Notifications"><Bell size={18} /></Button>
          <Button asChild className="size-10 px-0" aria-label="Cart"><Link href="/checkout"><ShoppingBag size={18} /></Link></Button>
        </div>
      </div>
    </header>
  );
}
