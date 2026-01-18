import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Image, ImageBackground, FlatList, TouchableOpacity, ActivityIndicator, useColorScheme, BackHandler, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import TrailCard from '../../components/TrailCard';
import { fetchTop5Trails } from '../../services/api';
import { useFocusEffect } from '@react-navigation/native';
import { useAuth } from '../../context/AuthContext';

const Home = ({ navigation }) => {
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  const [trails, setTrails] = useState([]);
  const [loading, setLoading] = useState(true);
  const colorScheme = useColorScheme();

  useEffect(() => {
    const loadTrails = async () => {
      try {
        const data = await fetchTop5Trails();
        console.log(data)
        if (data) {
          setTrails(data.data);
        }
      } catch (error) {
        console.log('Failed to fetch trails:', error);
      } finally {
        setLoading(false);
      }
    };
    loadTrails();
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        Alert.alert(
          'VanTrial',
          'Are you sure you want to exit the app?',
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: () => BackHandler.exitApp(),
            },
          ],
          { cancelable: false }
        );
        return true;
      };

      BackHandler.addEventListener('hardwareBackPress', onBackPress);

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress);
    }, [])
  );

  const handleCardPress = (trail) => {
    navigation.navigate('TrailDetail', { trail });
  };

  const handleRecommendationPress = () => {
    if (isLoggedIn) {
      navigation.navigate('Wishlist', { label: 'Recommendation' });
    } else {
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
  };

  const handleNotificationPress = () => {
      navigation.navigate('ComingSoon');
  };
  const handleAddTrailPress = () => {
    if (isLoggedIn) {
      navigation.navigate('AddTrail');
    } else {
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
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#00ff00" style={styles.loader} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} showsVerticalScrollIndicator={false}>
      <ImageBackground source={require('@/assets/images/home.png')} style={styles.ImageBackground}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>VanTrial</Text>
          <TouchableOpacity onPress={handleAddTrailPress} style={styles.iconContainer}>
            <Image
              source={require('@/assets/icons/add.png')}
              style={styles.icons}
            />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleNotificationPress} style={styles.bellContainer}>
            <Image
              source={require('@/assets/icons/bell.png')}
              style={styles.bellIcon}
            />
          </TouchableOpacity>
        </View>
        <Text
          style={[
            styles.topTrailsTitle,
            colorScheme === 'dark' && { color: '#36454F' },
          ]}
        >
          Top 5 Trials
        </Text>
        <FlatList
          data={trails}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => handleCardPress(item)}>
              <TrailCard trail={item} />
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trailsList}
        />

        <TouchableOpacity onPress={handleRecommendationPress}>
          <View style={styles.recommendationContainer}>
            <ImageBackground
              source={require('@/assets/images/recommend.png')}
              style={styles.recommendationImageBackground}
              imageStyle={styles.recommendationImageStyle}
            >
              <View style={styles.recommendationTextContainer}>
                <Text style={styles.recommendationTitle}>Tailor Your Trials!</Text>
                <Text style={styles.recommendationSubtitle}>(Recommendation)</Text>
                <TouchableOpacity style={styles.recommendationButton} onPress={handleRecommendationPress}>
                  <Text style={styles.recommendationButtonText}>Explore</Text>
                </TouchableOpacity>
              </View>
            </ImageBackground>
          </View>
        </TouchableOpacity>

      </ImageBackground>
    </SafeAreaView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 50
  },
  ImageBackground: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: 'transparent',
    marginTop: 20,
    width: '100%'
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#227851',
  },
  iconContainer: {
    backgroundColor: '#227851',
    width: 33,
    height: 33,
    borderRadius: 33 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 'auto',
    marginRight: 20,
  },
  bellContainer: {
    backgroundColor: '#227851',
    width: 33,
    height: 33,
    borderRadius: 33 / 2,
    alignItems: 'center',
    justifyContent: 'center',
    // marginLeft: 'auto',
    // marginRight: 20,
  },
  icon: {
    width: 33,
    height: 33,
    resizeMode: 'contain',
  },
  bellIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  icons: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  topTrailsTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginHorizontal: 20,
    marginTop: 20,
    alignSelf: 'flex-start',
  },
  trailsList: {
    paddingHorizontal: 10,
    marginVertical: 20,
    marginTop: 30,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  recommendationContainer: {
    marginVertical: 20,
    paddingHorizontal: 10,
    width: '100%',
    alignSelf: 'center',
  },
  recommendationImageBackground: {
    width: '100%',
    height: 235,
    resizeMode: 'cover',
    justifyContent: 'flex-start',
    padding: 20,
    overflow: 'hidden',
    borderRadius: 5,
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
  recommendationImageStyle: {
    borderRadius: 5,
  },
  recommendationTextContainer: {
    alignItems: 'center',
    marginTop: '20%',
  },
  recommendationTitle: {
    fontSize: 37,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  recommendationSubtitle: {
    fontSize: 20,
    fontStyle: 'italic',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: -1, height: 1 },
    textShadowRadius: 10,
    textAlign: 'center',
  },
  recommendationButton: {
    position: 'absolute',
    top: -65,
    right: 10,
    backgroundColor: '#227851',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  recommendationButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
