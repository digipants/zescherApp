'use client';
import { useCart } from '@/store/cart';

export default function CartPage() {
  const items = useCart(s=>s.items);
  const total = useCart(s=>s.total)();
  const remove = useCart(s=>s.remove);
  const clear = useCart(s=>s.clear);

  const checkout = async () => {
    const res = await fetch('/api/checkout', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ items }) });
    const data = await res.json();
    if (data.url) window.location.href = data.url; else alert(data.message || 'Checkout not configured');
  };

  return <div>
    <h1>Cart</h1>
    {items.length===0 ? <p>Empty</p> : <>
      <ul>{items.map(i=> <li key={i.id} style={{display:'flex', justifyContent:'space-between', borderBottom:'1px solid #eee', padding:'8px 0'}}>
        <span>{i.title} × {i.qty}</span>
        <span>₹{i.price*i.qty} <button onClick={()=> remove(i.id)} style={{marginLeft:10}}>Remove</button></span>
      </li>)}</ul>
      <h3>Total: ₹{total}</h3>
      <button onClick={checkout}>Checkout</button>
      <button onClick={clear} style={{marginLeft:8}}>Clear</button>
    </>}
  </div>;
}
