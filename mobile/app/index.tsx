import { useEffect, useState } from 'react';
import { View, Text, Pressable, Linking } from 'react-native';
import { Link } from 'expo-router';

const API = process.env.EXPO_PUBLIC_API || 'http://localhost:3000';

export default function Home() {
  const [products, setProducts] = useState<any[]>([]);
  useEffect(() => { fetch(`${API}/api/products`).then(r=>r.json()).then(d=> setProducts(d.products||[])).catch(()=>{}); }, []);

  return (
    <View style={{ padding:16 }}>
      <Text style={{ fontSize:22, fontWeight:'700', marginBottom:12 }}>Zescher Store</Text>
      {products.map(p => (
        <Link key={p.id} href={{ pathname: '/product/[id]', params: { id: p.id }}} style={{ marginVertical:6 }}>
          {p.title} — ₹{p.price}
        </Link>
      ))}
      {products.length===0 && <Text>No products (start web, add via /admin)</Text>}
    </View>
  );
}
