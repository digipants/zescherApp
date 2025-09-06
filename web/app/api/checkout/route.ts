import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  const body = await req.json();
  const items: { id:string; qty:number }[] = (body.items || []).map((i:any)=>({ id:i.id, qty: i.qty || 1 }));
  if (!process.env.STRIPE_SECRET_KEY) return NextResponse.json({ message: 'Missing STRIPE_SECRET_KEY' }, { status: 500 });
  if (!process.env.NEXT_PUBLIC_BASE_URL) return NextResponse.json({ message: 'Missing NEXT_PUBLIC_BASE_URL' }, { status: 500 });

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2024-06-20' as any });

  // Fetch products to get current price
  const { data, error } = await supabase.from('products').select('id,title,price').in('id', items.map(i=> i.id));
  if (error) return NextResponse.json({ message: error.message }, { status: 500 });

  const line_items = items.map(i => {
    const p = data.find(d => d.id === i.id);
    if (!p) throw new Error('Product not found');
    return {
      quantity: i.qty,
      price_data: {
        currency: 'inr',
        unit_amount: Math.round(Number(p.price) * 100),
        product_data: { name: p.title }
      }
    };
  });

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items,
    success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/thank-you`,
    cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cancelled`
  });

  return NextResponse.json({ url: session.url });
}
