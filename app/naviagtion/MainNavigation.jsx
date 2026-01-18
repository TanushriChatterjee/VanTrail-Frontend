import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Login from '../screens/auth/Login';
import Signup from '../screens/auth/Signup';
import Splash from '../screens/auth/Splash';
import BottomTabNavigation from './BottomTabNavigation';
import Results from '../screens/search/Results';
import Wishlist from '../screens/profile/WishlistRecommendation';
import ViewMore from '../screens/Home/ViewMore';
import ForgotPassword from '../screens/auth/ForgotPassword';
import {useAuth} from '../context/AuthContext';

const Stack = createNativeStackNavigator();

const MainNavigation = () => {
  const {isLoggedIn, uid} = useAuth();

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{headerShown: false}}
        initialRouteName="Splash">
        <Stack.Screen name="Splash" component={Splash} />
        <Stack.Screen name="Main" component={BottomTabNavigation} />
        <Stack.Screen name="Results" component={Results} />
        <Stack.Screen name="ViewMore" component={ViewMore} />
        <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
        <Stack.Screen name="Signup" component={Signup} />

        {!isLoggedIn || !uid ? (
          <>
            <Stack.Screen name="Login" component={Login} />
          </>
        ) : (
          <>
            <Stack.Screen name="Wishlist" component={Wishlist} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default MainNavigation;
