import React from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView } from 'react-native';

const dummyApplications = [
  { id: '1', title: 'Software Engineer', status: 'Pending' },
  { id: '2', title: 'Graphic Designer', status: 'Reviewed' },
  { id: '3', title: 'Marketing Intern', status: 'Accepted' },
  { id: '4', title: 'Data Analyst', status: 'Rejected' },
  { id: '5', title: 'Janitor', status: 'Reviewed' },
];

export default function ApplicationStatus() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>My Applications</Text>

      <FlatList
        data={dummyApplications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer} // ensures padding at bottom
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false} // cleaner look
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  listContainer: {
    paddingBottom: 30, // ensures last items are visible
  },
  card: {
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  status: {
    fontSize: 16,
    color: '#2D9CDB',
    marginTop: 5,
  },
});
