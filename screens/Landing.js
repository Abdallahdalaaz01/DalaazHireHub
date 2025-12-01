import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import JobCard from '../components/JobCard';
import { jobs } from '../data/jobs';

export default function Landing({ navigation }) {
  const featuredJobs = jobs.filter(job => job.featured);

  const ListHeaderComponent = () => (
    <View>
      <Text style={styles.heading}>Featured Jobs</Text>
      <FlatList
        data={featuredJobs}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => (
          <JobCard job={item} onPress={() => navigation.navigate('JobDetails', { job: item })} />
        )}
      />
      <Text style={styles.heading}>All Jobs</Text>
    </View>
  );

  return (
    <FlatList
      data={jobs}
      keyExtractor={item => item.id}
      ListHeaderComponent={ListHeaderComponent}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <JobCard job={item} onPress={() => navigation.navigate('JobDetails', { job: item })} />
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#F9F9F9' },
  heading: { fontSize: 22, fontWeight: 'bold', marginVertical: 10 },
});
