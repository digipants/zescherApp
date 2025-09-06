import { supabase } from '@/lib/supabase';
import { AddToCartClient } from './shared';

export default async function ProductPage({ params }: { params: { id: string } }) {
  const { data: p } = await supabase.from('products').select('*').eq('id', params.id).single();
  if (!p) return <div>Not found</div>;
  return (
    <div style={{maxWidth:720, margin:'0 auto'}}>
      <div style={{height:300, background:'#fafafa', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', marginBottom:12}}>
        <span>{p.title}</span>
      </div>
      <h1>{p.title}</h1>
      <p>{p.description}</p>
      <h3>₹{p.price}</h3>
      {/* @ts-expect-error */}
      <AddToCartClient id={p.id} title={p.title} price={p.price} />
    </div>
  );
}
