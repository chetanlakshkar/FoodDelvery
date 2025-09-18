import React, { useContext } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CartContext } from '../context/CartContext';

export default function CartScreen() {
  const { cart, addToCart, removeFromCart, clearCart, total } = useContext(CartContext);

  return (
    <SafeAreaView style={styles.container}>
      {cart.length === 0 ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Your cart is empty.</Text>
        </View>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={(i) => String(i.id)}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={{ flex: 1 }} numberOfLines={1}>{item.title}</Text>
                <Text>₹{(item.price * 80 * item.qty).toFixed(0)}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                  <Text style={{ marginHorizontal: 8 }}>{item.qty}</Text>
                  <TouchableOpacity onPress={() => addToCart(item)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
                </View>
              </View>
            )}
          />

          <View style={styles.footer}>
            <Text style={{ fontWeight: '700' }}>Total: ₹{(total * 80).toFixed(0)}</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <TouchableOpacity onPress={clearCart} style={styles.actionBtn}><Text>Clear</Text></TouchableOpacity>
              <TouchableOpacity onPress={() => alert('Checkout demo')} style={[styles.actionBtn, { backgroundColor: '#FF6B00' }]}>
                <Text style={{ color: '#fff' }}>Checkout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20, padding: 16 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, borderBottomWidth: 0.5, borderColor: '#eee' },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginLeft: 10 },
  qtyBtn: { borderWidth: 1, borderColor: '#ccc', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  footer: { paddingVertical: 12, borderTopWidth: 0.8, borderColor: '#eee', alignItems: 'center' },
  actionBtn: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, backgroundColor: '#eee' }
});
