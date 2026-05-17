import Image from "next/image";
import { MessageCircle, Radio, ShoppingBag, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";

export const metadata = { title: "Livestream" };

export default function LivestreamPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="grid gap-5 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="relative min-h-[680px] overflow-hidden rounded-[36px] bg-ink shadow-glow">
          <Image src="https://images.unsplash.com/photo-1522338242992-e1a54906a8da?q=80&w=1400&auto=format&fit=crop" alt="Livestream makeup demo" fill className="object-cover opacity-80" />
          <div className="absolute left-5 top-5 flex items-center gap-3 rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white"><Radio size={16} /> LIVE</div>
          <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-ink/70 px-4 py-2 text-sm font-semibold text-petal"><Users size={16} /> 12.8k</div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/70 to-transparent p-6 text-petal">
            <p className="text-sm font-semibold text-champagne">Maya Glow Sunday Drop</p>
            <h1 className="font-display text-4xl font-semibold">Peptide prep, lip clouds, and flash bundles</h1>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button><ShoppingBag size={18} /> Buy pinned bundle</Button>
              <Button variant="secondary"><MessageCircle size={18} /> Open chat</Button>
            </div>
          </div>
        </div>
        <aside className="space-y-5">
          <div className="glass rounded-[28px] p-5">
            <h2 className="font-display text-2xl font-semibold">Pinned products</h2>
            <div className="mt-5 space-y-3">
              {products.map((product) => (
                <div key={product.id} className="flex items-center gap-3 rounded-2xl bg-white/60 p-3 dark:bg-white/10">
                  <div className="relative size-16 overflow-hidden rounded-2xl">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="text-sm text-rosewood dark:text-blush">${product.price} · {product.stock} left</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-[28px] p-5">
            <h2 className="font-display text-2xl font-semibold">Live comments</h2>
            <div className="mt-4 space-y-3 text-sm">
              {["Need shade 230!", "The serum is in my cart", "Bundle code please", "Can this ship tomorrow?"].map((comment) => (
                <p key={comment} className="rounded-2xl bg-white/60 p-3 dark:bg-white/10">{comment}</p>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
