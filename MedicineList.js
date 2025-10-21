// MediTrackFrontend/screens/MedicineList.js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, TextInput } from 'react-native';
import API from '../api';

export default function MedicineList() {
  const [meds, setMeds] = useState([]);
  const [q, setQ] = useState('');

  const fetchMeds = async () => {
    try {
      const res = await API.get('/medicines', { params: { q } });
      setMeds(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchMeds(); }, [q]);

  return (
    <View style={{ padding: 10 }}>
      <TextInput placeholder="Search" value={q} onChangeText={setQ} style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <FlatList data={meds} keyExtractor={i => i._id} renderItem={({item}) => (
        <View style={{ borderWidth:1, padding:10, marginBottom:8 }}>
          <Text style={{ fontWeight:'bold' }}>{item.name}</Text>
          <Text>Price: ₹{item.price}</Text>
          <Text>Qty: {item.quantity}</Text>
          <Text>{item.description}</Text>
        </View>
      )} />
    </View>
  );
}
