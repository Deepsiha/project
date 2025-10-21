// MediTrackFrontend/screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import API from '../api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const doLogin = async () => {
    try {
      const res = await API.post('/auth/login', { email, password });
      await AsyncStorage.setItem('token', res.data.token);
      await AsyncStorage.setItem('user', JSON.stringify(res.data.user));
      if (res.data.user.role === 'Customer') navigation.replace('CustomerHome');
      else navigation.replace('PharmacyHome');
    } catch (err) {
      console.error(err);
      Alert.alert('Login failed', err.response?.data?.message || 'Server error');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={{ borderWidth:1, padding:8, marginBottom:10 }} />
      <Button title="Login" onPress={doLogin} />
      <View style={{ height: 10 }} />
      <Button title="Register" onPress={()=> navigation.navigate('Register')} />
    </View>
  );
}
