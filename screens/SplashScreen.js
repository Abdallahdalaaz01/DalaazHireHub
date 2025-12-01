import React, { useState, useRef, useEffect } from 'react';
import { View, Image, StyleSheet, TouchableOpacity, Text, Animated, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const splashImages = [
  require('../assets/images/splash1.png'),
  require('../assets/images/splash2.png'),
  require('../assets/images/splash3.png'),
];

const splashTexts = [
  "Welcome to Dalaaz HireHub",
  "Find the Best Jobs Near You",
  "Apply Easily & Get Hired Fast", // Splash 3 main text
];

const { width } = Dimensions.get('window');

export default function SplashScreen() {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);

  // Animated values
  const fadeAnim = useRef(new Animated.Value(0)).current; // for Splash 3
  const slideAnim = useRef(new Animated.Value(100)).current; // for Next button

  // Slide-in animation for Next button (Splash 1 & 2)
  useEffect(() => {
    if (index < splashImages.length - 1) {
      slideAnim.setValue(100); // start off-screen
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  }, [index]);

  // Fade-in animation for Splash 3
  useEffect(() => {
    if (index === splashImages.length - 1) {
      fadeAnim.setValue(0);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }).start();
    }
  }, [index]);

  const handleNext = () => {
    if (index < splashImages.length - 1) {
      setIndex(index + 1);
    }
  };

  const handleRoleSelect = (role) => {
    if (role === 'Employee') navigation.replace('JobsList');
    else navigation.replace('PostJobs'); // create PostJobs screen for Employers
  };

  return (
    <View style={styles.container}>
      <Image 
        source={splashImages[index]} 
        style={[styles.image, index === 2 && styles.imageLast]} 
        resizeMode="contain" 
      />

      {/* Splash text */}
      <Text style={[styles.caption, index === 2 && styles.captionLast]}>
        {splashTexts[index]}
      </Text>

      {/* Next button for Splash 1 & 2 with slide-in animation */}
      {index < splashImages.length - 1 && (
        <Animated.View style={{ transform: [{ translateY: slideAnim }] }}>
          <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
            <Text style={styles.nextText}>Next</Text>
          </TouchableOpacity>
        </Animated.View>
      )}

      {/* Role selection + subtitle on Splash 3 with fade-in */}
      {index === splashImages.length - 1 && (
        <Animated.View style={[styles.roleContainer, { opacity: fadeAnim }]}>
          <Text style={styles.roleCaption}>Who are you?</Text>
          <View style={styles.roles}>
            <TouchableOpacity style={styles.roleButton} onPress={() => handleRoleSelect('Employee')}>
              <Text style={styles.roleText}>Employee 👷‍♂️</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.roleButton} onPress={() => handleRoleSelect('Employer')}>
              <Text style={styles.roleText}>Employer 👔</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#fff', 
    justifyContent: 'flex-start', 
    alignItems: 'center',
    padding: 20,
  },

  image: { width: '80%', height: '50%', marginTop: 40 },
  imageLast: { height: '35%', marginTop: 60 },

  caption: {
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    color: '#333',
    marginTop: 20,
  },
  captionLast: {
    fontSize: 24,
    fontWeight: '700',
    marginTop: 40,
    marginBottom: 30,
  },

  nextButton: { 
    backgroundColor: '#2D9CDB',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
    alignSelf: 'center',
    marginBottom: 60,
  },
  nextText: { 
    color: '#fff', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },

  roleContainer: {
    position: 'absolute',
    bottom: 80,
    width: '100%',
    alignItems: 'center',
  },
  roleCaption: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 25,
  },
  roles: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
  roleButton: {
    backgroundColor: '#2D9CDB',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 12,
    marginHorizontal: 10,
  },
  roleText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
