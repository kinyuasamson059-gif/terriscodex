"use client";

import { create } from "zustand";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  total: () => number;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existing = state.items.find((candidate) => candidate.id === item.id);
    if (existing) {
      return { items: state.items.map((candidate) => candidate.id === item.id ? { ...candidate, quantity: candidate.quantity + 1 } : candidate) };
    }
    return { items: [...state.items, { ...item, quantity: 1 }] };
  }),
  removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0)
}));
