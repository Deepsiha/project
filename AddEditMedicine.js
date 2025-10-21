// MediTrackFrontend/screens/AddEditMedicine.js
import React, { useState } from 'react';
import { View, TextInput, Button, Alert } from 'react-native';
import API from '../api';

export default function AddEditMedicine({ navigation, route }) {
  const existing = route.params?.med;
  const [name, setName] = useState(existing?.name ?? '');
  const [price, setPrice] = useState(existing?.price?.toString() ?? '');
  const [quantity, setQuantity] = useState(existing?.quantity?.toString() ?? '');
  const [description, setDescription] = useState(existing?.description ?? '');

  const save = async () => {
    try {
      const payload = { name, price: Number(price), quantity: Number(quantity), description };
      if (existing) {
        await API.put(`/medicines/${existing._id}`, payload);
        Alert.alert('Updated');
      } else {
        await API.post('/medicines', payload);
        Alert.alert('Created');
      }
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Save failed', err.response?.data?.message || 'Server error');
    }
  };

  return (
    <View style={{ padding: 10 }}>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Quantity" value={quantity} onChangeText={setQuantity} keyboardType="numeric" style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={{ borderWidth:1, padding:8, marginBottom:8 }} />
      <Button title="Save" onPress={save} />
    </View>
  );
}
