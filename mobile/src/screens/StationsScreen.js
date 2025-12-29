
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { fetchStations } from '../api/client';

export default function StationsScreen() {
  const [stations, setStations] = useState([]);

  useEffect(() => {
    (async () => {
      try {
        const data = await fetchStations();
        setStations(data);
      } catch (e) {
        console.error(e);
      }
    })();
  }, []);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.text}>{item.address}</Text>
      <Text style={styles.text}>City: {item.city}</Text>
      <Text style={styles.text}>Price: ₹{item.pricePerKwh} / kWh</Text>
      <Text style={styles.text}>Ports: {item.availablePorts}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={stations}
        keyExtractor={item => item.id.toString()}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.text}>No stations loaded.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', padding: 12 },
  card: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  name: { color: '#22c55e', fontSize: 18, fontWeight: '600' },
  text: { color: '#e5e7eb', marginTop: 2 },
});
