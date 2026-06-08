import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, Alert } from 'react-native';
import ImageUrlInput from '../../components/ImageUrlInput';
import { addProduct } from '../../database/sqlite';

export default function AddProduct({ navigation }: any) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('0');
  const [imageUrl, setImageUrl] = useState('');

  function save() {
    const priceNum = parseFloat(price) || 0;
    if (!name) return Alert.alert('Nombre requerido');
    addProduct({ name, description, price: priceNum, imageUrl }, () => {
      navigation?.goBack?.();
    }, (err) => Alert.alert('Error', String(err)));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nombre</Text>
      <TextInput style={styles.input} value={name} onChangeText={setName} />

      <Text style={styles.label}>Descripción</Text>
      <TextInput style={styles.input} value={description} onChangeText={setDescription} />

      <Text style={styles.label}>Precio</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} keyboardType="numeric" />

      <ImageUrlInput value={imageUrl} onChange={setImageUrl} placeholder="https://..." />

      <Button title="Guardar" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6, marginBottom: 12 },
  label: { marginBottom: 4 },
});
