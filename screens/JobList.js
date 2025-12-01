import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { jobs } from '../data/jobs';

export default function JobsList() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <FlatList
        data={jobs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('JobDetails', { job: item })}
          >
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.location}>{item.location}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F9F9F9' },
  card: { padding: 15, backgroundColor: '#fff', borderRadius: 12, marginBottom: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  company: { fontSize: 16, color: '#555' },
  location: { fontSize: 14, color: '#777' },
});
