// MediTrackFrontend/App.js
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import CustomerHome from './screens/CustomerHome';
import PharmacyHome from './screens/PharmacyHome';
import MedicineList from './screens/MedicineList';
import MyMedicines from './screens/MyMedicines';
import AddEditMedicine from './screens/AddEditMedicine';

const Stack = createNativeStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState('Login');

  useEffect(() => {
    (async () => {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role === 'Customer') setInitialRoute('CustomerHome');
        else setInitialRoute('PharmacyHome');
      }
    })();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute}>
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="CustomerHome" component={CustomerHome} options={{ title: 'Customer' }} />
        <Stack.Screen name="PharmacyHome" component={PharmacyHome} options={{ title: 'Pharmacy Owner' }} />
        <Stack.Screen name="MedicineList" component={MedicineList} options={{ title: 'Medicines' }} />
        <Stack.Screen name="MyMedicines" component={MyMedicines} options={{ title: 'My Medicines' }} />
        <Stack.Screen name="AddEditMedicine" component={AddEditMedicine} options={{ title: 'Add / Edit Medicine' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
