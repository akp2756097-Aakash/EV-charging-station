
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function BookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bookings</Text>
      <Text style={styles.text}>Booking list & session history can be implemented here.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', padding: 16 },
  title: { color: '#22c55e', fontSize: 22, fontWeight: '600' },
  text: { color: '#e5e7eb', marginTop: 8 },
});
