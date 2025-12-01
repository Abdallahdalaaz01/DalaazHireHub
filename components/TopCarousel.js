import React, { useRef } from 'react';
import { View, Text, FlatList, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import { jobs } from '../data/jobs';
import { useNavigation } from '@react-navigation/native';

const { width: screenWidth } = Dimensions.get('window');

const carouselImages = [
  require('../assets/images/splash1.png'),
  require('../assets/images/splash2.png'),
  require('../assets/images/splash3.png'),
];

export default function JobsList() {
  const navigation = useNavigation();
  const carouselRef = useRef(null);

  const renderCarouselItem = ({ item }) => (
    <Image source={item} style={styles.carouselImage} resizeMode="cover" />
  );

  return (
    <View style={styles.container}>
      {/* Top Carousel */}
      <Carousel
        ref={carouselRef}
        data={carouselImages}
        renderItem={renderCarouselItem}
        sliderWidth={screenWidth}
        itemWidth={screenWidth * 0.9}
        loop
        autoplay
        autoplayDelay={2000}
        autoplayInterval={3000}
      />

      {/* Jobs List */}
      <FlatList
        data={jobs}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('JobDetails', { job: item })}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.company}>{item.company}</Text>
            <Text style={styles.location}>{item.location}</Text>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9F9F9', paddingTop: 10 },
  carouselImage: { width: '100%', height: 180, borderRadius: 12, marginBottom: 15 },
  card: { padding: 15, backgroundColor: '#fff', borderRadius: 12, marginBottom: 10, marginHorizontal: 10 },
  title: { fontSize: 18, fontWeight: 'bold' },
  company: { fontSize: 16, color: '#555' },
  location: { fontSize: 14, color: '#777' },
});
