import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/Home/Home';
import TrailDetail from '../screens/Home/TrailDetail';
import ComingSoon from '../screens/Home/ComingSoon';
import AddTrail from '../screens/Home/AddTrail';

const Stack = createStackNavigator();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="HomeStack" component={Home} />
      <Stack.Screen name="TrailDetail" component={TrailDetail} />
      <Stack.Screen name="ComingSoon" component={ComingSoon} />
      <Stack.Screen name="AddTrail" component={AddTrail} />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;
