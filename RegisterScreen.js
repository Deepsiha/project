// MediTrackFrontend/screens/RegisterScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, Picker } from 'react-native';
import API from '../api';

export default function RegisterScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Customer');

  const doRegister = async () => {
    try {
      const res = await API.post('/auth/register', { name, email, password, role });
      Alert.alert('Registered', 'Please login');
      navigation.replace('Login');
    } catch (err) {
      console.error(err);
      Alert.alert('Register failed', err.response?.data?.message || 'Server error');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Register</Text>
      <TextInput placeholder="Name" value={name} onChangeText={setName} style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <Text>Role</Text>
      {/* Simple role picker */}
      <View style={{ borderWidth:1, marginBottom:10 }}>
        <Picker selectedValue={role} onValueChange={v => setRole(v)}>
          <Picker.Item label="Customer" value="Customer" />
          <Picker.Item label="Pharmacy Owner" value="PharmacyOwner" />
        </Picker>
      </View>
      <Button title="Register" onPress={doRegister} />
    </View>
  );
}
