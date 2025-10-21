// MediTrackFrontend/screens/PharmacyHome.js
import React from 'react';
import { View, Button } from 'react-native';

export default function PharmacyHome({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Button title="My Medicines" onPress={() => navigation.navigate('MyMedicines')} />
      <View style={{ height: 10 }} />
      <Button title="Add Medicine" onPress={() => navigation.navigate('AddEditMedicine')} />
    </View>
  );
}
