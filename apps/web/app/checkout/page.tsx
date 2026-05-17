"use client";

import Image from "next/image";
import { CreditCard, Gift, Lock, Truck, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import { products } from "@/lib/data";

const trustItems: Array<[LucideIcon, string]> = [
  [CreditCard, "Stripe, Apple Pay, Google Pay"],
  [Truck, "Realtime tracking"],
  [Lock, "JWT, CSRF, fraud checks"]
];

export default function CheckoutPage() {
  const items = useCart((state) => state.items);
  const removeItem = useCart((state) => state.removeItem);
  const seededItems = items.length ? items : products.slice(0, 2).map((product) => ({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }));
  const subtotal = seededItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 75 ? 0 : 6.95;
  const tax = subtotal * 0.0825;
  const total = subtotal + shipping + tax;

  return (
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.72fr]">
      <div className="glass rounded-[32px] p-5 sm:p-7">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">Dynamic checkout</p>
        <h1 className="font-display text-4xl font-semibold">Secure one-click checkout</h1>
        <div className="mt-7 space-y-4">
          {seededItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 rounded-3xl bg-white/60 p-3 dark:bg-white/10">
              <div className="relative size-20 overflow-hidden rounded-2xl">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-ink/60 dark:text-petal/60">Qty {item.quantity} · AI upsell eligible</p>
              </div>
              <div className="text-right">
                <p className="font-bold">${item.price}</p>
                <button onClick={() => removeItem(item.id)} className="text-sm text-rosewood dark:text-blush">Remove</button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {trustItems.map(([Icon, label]) => (
            <div key={label} className="rounded-2xl bg-white/55 p-4 text-sm font-semibold dark:bg-white/10">
              <Icon className="mb-3 text-champagne" size={20} />
              {label}
            </div>
          ))}
        </div>
      </div>
      <aside className="glass h-fit rounded-[32px] p-5 sm:p-7">
        <h2 className="font-display text-3xl font-semibold">Order summary</h2>
        <div className="mt-6 space-y-3 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><b>${subtotal.toFixed(2)}</b></div>
          <div className="flex justify-between"><span>Shipping</span><b>{shipping ? `$${shipping.toFixed(2)}` : "Free"}</b></div>
          <div className="flex justify-between"><span>Tax</span><b>${tax.toFixed(2)}</b></div>
          <div className="border-t border-ink/10 pt-4 text-lg dark:border-white/10 flex justify-between"><span>Total</span><b>${total.toFixed(2)}</b></div>
        </div>
        <div className="mt-5 rounded-2xl bg-champagne/20 p-4 text-sm font-semibold text-rosewood dark:text-blush">
          <Gift className="mb-2" size={18} /> GLOW15 applied for first-time shopper flow.
        </div>
        <Button className="mt-6 w-full">Pay now</Button>
        <Button variant="secondary" className="mt-3 w-full">Cash on delivery</Button>
      </aside>
    </section>
  );
}
