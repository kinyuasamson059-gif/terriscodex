"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";

type ProductCardProps = {
  product: {
    id: string;
    name: string;
    price: number;
    compareAtPrice: number;
    rating: number;
    stock: number;
    badge: string;
    image: string;
    tags: string[];
  };
};

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCart((state) => state.addItem);
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="group overflow-hidden rounded-[28px] border border-white/70 bg-white/75 shadow-glow backdrop-blur-xl dark:border-white/10 dark:bg-white/10"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image src={product.image} alt={product.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 33vw" />
        <div className="absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-xs font-semibold text-petal">{product.badge}</div>
        <button className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-white/80 text-ink backdrop-blur" aria-label="Save product">
          <Heart size={17} />
        </button>
      </div>
      <div className="space-y-4 p-4">
        <div>
          <div className="mb-2 flex items-center gap-1 text-sm text-champagne"><Star size={15} fill="currentColor" /> {product.rating}</div>
          <h3 className="font-display text-xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm text-ink/60 dark:text-petal/60">{product.tags.join(" · ")}</p>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold">${product.price} <span className="text-sm font-medium text-ink/40 line-through dark:text-petal/40">${product.compareAtPrice}</span></div>
          <Button onClick={() => addItem({ id: product.id, name: product.name, price: product.price, image: product.image })} className="size-11 px-0" aria-label="Add to cart">
            <ShoppingBag size={18} />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
