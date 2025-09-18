import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function FoodItem({ item, onAdd }: any) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.info}>
        <Text numberOfLines={1} style={styles.title}>{item.title}</Text>
        <Text numberOfLines={2} style={styles.desc}>{item.description}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>₹{(item.price * 80).toFixed(0)}</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => onAdd(item)}>
            <Text style={styles.addText}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 10, marginVertical: 8, marginHorizontal: 12, overflow: 'hidden', elevation: 2 },
  image: { width: 110, height: 110, resizeMode: 'cover' },
  info: { flex: 1, padding: 10 },
  title: { fontWeight: '700' },
  desc: { color: '#444', marginTop: 4, fontSize: 12 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  price: { fontWeight: '700' },
  addBtn: { backgroundColor: '#FF6B00', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
  addText: { color: '#fff', fontWeight: '700' },
});
