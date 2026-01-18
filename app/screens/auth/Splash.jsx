import { StyleSheet, Text, StatusBar, TouchableOpacity, SafeAreaView, ImageBackground, Image } from 'react-native';
import React from 'react';
import { Ui } from '@/common/style';
import { useNavigation } from '@react-navigation/native';

const Splash = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView>
      <StatusBar backgroundColor="#287C56" />
      <ImageBackground source={require('@/assets/images/splash.png')} style={styles.ImageBackground}>
        <Image source={require('@/assets/icons/logo.png')} style={styles.logo} />
        <Text style={[Ui.textExtraLarge, Ui.textGreen, Ui.bold]}>VanTrial</Text>
        <Text style={[styles.text, Ui.textDark, Ui.textLarge]}>Discover and explore the best trails in the Great Vancouver Area!</Text>
        <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Main')}>
          <Text style={[Ui.textLarge, Ui.textGreen, Ui.bold]}>Start now</Text>
        </TouchableOpacity>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Splash;

const styles = StyleSheet.create({
  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    resizeMode: 'contain', // Note: `objectFit` is not a valid style property in React Native; use `resizeMode`.
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: 20
  },
  text: {
    marginTop: 20,
    alignSelf: 'center',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    position: 'absolute',
    bottom: 40,
    paddingHorizontal: 40
  }
});
