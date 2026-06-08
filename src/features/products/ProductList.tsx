import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, Button, StyleSheet, Alert } from 'react-native';
import { initDB, getProducts, deleteProduct } from '../../database/sqlite';
import { Product } from '../../models/product';

export default function ProductList({ navigation }: any) {
  const [items, setItems] = useState<Product[]>([]);

  useEffect(() => {
    initDB();
    load();
    const unsubscribe = navigation?.addListener?.('focus', load);
    return () => unsubscribe && unsubscribe();
  }, []);

  function load() {
    getProducts(rows => setItems(rows));
  }

  function handleDelete(id?: number) {
    if (!id) return;
    Alert.alert('Eliminar', '¿Eliminar producto?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'OK', onPress: () => deleteProduct(id, load) },
    ]);
  }

  return (
    <View style={styles.container}>
      <Button title="Agregar producto" onPress={() => navigation?.navigate?.('AddProduct')} />
      <FlatList
        data={items}
        keyExtractor={i => String(i.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.imageUrl ? <Image source={{ uri: item.imageUrl }} style={styles.image} /> : null}
            <View style={styles.info}>
              <Text style={styles.title}>{item.name}</Text>
              <Text>{item.description}</Text>
              <Text style={styles.price}>{item.price?.toFixed(2)}</Text>
              <Button title="Eliminar" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  card: { flexDirection: 'row', marginVertical: 8, borderWidth: 1, borderColor: '#eee', padding: 8, borderRadius: 8 },
  image: { width: 100, height: 80, marginRight: 8 },
  info: { flex: 1 },
  title: { fontWeight: 'bold' },
  price: { marginTop: 6, color: '#333' },
});
