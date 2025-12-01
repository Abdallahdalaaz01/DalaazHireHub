import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Button, ScrollView, Alert } from 'react-native';

export default function JobDetails({ route }) {
  const { job } = route.params;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [resume, setResume] = useState('');

  const handleApply = () => {
    if (!name || !email || !resume) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    Alert.alert('Success', `You applied for ${job.title}!`);
    setName('');
    setEmail('');
    setResume('');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.company}>{job.company}</Text>
      <Text style={styles.location}>{job.location}</Text>
      <Text style={styles.salary}>{job.salary}</Text>
      <Text style={styles.description}>{job.description}</Text>

      <View style={styles.form}>
        <Text style={styles.formHeading}>Apply for this Job</Text>
        <TextInput
          style={styles.input}
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          style={[styles.input, { height: 100 }]}
          placeholder="Paste Resume or write a summary"
          multiline
          value={resume}
          onChangeText={setResume}
        />
        <Button title="Apply Now" onPress={handleApply} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F9F9F9' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 5 },
  company: { fontSize: 18, color: '#555', marginBottom: 3 },
  location: { fontSize: 16, color: '#777', marginBottom: 3 },
  salary: { fontSize: 16, color: '#2D9CDB', marginBottom: 10 },
  description: { fontSize: 16, marginBottom: 20 },
  form: { marginTop: 20, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#ccc' },
  formHeading: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  input: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ccc',
  },
});
