import { useRouter } from 'expo-router';
import React, { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import FoodItem from '../components/FoodItem';
import { CartContext } from '../context/CartContext';

export default function HomeScreen() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, cart, total } = useContext(CartContext);
  const router = useRouter();

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Delivery Clone</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => router.push('/cart')}>
          <Text style={{ color: '#fff' }}>Cart ({cart.length})</Text>
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 30 }} size="large" /> : (
        <FlatList
          data={items}
          keyExtractor={(i) => String(i.id)}
          renderItem={({ item }) => <FoodItem item={item} onAdd={addToCart} />}
          contentContainerStyle={{ paddingBottom: 80 }}
        />
      )}

      <View style={styles.bottomBar}>
        <Text style={{ fontWeight: '700' }}>Subtotal: ₹{(total * 80).toFixed(0)}</Text>
        <TouchableOpacity onPress={() => router.push('/cart')} style={styles.checkout}>
          <Text style={{ color: '#fff' }}>View Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', padding: 16, justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '800' },
  cartBtn: { backgroundColor: '#FF6B00', padding: 8, borderRadius: 8 },
  bottomBar: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#fff', padding: 12, borderTopWidth: 0.8, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  checkout: { backgroundColor: '#FF6B00', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 }
});
