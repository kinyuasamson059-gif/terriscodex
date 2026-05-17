import Link from "next/link";
import { CalendarDays, Home, PlaySquare, ShoppingBag, User, type LucideIcon } from "lucide-react";

const items: Array<[LucideIcon, string, string]> = [
  [Home, "/", "Home"],
  [ShoppingBag, "/products", "Shop"],
  [PlaySquare, "/feed", "Feed"],
  [CalendarDays, "/services", "Book"],
  [User, "/account", "Account"]
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-full border border-white/70 bg-white/80 px-2 py-2 shadow-glow backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-ink/80">
      {items.map(([Icon, href, label]) => (
        <Link key={href} href={href} className="flex flex-col items-center gap-1 text-[11px] font-semibold text-ink/70 dark:text-petal/75">
          <Icon size={18} />
          {label}
        </Link>
      ))}
    </nav>
  );
}
