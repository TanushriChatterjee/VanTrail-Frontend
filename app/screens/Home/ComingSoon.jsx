import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, Image } from 'react-native';

const ComingSoon = () => {
  const navigation = useNavigation();
  
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Image source={require('@/assets/icons/left.png')} style={styles.backIcon} />
      </TouchableOpacity>
      <View style={styles.innerContainer}>
        <Text style={styles.text}>Coming Soon</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerContainer: {
    padding: 20
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#227851',
  },
  backButton: {
    position: 'absolute',  
    top: 80, 
    left: 15,
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#227851',
    borderWidth: 2,
    borderColor: '#227851',
    zIndex: 1, 
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
});

export default ComingSoon;
