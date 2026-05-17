import { Filter, Mic, SlidersHorizontal } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/lib/data";

export const metadata = { title: "Shop" };

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <div className="glass rounded-[32px] p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-rosewood dark:text-blush">AI smart search</p>
            <h1 className="font-display text-4xl font-semibold">Find your next beauty staple</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary"><Mic size={17} /> Voice</Button>
            <Button variant="secondary"><Filter size={17} /> Filters</Button>
            <Button variant="secondary"><SlidersHorizontal size={17} /> Compare</Button>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-4">
          {["Skincare", "Makeup", "Haircare", "Perfume"].map((item) => (
            <button key={item} className="rounded-2xl bg-white/60 px-4 py-3 text-sm font-semibold dark:bg-white/10">{item}</button>
          ))}
        </div>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </section>
  );
}
