import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  const sig = req.headers.get('stripe-signature');
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!sig || !secret) return new NextResponse('Missing webhook secret', { status: 400 });
  const raw = await req.text();
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2024-06-20' as any });
  let evt: Stripe.Event;
  try {
    evt = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch (e:any) {
    return new NextResponse(`Webhook Error: ${e.message}`, { status: 400 });
  }

  if (evt.type === 'checkout.session.completed') {
    const session = evt.data.object as Stripe.Checkout.Session;
    // You can record the order here; for MVP we just log
    await supabase.from('orders').insert({
      email: session.customer_details?.email,
      total_amount: (session.amount_total || 0) / 100.0,
      currency: session.currency?.toUpperCase() || 'INR',
      status: 'paid',
      stripe_session_id: session.id
    });
  }

  return NextResponse.json({ received: true });
}
