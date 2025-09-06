'use client';
import { useCart } from '@/store/cart';
export function AddToCartClient({ id, title, price }: { id: string; title: string; price: number }) {
  const add = useCart(s => s.add);
  return <button onClick={()=> add({ id, title, price })}>Add to cart</button>;
}
