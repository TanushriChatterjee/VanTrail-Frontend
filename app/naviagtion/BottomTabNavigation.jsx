import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Alert, Image } from 'react-native';
import HomeStackNavigator from './HomeStackNavigator';
import Profile from '../screens/profile/Profile';
import Search from '../screens/search/Search';
import Login from '../screens/auth/Login';
import { useAuth } from '../context/AuthContext';

const Tab = createBottomTabNavigator();

function BottomTabNavigation() {
  const { isLoggedIn, uid } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let iconName;
          let iconSize = focused ? 30 : 24;

          if (route.name === 'Home') {
            iconName = focused
              ? require('@/assets/icons/homes.png')
              : require('@/assets/icons/homeUf.png');
          } else if (route.name === 'Filter') {
            iconName = focused
              ? require('@/assets/icons/filterF.png')
              : require('@/assets/icons/filter.png');
          } else if (route.name === 'Profile') {
            iconName = focused
              ? require('@/assets/icons/profileF.png')
              : require('@/assets/icons/profiles.png');
          }

          return (
            <Image
              source={iconName}
              style={{ width: iconSize, height: iconSize, resizeMode: 'contain' }}
            />
          );
        },
        tabBarActiveTintColor: 'white',
        tabBarInactiveTintColor: 'white',
        tabBarLabelStyle: ({ focused }) => {
          let fontWeight = focused ? 'bold' : 'normal';
          let fontSize = focused ? 14 : 12;
          return {
            fontWeight: fontWeight,
            fontSize: fontSize,
          };
        },
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: {
          height: 65,
          backgroundColor: '#227851',
          position: 'absolute',
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
          shadowOffset: {
            height: 0,
            width: 0,
          },
          paddingBottom: 10,
          paddingTop: 10,
        },
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault(); 
            navigation.navigate('HomeStack', { screen: 'HomeStack' }); 
          },
        })}
      />
      <Tab.Screen name="Filter" component={Search} />

      <Tab.Screen
        name="Profile"
        component={isLoggedIn || uid ? Profile : Login}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            if (!isLoggedIn || !uid) {
              e.preventDefault();
              Alert.alert(
                'VanTrial',
                'You need to be logged in to access this feature. Redirect to login?',
                [
                  {
                    text: 'Cancel',
                    style: 'cancel',
                  },
                  {
                    text: 'Login',
                    onPress: () => navigation.navigate('Login'),
                  },
                ],
                { cancelable: false }
              );
            }
          },
        })}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigation;
