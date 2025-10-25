import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from './pages/Homepage';
import RegisterPage from './pages/RegisterPage';
import ReviewPage from './pages/ReviewPage';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="HomePage">
        <Stack.Screen name="HomePage" component={HomePage} options={{ title: 'Home' }} />
        <Stack.Screen name="RegisterPage" component={RegisterPage} options={{ title: 'Register' }} />
        <Stack.Screen name="ReviewPage" component={ReviewPage} options={{ title: 'Review' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
