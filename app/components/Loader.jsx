import { StyleSheet, View, Image, ActivityIndicator, Text } from 'react-native';
import React from 'react';

const Loader = () => {
  return (
    <View style={styles.loaderContainer}>
      <Image source={require('@/assets/icons/logo.png')} style={styles.logo} />
      <ActivityIndicator size="large" color="#227851" style={styles.loaderRing} />
      <Text style={{ color: '#227851' }}>Loading......</Text>
    </View>
  );
};

export default Loader;

const styles = StyleSheet.create({
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
    zIndex: 9999, 
  },
  loaderRing: {
    width: 120, 
    height: 120,
  },
  logo: {
    width: 80, 
    height: 80, 
    resizeMode: 'contain', 
  },
});
