import Image from "next/image";
import { Heart, MessageCircle, Share2, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";

export const metadata = { title: "Shoppable Feed" };

export default function FeedPage() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Social commerce</p>
        <h1 className="font-display text-4xl font-semibold">TikTok-style product discovery</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {products.concat(products).map((product, index) => (
          <article key={`${product.id}-${index}`} className="relative overflow-hidden rounded-[34px] bg-ink text-petal shadow-glow">
            <div className="relative aspect-[9/14]">
              <Image src={product.image} alt={product.name} fill className="object-cover opacity-80" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/50 to-transparent p-5">
                <p className="text-sm font-semibold text-champagne">@mayaglow · paid creator</p>
                <h2 className="mt-2 font-display text-3xl font-semibold">{product.name}</h2>
                <p className="mt-2 text-sm text-petal/75">Shade finder, live comments, affiliate code, and one-tap checkout are ready for realtime wiring.</p>
                <div className="mt-5 flex items-center gap-2">
                  <Button><ShoppingBag size={17} /> Shop ${product.price}</Button>
                  {[Heart, MessageCircle, Share2].map((Icon, iconIndex) => (
                    <button key={iconIndex} className="grid size-11 place-items-center rounded-full bg-white/15" aria-label="Feed action">
                      <Icon size={18} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
