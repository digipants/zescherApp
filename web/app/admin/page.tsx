import { supabaseAdmin } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

async function createProduct(formData: FormData) {
  'use server';
  const pwd = process.env.ADMIN_PASSWORD;
  const provided = formData.get('password');
  if (!pwd || provided !== pwd) throw new Error('Unauthorized');
  if (!supabaseAdmin) throw new Error('No service role configured');
  const title = String(formData.get('title')||'');
  const price = Number(formData.get('price')||0);
  const slug = String(formData.get('slug')||'');
  const description = String(formData.get('description')||'');
  const { error } = await supabaseAdmin.from('products').insert({ title, price, slug, description });
  if (error) throw error;
}

export default async function Admin() {
  return (
    <form action={createProduct} style={{display:'grid', gap:8, maxWidth:520}}>
      <h1>Admin (dev)</h1>
      <input name="password" type="password" placeholder="ADMIN_PASSWORD" required/>
      <input name="title" placeholder="Title" required/>
      <input name="slug" placeholder="slug-lowercase" required/>
      <input name="price" type="number" step="0.01" placeholder="699" required/>
      <textarea name="description" placeholder="Description" />
      <button type="submit">Create product</button>
      <p style={{fontSize:12,color:'#666'}}>Uses SUPABASE_SERVICE_ROLE. Do NOT deploy publicly.</p>
    </form>
  );
}
