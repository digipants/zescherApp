import { supabase } from '@/lib/supabase';

export default async function Home() {
  const { data } = await supabase.from('products').select('*').eq('active', true).order('created_at', { ascending: false });
  const products = data || [];
  return (
    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))', gap:16}}>
      {products.map((p:any)=> (
        <a key={p.id} href={`/product/${p.id}`} style={{border:'1px solid #eee', borderRadius:12, padding:12, textDecoration:'none', color:'inherit'}}>
          <div style={{height:160, background:'#fafafa', borderRadius:8, marginBottom:10, display:'flex', alignItems:'center', justifyContent:'center'}}>
            <span>{p.title}</span>
          </div>
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <strong>{p.title}</strong><span>₹{p.price}</span>
          </div>
        </a>
      ))}
      {products.length===0 && <p>No products yet. Add one in <a href="/admin">Admin</a>.</p>}
    </div>
  );
}
