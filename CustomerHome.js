// MediTrackFrontend/screens/CustomerHome.js
import React from 'react';
import { View, Button } from 'react-native';

export default function CustomerHome({ navigation }) {
  return (
    <View style={{ padding: 20 }}>
      <Button title="Browse Medicines" onPress={() => navigation.navigate('MedicineList')} />
    </View>
  );
}
