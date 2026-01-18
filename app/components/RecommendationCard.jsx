import React from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const RecommendationCard = () => {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('Wishlist', { label: 'Recommendation' });
  };

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/recommend.png')}
        style={styles.imageBackground}
        imageStyle={styles.imageStyle}
      >
        <TouchableOpacity style={styles.button} onPress={handlePress}>
          <Text style={styles.buttonText}>Explore</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.textContainer} onPress={handlePress}>
          <Text style={styles.title}>Tailor Your Trials!</Text>
          <Text style={styles.subtitle}>(Recommendation)</Text>
        </TouchableOpacity>
      </ImageBackground>
    </View>
  );
};

export default RecommendationCard;

const styles = StyleSheet.create({
  container: {
    width: '100%', 
    // marginLeft:"7%"
  },
  imageBackground: {
    width: '100%',
    height: 235,
    resizeMode: 'cover',
    justifyContent: 'space-between',
    padding: 20,
    overflow: 'hidden',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  imageStyle: {
    borderRadius: 5,
  },
  textContainer: {
    flex: 1,
    alignItems: 'center',
    paddingBottom: 10,
    marginTop: '10%',
  },
  title: {
    fontSize: 37,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 20,
    fontStyle: 'italic',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  button: {
    alignSelf: 'flex-end',
    backgroundColor: '#227851',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
