import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Splash2({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/splash2.png')} style={styles.image} />
      <Text style={styles.title}>For Employers</Text>
      <Text style={styles.subtitle}>Post jobs and connect with talented candidates easily.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Splash3')}>
        <Text style={styles.buttonText}>Next →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  image: { width: 250, height: 250, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#2D9CDB' },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 30 },
  button: { backgroundColor: '#2D9CDB', paddingVertical: 12, paddingHorizontal: 50, borderRadius: 25 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
