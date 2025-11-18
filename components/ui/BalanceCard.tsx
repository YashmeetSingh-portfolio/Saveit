import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, } from 'react-native';
import Slider from '@react-native-community/slider';



export default function BalanceCard() {
  const [balance, setBalance] = useState(0);
  const [inputAmount, setInputAmount] = useState(0);

  const handleAdd = () => {
    if (!inputAmount) return;
    setBalance(balance + Number(inputAmount));
    setInputAmount(0);
  };

  const handleRemove = () => {
    if (!inputAmount) return;
    setBalance(balance - Number(inputAmount));
    setInputAmount(0);
  };

  return (
    <View style={styles.card}>
      
      {/* Balance Heading */}
      <Text style={styles.label}>Current Balance</Text>
      <Text style={styles.balance}>₹ {balance.toLocaleString()}</Text>

      {/* Slider */}
      <Slider
        style={{ width: '95%', height: 40 }}
        minimumValue={0}
        maximumValue={50000}
        step={100}
        minimumTrackTintColor="#FFD369"
        maximumTrackTintColor="#ffffff60"
        thumbTintColor="#FFD369"
        value={Number(inputAmount)}
        onValueChange={(v: React.SetStateAction<number>) => setInputAmount(v)}
      />

      {/* Amount Input */}
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        placeholder="Enter amount"
        placeholderTextColor="#ffffff70"
        value={inputAmount.toString()}
        onChangeText={(text) => setInputAmount(text.replace(/[^0-9]/g, ''))}
      />

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable style={[styles.button, styles.addButton]} onPress={handleAdd}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.removeButton]} onPress={handleRemove}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    height: 250,
    width: '88%',
    backgroundColor: '#2e07b8',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },

  label: {
    color: '#ffffffaa',
    fontSize: 14,
    marginBottom: 2,
  },

  balance: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },

  input: {
    width: '90%',
    height: 45,
    borderWidth: 1,
    borderColor: '#ffffff40',
    color: '#fff',
    paddingHorizontal: 12,
    borderRadius: 10,
    marginTop: 10,
    fontSize: 16,
  },

  buttonContainer: {
    flexDirection: 'row',
    marginTop: 15,
    width: '70%',
    justifyContent: 'space-between',
  },

  button: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },

  addButton: {
    backgroundColor: '#44dd77',
  },

  removeButton: {
    backgroundColor: '#ff5555',
  },

  buttonText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
  },
});
