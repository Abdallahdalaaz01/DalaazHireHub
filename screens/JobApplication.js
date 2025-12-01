import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';

export default function JobApplication({ route, navigation }) {
  const { job } = route.params;
  const [message, setMessage] = useState('');

  const handleApply = () => {
    Alert.alert('Application Submitted', `You applied for ${job.title}`);
    navigation.navigate('Landing');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Applying for:</Text>
      <Text style={styles.jobTitle}>{job.title}</Text>

      <Text style={styles.label}>Message to Employer:</Text>
      <TextInput
        style={styles.input}
        placeholder="Write a message..."
        multiline
        numberOfLines={4}
        value={message}
        onChangeText={setMessage}
      />

      <TouchableOpacity style={styles.button} onPress={handleApply}>
        <Text style={styles.buttonText}>Submit Application</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F9F9F9' },
  heading: { fontSize: 20, fontWeight: 'bold', marginBottom: 6 },
  jobTitle: { fontSize: 18, marginBottom: 20 },
  label: { fontSize: 16, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 12, padding: 10, textAlignVertical: 'top', marginBottom: 20 },
  button: { backgroundColor: '#2D9CDB', padding: 15, borderRadius: 25, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
});
