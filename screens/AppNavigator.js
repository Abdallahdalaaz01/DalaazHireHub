import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import JobsList from './JobList';
import JobDetails from './JobDetail';
import Register from './Register';
import Login from './Login';
import Landing from './Landing';
import SplashScreen from './SplashScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="SplashScreen">
      <Stack.Screen name="SplashScreen" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Landing" component={Landing} options={{ title: 'Landing' }} />
      <Stack.Screen name="JobsList" component={JobsList} options={{ title: 'Jobs' }} />
      <Stack.Screen name="JobDetails" component={JobDetails} options={{ title: 'Job Details' }} />
      <Stack.Screen name="Register" component={Register} options={{ title: 'Register' }} />
      <Stack.Screen name="Login" component={Login} options={{ title: 'Login' }} />
    </Stack.Navigator>
  );
}
