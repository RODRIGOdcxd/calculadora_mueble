import React from 'react';
import { View, TextInput, Text, StyleSheet } from 'react-native';

type Props = {
  value: string;
  onChange: (text: string) => void;
  placeholder?: string;
};

export default function ImageUrlInput({ value, onChange, placeholder }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>URL de imagen</Text>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChange}
        placeholder={placeholder || 'https://...'}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 8 },
  label: { marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6 },
});
