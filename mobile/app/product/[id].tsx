import { useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable, Alert, Linking } from 'react-native';
import { useEffect, useState } from 'react';

const API = process.env.EXPO_PUBLIC_API || 'http://localhost:3000';

export default function Product() {
  const { id } = useLocalSearchParams();
  const [p, setP] = useState<any>(null);
  useEffect(() => { fetch(`${API}/api/products`).then(r=>r.json()).then(d=> setP((d.products||[]).find((x:any)=> x.id===id))); }, [id]);

  const checkout = async () => {
    const res = await fetch(`${API}/api/checkout`, { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ items: [{ id, qty: 1 }] }) });
    const data = await res.json();
    if (data.url) Linking.openURL(data.url); else Alert.alert('Checkout not configured');
  };

  if (!p) return <View style={{ padding:16 }}><Text>Loading...</Text></View>;
  return (
    <View style={{ padding:16 }}>
      <Text style={{ fontSize:20, fontWeight:'600' }}>{p.title}</Text>
      <Text style={{ marginVertical:8 }}>₹{p.price}</Text>
      <Pressable onPress={checkout} style={{ backgroundColor:'#111', padding:12, borderRadius:8 }}>
        <Text style={{ color:'#fff', textAlign:'center' }}>Buy Now</Text>
      </Pressable>
    </View>
  );
}
