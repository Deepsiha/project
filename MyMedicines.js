// MediTrackFrontend/screens/MyMedicines.js
import React, { useEffect, useState } from 'react';
import { View, FlatList, Text, Button, Alert } from 'react-native';
import API from '../api';

export default function MyMedicines({ navigation }) {
  const [meds, setMeds] = useState([]);

  const fetchMeds = async () => {
    try {
      const res = await API.get('/medicines/my');
      setMeds(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchMeds(); }, []);

  const deleteMed = async (id) => {
    try {
      await API.delete(`/medicines/${id}`);
      Alert.alert('Deleted');
      fetchMeds();
    } catch (err) {
      Alert.alert('Delete failed', err.response?.data?.message || 'Server error');
    }
  };

  return (
    <View style={{ padding: 10 }}>
      <Button title="Add New" onPress={() => navigation.navigate('AddEditMedicine')} />
      <FlatList data={meds} keyExtractor={i => i._id} renderItem={({item}) => (
        <View style={{ borderWidth:1, padding:10, marginBottom:8 }}>
          <Text style={{ fontWeight:'bold' }}>{item.name}</Text>
          <Text>Price: ₹{item.price}</Text>
          <Text>Qty: {item.quantity}</Text>
          <Text>{item.description}</Text>
          <View style={{ flexDirection:'row', marginTop:8 }}>
            <Button title="Edit" onPress={() => navigation.navigate('AddEditMedicine', { med: item })} />
            <View style={{ width: 10 }} />
            <Button title="Delete" onPress={() => deleteMed(item._id)} />
          </View>
        </View>
      )} />
    </View>
  );
}
