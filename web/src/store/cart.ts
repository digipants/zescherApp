'use client';
import { create } from 'zustand';

export type CartItem = { id: string; title: string; price: number; qty: number };
type State = {
  items: CartItem[];
  add: (item: Omit<CartItem,'qty'>, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<State>((set, get) => ({
  items: [],
  add: (item, qty=1) => set(s => {
    const ex = s.items.find(i => i.id === item.id);
    return ex ? { items: s.items.map(i => i.id===item.id? {...i, qty:i.qty+qty}:i) }
              : { items: [...s.items, {...item, qty}] };
  }),
  setQty: (id, qty) => set(s => ({ items: s.items.map(i => i.id===id? {...i, qty}: i) })),
  remove: (id) => set(s => ({ items: s.items.filter(i => i.id !== id) })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((sum,i)=> sum + i.price*i.qty, 0)
}));
