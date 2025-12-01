import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ApplicationsProvider } from './context/ApplicationContext';
import AppNavigator from './screens/AppNavigator';

export default function App() {
  return (
    <ApplicationsProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </ApplicationsProvider>
  );
}
