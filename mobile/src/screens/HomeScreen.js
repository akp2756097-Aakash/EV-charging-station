
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';
import { predictBattery } from '../api/client';

export default function HomeScreen() {
  const [km, setKm] = useState('100');
  const [soc, setSoc] = useState('40');
  const [prediction, setPrediction] = useState(null);

  const handlePredict = async () => {
    try {
      const result = await predictBattery({
        current_soc: parseInt(soc, 10),
        cycles_used: 500,
        avg_temp: 32,
        fast_charges: 50,
      });
      setPrediction(result);
    } catch (e) {
      console.error(e);
    }
  };

  const distance = parseFloat(km) || 0;
  const evCost = ((distance / 6) * 8).toFixed(2);
  const petrolCost = ((distance / 15) * 105).toFixed(2);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>EVC Ward</Text>
      <Text style={styles.subtitle}>Smart EV Charging • Global Route Optimizer</Text>

      <Text style={styles.section}>Cost Comparison</Text>
      <TextInput
        style={styles.input}
        value={km}
        onChangeText={setKm}
        keyboardType="numeric"
        placeholder="Distance in km"
      />
      <Text style={styles.text}>EV Cost ≈ ₹{evCost}</Text>
      <Text style={styles.text}>Petrol/Diesel Cost ≈ ₹{petrolCost}</Text>
      <Text style={styles.saving}>Saving ≈ ₹{(petrolCost - evCost).toFixed(2)}</Text>

      <Text style={styles.section}>Battery Health (AI)</Text>
      <TextInput
        style={styles.input}
        value={soc}
        onChangeText={setSoc}
        keyboardType="numeric"
        placeholder="Current SoC (%)"
      />
      <Button title="Predict Health" onPress={handlePredict} />

      {prediction && (
        <View style={styles.card}>
          <Text style={styles.text}>Health: {prediction.health_percent}%</Text>
          <Text style={styles.text}>Suggested Limit: {prediction.suggested_soc_limit}%</Text>
          <Text style={styles.text}>Risk: {prediction.risk_level}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', padding: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#22c55e' },
  subtitle: { color: '#9ca3af', marginBottom: 16 },
  section: { marginTop: 16, fontSize: 18, color: '#e5e7eb', fontWeight: '600' },
  input: {
    marginTop: 8,
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#0f172a',
    color: '#e5e7eb',
  },
  text: { color: '#e5e7eb', marginTop: 4 },
  saving: { color: '#22c55e', marginTop: 4 },
  card: {
    marginTop: 12,
    padding: 12,
    borderRadius: 12,
    backgroundColor: '#0f172a',
  },
});
