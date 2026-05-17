import { Slot } from "@radix-ui/react-slot";
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", asChild, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      className={cn(
        "inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-champagne disabled:pointer-events-none disabled:opacity-50",
        variant === "primary" && "bg-ink text-white shadow-glow hover:-translate-y-0.5 hover:bg-rosewood dark:bg-petal dark:text-ink",
        variant === "secondary" && "border border-champagne/50 bg-white/70 text-ink hover:bg-champagne/20 dark:bg-white/10 dark:text-petal",
        variant === "ghost" && "bg-transparent text-ink hover:bg-white/60 dark:text-petal dark:hover:bg-white/10",
        className
      )}
      {...props}
    />
  );
}
