import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

export default function Splash3({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require('../assets/images/splash3.png')} style={styles.image} />
      <Text style={styles.title}>For Job Seekers</Text>
      <Text style={styles.subtitle}>Apply for jobs, track your applications, and build your profile.</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Login')}>
        <Text style={styles.buttonText}>Get Started</Text>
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
