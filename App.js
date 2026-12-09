
import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();

function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);

  const calculatePay = () => {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      !hours.trim() ||
      !rate.trim() ||
      !taxRate.trim() ||
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 100
    ) {
      Alert.alert('Invalid Input', 'Please enter valid numbers.');
      return;
    }

    const regularPay = Math.min(h, 40) * r;
    const overtimePay = Math.max(h - 40, 0) * r * 1.5;
    const totalPay = regularPay + overtimePay;
    const taxAmount = regularPay * (t / 100);

    setPay(regularPay);
    setOvertime(overtimePay);
    setTotal(totalPay);
    setTax(taxAmount);
  };

  const reset = () => {
    setHours('');
    setRate('');
    setTaxRate('');
    setPay(0);
    setOvertime(0);
    setTotal(0);
    setTax(0);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Pay Calculator</Text>

      <Text style={styles.label}>Hours Worked</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hours worked"
        keyboardType="decimal-pad"
        value={hours}
        onChangeText={setHours}
      />

      <Text style={styles.label}>Hourly Rate ($)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter hourly rate"
        keyboardType="decimal-pad"
        value={rate}
        onChangeText={setRate}
      />

      <Text style={styles.label}>Tax Rate (%)</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter tax rate"
        keyboardType="decimal-pad"
        value={taxRate}
        onChangeText={setTaxRate}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={calculatePay}
      >
        <Text style={styles.buttonText}>Calculate Pay</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.resetButton]}
        onPress={reset}
      >
        <Text style={styles.buttonText}>Reset</Text>
      </TouchableOpacity>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>Payment Summary</Text>
        <Text style={styles.result}>
          Pay: ${pay.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Overtime Pay: ${overtime.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Total Pay: ${total.toFixed(2)}
        </Text>
        <Text style={styles.result}>
          Tax: ${tax.toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.buttonText}>About</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function AboutScreen({ navigation }) {
  return (
    <View style={styles.aboutContainer}>
      <Text style={styles.title}>About</Text>

      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>Student Information</Text>
        <Text style={styles.result}>Name: Pintoo Himani</Text>
        <Text style={styles.result}>Student ID: 101577789</Text>
        <Text style={styles.result}>Course: COMP3074</Text>
        <Text style={styles.result}>Assignment 2</Text>
        <Text style={styles.result}>React Native Pay Calculator</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>Back to Main</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Main"
          screenOptions={{
            headerStyle: { backgroundColor: '#174EA6' },
            headerTintColor: '#FFFFFF',
            drawerActiveTintColor: '#174EA6',
          }}
        >
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Pay Calculator' }}
          />
          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F1F5F9',
  },
  aboutContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#F1F5F9',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#174EA6',
    textAlign: 'center',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 6,
    color: '#222222',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 15,
    color: '#222222',
  },
  button: {
    backgroundColor: '#174EA6',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  resetButton: {
    backgroundColor: '#64748B',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultBox: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 10,
    marginVertical: 15,
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#174EA6',
    marginBottom: 12,
  },
  result: {
    fontSize: 17,
    color: '#222222',
    marginBottom: 10,
  },
});
