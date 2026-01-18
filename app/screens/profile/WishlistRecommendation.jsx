import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  fetchUserWishlist,
  deleteWishlist,
  fetchTrailDetail,
  fetchRecommendation,
  fetchTrialsForUser,
} from '../../services/api';
import Stars from 'react-native-stars';
import MapView, {Marker} from 'react-native-maps';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAuth} from '../../context/AuthContext';

const WishlistRecommendation = () => {
  const navigation = useNavigation();
  const {uid} = useAuth();
  const [activeTab, setActiveTab] = useState('whereAmI');
  const [wishlistItems, setWishlistItems] = useState([]);
  const [recommendationItems, setRecommendationItems] = useState([]);
  const [trials, setTrials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mapMarkers, setMapMarkers] = useState([]);
  const [mapRegion, setMapRegion] = useState({
    latitude: 49.257618,
    longitude: -123.2887105,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });
  const [mapReady, setMapReady] = useState(false);
  const route = useRoute();
  const {label} = route.params;

  useEffect(() => {
    fetchWishlistData();
    fetchRecommendationData();
    fetchTrialForUsers();
  }, [label]);

  useEffect(() => {
    if (activeTab === 'trailsMap') {
      const items =
        label === 'Wishlist'
          ? wishlistItems
          : label === 'Recommendation'
          ? recommendationItems
          : label === 'My Trials'
          ? trials
          : [];

      const markers = items.map((item, index) => ({
        id: `${item.id}-${index}`,
        title: item.trailTitle,
        coordinate: {
          latitude: item.latitude,
          longitude: item.longitude,
        },
      }));

      setMapMarkers(markers);

      if (markers.length > 0) {
        console.log(markers, 'markers');
        const latitudes = markers.map(marker => marker.coordinate.latitude);
        const longitudes = markers.map(marker => marker.coordinate.longitude);

        const minLatitude = Math.min(...latitudes);
        const maxLatitude = Math.max(...latitudes);
        const minLongitude = Math.min(...longitudes);
        const maxLongitude = Math.max(...longitudes);

        const latitudeDelta = maxLatitude - minLatitude;
        const longitudeDelta = maxLongitude - minLongitude;

        const dynamicBuffer = Math.max(latitudeDelta, longitudeDelta) * 0.5;

        setMapRegion({
          latitude: (minLatitude + maxLatitude) / 2,
          longitude: (minLongitude + maxLongitude) / 2,
          latitudeDelta: latitudeDelta + dynamicBuffer,
          longitudeDelta: longitudeDelta + dynamicBuffer,
        });
      }
    }
  }, [wishlistItems, recommendationItems, activeTab]);

  const fetchWishlistData = async () => {
    try {
      setLoading(true);
      if (label === 'Wishlist' && uid) {
        const response = await fetchUserWishlist(uid);
        if (response?.success) {
          setWishlistItems(response.data);
          setLoading(false);
        } else {
          console.log('Failed to fetch wishlist details');
          setLoading(false);
        }
      }
    } catch (error) {
      setLoading(false);
      console.log('Error fetching wishlist:', error.message);
    }
  };

  const handleDeleteWishlist = itemId => {
    Alert.alert(
      'VanTrial',
      'Are you sure you want to remove this trial from your wishlist?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'OK',
          onPress: async () => {
            try {
              const response = await deleteWishlist(uid, itemId);
              if (response?.success) {
                Alert.alert(
                  'VanTrial',
                  'Trial removed from wishlist successfully!',
                );
                await fetchWishlistData();
              } else {
                Alert.alert(
                  'VanTrial',
                  'Failed to remove trial from wishlist.',
                );
              }
            } catch (error) {
              console.log('Failed to delete wishlist item:', error.message);
              Alert.alert('VanTrial', 'Failed to delete wishlist item.');
            }
          },
        },
      ],
    );
  };

  const fetchRecommendationData = async () => {
    try {
      setLoading(true);
      if (label === 'Recommendation' && uid) {
        const response = await fetchRecommendation(uid);
        if (response?.recommendedTrails) {
          setRecommendationItems(response?.recommendedTrails);
          setLoading(false);
        } else {
          console.log('Failed to fetch recommendation details');
          setLoading(false);
        }
      }
    } catch (error) {
      setLoading(false);
      console.log('Error fetching recommendation:', error.message);
    }
  };

  const fetchTrialForUsers = async () => {
    try {
      setLoading(true);
      if (label === 'My Trials' && uid) {
        const response = await fetchTrialsForUser(uid);
        if (response?.data) {
          setTrials(response?.data);
          setLoading(false);
        } else {
          console.log('Failed to fetch trials');
          setLoading(false);
        }
      }
    } catch (error) {
      setLoading(false);
      console.log('Error fetching recommendation:', error.message);
    }
  };

  const handleCardPress = async trailId => {
    try {
      const trailDetail = await fetchTrailDetail(trailId);
      console.log(trailDetail, 'traildetail');
      if (trailDetail?.success) {
        if (label === 'Wishlist') {
          navigation.navigate('TrailDetail', {
            trail: trailDetail.data,
            fromWishlist: true,
            fromRecommendation: false,
          });
        } else if (label === 'Recommendation') {
          navigation.navigate('TrailDetail', {
            trail: trailDetail.data,
            fromRecommendation: true,
            fromWishlist: false,
          });
        } else if (label === 'My Trials') {
          navigation.navigate('TrailDetail', {
            trail: trailDetail.data,
            fromtrials: true,
            fromRecommendation: false,
            fromWishlist: false,
          });
        }
      } else {
        Alert.alert('VanTrial', 'Failed to fetch trial details.');
      }
    } catch (error) {
      console.log('Failed to fetch trail details:', error.message);
      Alert.alert('VanTrial', 'Failed to fetch trial details.');
    }
  };

  const renderStars = rating => (
    <Stars
      default={rating}
      count={5}
      half={true}
      starSize={5}
      fullStar={
        <Image
          source={require('@/assets/icons/starFilled.png')}
          style={styles.starSize}
        />
      }
      emptyStar={
        <Image
          source={require('@/assets/icons/emptyStar.png')}
          style={styles.starSize}
        />
      }
      halfStar={
        <Image
          source={require('@/assets/icons/halfFillStar.png')}
          style={styles.starSize}
        />
      }
      disabled={true}
      update={val => console.log(val)}
    />
  );

  const handleMapLayout = () => {
    setMapReady(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/profileBg.png')}
        style={styles.ImageBackground}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() =>
              label === 'Wishlist' || label === 'My Trials'
                ? navigation.navigate('Profile')
                : navigation.navigate('HomeStack')
            }>
            <Image
              source={require('@/assets/icons/left.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{label}</Text>
        </View>

        {loading ? (
          <View style={styles.customActivityIndicator}>
            <ActivityIndicator size="large" color="#227851" />
          </View>
        ) : (
          <>
            {/* Buttons */}
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[
                  styles.button,
                  activeTab === 'whereAmI'
                    ? styles.activeButton
                    : styles.inactiveButton,
                ]}
                onPress={() => setActiveTab('whereAmI')}>
                <Image
                  source={require('@/assets/icons/location.png')}
                  style={[
                    styles.buttonIcon,
                    activeTab === 'whereAmI' && styles.activeButtonColor,
                  ]}
                />
                <Text
                  style={[
                    styles.buttonText,
                    activeTab === 'whereAmI' && styles.activeButtonText,
                  ]}>
                  Where am I?
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.button,
                  activeTab === 'trailsMap'
                    ? styles.activeButton
                    : styles.inactiveButton,
                ]}
                onPress={() => setActiveTab('trailsMap')}>
                <Image
                  source={require('@/assets/icons/map.png')}
                  style={[
                    styles.trailsMapIcon,
                    activeTab === 'trailsMap' &&
                      styles.activeTrailsMapButtonColor,
                  ]}
                />
                <Text
                  style={[
                    styles.buttonText,
                    activeTab === 'trailsMap' && styles.activeButtonText,
                  ]}>
                  Trials Map
                </Text>
              </TouchableOpacity>
            </View>

            {/* Conditionally Render Content */}
            {activeTab === 'whereAmI' ? (
              <ScrollView
                contentContainerStyle={styles.wishlistContainer}
                showsVerticalScrollIndicator={false}>
                {(label === 'Wishlist' && wishlistItems.length === 0) ||
                (label === 'Recommendation' &&
                  recommendationItems.length === 0) ||
                (label === 'My Trials' && trials.length === 0) ? (
                  <View style={styles.noTrialsFoundContainer}>
                    <Text style={styles.noTrialsFoundText}>
                      No trials found
                    </Text>
                  </View>
                ) : (
                  (label === 'Wishlist'
                    ? wishlistItems
                    : label === 'Recommendation'
                    ? recommendationItems
                    : trials
                  ).map(item => (
                    <TouchableOpacity
                      key={item.id}
                      onPress={() => handleCardPress(item.id)}
                      style={styles.card}>
                      <View style={styles.imageContainer}>
                        <Image
                          source={{
                            uri: `https://api.trailfinder.ibartstech.com/${item?.imageUri}`,
                          }}
                          style={styles.cardImage}
                        />
                      </View>
                      <View style={styles.cardContent}>
                        <View style={styles.titleRatingContainer}>
                          <Text style={styles.cardTitle}>
                            {item.trailTitle}
                          </Text>
                          <View style={styles.ratingContainer}>
                            {renderStars(item.rating)}
                          </View>
                        </View>
                      </View>
                      {label === 'Wishlist' && (
                        <TouchableOpacity
                          style={styles.heartIconContainer}
                          onPress={() => handleDeleteWishlist(item.id)}>
                          <Image
                            source={require('@/assets/icons/wishlist.png')}
                            style={styles.heartIcon}
                          />
                        </TouchableOpacity>
                      )}
                    </TouchableOpacity>
                  ))
                )}
              </ScrollView>
            ) : (
              <MapView
                style={styles.map}
                region={mapRegion}
                onLayout={handleMapLayout}>
                {mapMarkers.map(marker => (
                  <Marker
                    key={marker.id}
                    coordinate={marker.coordinate}
                    title={marker.title}
                  />
                ))}
              </MapView>
            )}
          </>
        )}
      </ImageBackground>
    </SafeAreaView>
  );
};

export default WishlistRecommendation;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ImageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: '3%',
    paddingHorizontal: '3%',
    marginTop: 20,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 15,
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#227851',
    borderWidth: 2,
    borderColor: '#227851',
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#227851',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    width: '100%',
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 5,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    width: '48%',
    justifyContent: 'space-between',
  },
  activeButton: {
    backgroundColor: '#227851',
  },
  inactiveButton: {
    backgroundColor: '#E6E6E6',
  },
  buttonIcon: {
    width: 28,
    height: 28,
    tintColor: '#404040',
  },
  trailsMapIcon: {
    width: 28,
    height: 28,
    tintColor: '#404040',
  },
  buttonText: {
    fontSize: 19,
    color: '#404040',
  },
  activeButtonText: {
    color: '#fff',
  },
  activeButtonColor: {
    tintColor: '#fff',
  },
  activeTrailsMapButtonColor: {
    tintColor: '#fff',
  },
  wishlistContainer: {
    padding: 15,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 5,
    marginBottom: 15,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  imageContainer: {
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  cardImage: {
    width: '100%',
    height: 180,
    borderRadius: 5,
    resizeMode: 'cover',
  },
  cardContent: {
    paddingHorizontal: 10,
    paddingTop: 10,
    // padding: 13,
  },
  titleRatingContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    width: '50%',
  },
  ratingContainer: {
    flexDirection: 'row',
    height: 60,
  },
  heartIconContainer: {
    position: 'absolute',
    top: 15,
    right: 10,
    borderRadius: 15,
    padding: 5,
  },
  heartIcon: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
    tintColor: '#FE5555',
  },
  trailsMapContainer: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  map: {
    width: '100%',
    height: '100%',
  },
  customActivityIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{scale: 2}],
  },
  starSize: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  noTrialsFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: '70%',
  },
  noTrialsFoundText: {
    fontSize: 24,
    color: '#000000',
  },
});
