import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  BackHandler,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Alert,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import Stars from 'react-native-stars';
import {useNavigation} from '@react-navigation/native';
import Allowed from '@/components/Allowed';
import {
  fetchTrailDetail,
  fetchUserWishlist,
  createWishlist,
  deleteWishlist,
  fetchReportById,
  fetchReViews,
} from '../../services/api';
import ReviewModal from '../../components/ReviewModal';
import {SafeAreaView} from 'react-native-safe-area-context';
import MapView, {Marker} from 'react-native-maps';
import Report from '../../components/Report';
import {useAuth} from '../../context/AuthContext';

const TrailDetail = ({route}) => {
  const {uid} = useAuth();
  const {trail, fromWishlist, fromRecommendation, fromFilter, fromtrials} =
    route.params;
  const id = trail?.id;
  const createdBy = trail?.userId;
  const rating = trail?.rating;
  const navigation = useNavigation();
  const [trails, setTrails] = useState(null);
  const [wishlistItems, setWishlistItems] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [isReportModalVisible, setReportModalVisible] = useState(false);
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [userHasReviewed, setUserHasReviewed] = useState(false);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reports, setReports] = useState([]);
  const [userHasReviewedReport, setUserHasReviewedReport] = useState(false);
  const [reportsLoading, setReportsLoading] = useState(true);
  const colorScheme = useColorScheme();

  const toggleModalVisibility = () => {
    setModalVisible(!isModalVisible);
  };

  const toggleReportModalVisibility = () => {
    setReportModalVisible(!isReportModalVisible);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await fetchTrailDetail(id);
        setTrails(data.data);

        const wishlistData = await fetchUserWishlist(uid);
        if (wishlistData?.success) {
          const isInWishlist = wishlistData.data.some(item => item?.id === id);
          setWishlistItems(isInWishlist);
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        console.log('Failed to fetch trial details:', error);
      }
    };

    fetchData();
  }, [id]);

  useEffect(() => {
    if (id) {
      const fetchReviews = async () => {
        try {
          setReviewsLoading(true);
          const response = await fetchReViews(id);
          setReviews(response.data);
          const userReview = response.data.find(
            review => review?.userId === uid,
          );
          setUserHasReviewed(!!userReview);
          setReviewsLoading(false);
        } catch (error) {
          setReviewsLoading(false);
          console.log('Failed to fetch reviews:', error);
        }
      };
      fetchReviews();
    }
  }, [id, uid]);

  useEffect(() => {
    if (uid && id) {
      const fetchReports = async () => {
        try {
          setReportsLoading(true);
          const response = await fetchReportById(uid, id);
          setReports(response.data);

          const userReport = response.data.find(
            report => report?.userId === uid && report?.trailId === id,
          );
          setUserHasReviewedReport(!!userReport);
          setReportsLoading(false);
        } catch (error) {
          setReportsLoading(false);
          console.log('Failed to fetch reports:', error.message);
        }
      };

      fetchReports();
    }
  }, [uid, id]);

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackButtonPressed,
    );
    return () => backHandler.remove();
  }, [fromWishlist, fromRecommendation, fromFilter, fromtrials]);

  const handleBackButtonPressed = () => {
    if (fromWishlist) {
      navigation.navigate('Wishlist', {label: 'Wishlist'});
    } else if (fromRecommendation) {
      navigation.navigate('Wishlist', {label: 'Recommendation'});
    } else if (fromFilter) {
      navigation.navigate('Results', {filters: {}});
    } else if (fromtrials) {
      navigation.navigate('Wishlist', {label: 'My Trials'});
    } else {
      navigation.navigate('HomeStack');
    }
    return true;
  };

  const allowedFeatures = [
    {
      id: 1,
      title: 'Public Transport',
      icon: require('@/assets/icons/transportation.png'),
      allowed: trails?.publicTransit,
    },
    {
      id: 2,
      title: 'Dog Friendly',
      icon: require('@/assets/icons/dog.png'),
      allowed: trails?.dogFriendly,
    },
    {
      id: 3,
      title: 'Difficulty',
      icon: require('@/assets/icons/difficulty.png'),
      allowed: trails?.difficulty,
    },
    {
      id: 4,
      title: 'Camping',
      icon: require('@/assets/icons/camping.png'),
      allowed: trails?.camping,
    },
    {
      id: 5,
      title: 'Time',
      icon: require('@/assets/icons/time.png'),
      allowed: trails?.time,
    },
    {
      id: 6,
      title: 'Round Trip',
      icon: require('@/assets/icons/roundTrip.png'),
      allowed: trails?.roundTrip,
    },
    {
      id: 7,
      title: 'Elevation Gain',
      icon: require('@/assets/icons/elevationGain.png'),
      allowed: trails?.elevationGain,
    },
    {
      id: 8,
      title: 'Season Year-around',
      icon: require('@/assets/icons/seasonYearAround.png'),
      allowed: trails?.season,
    },
    {
      id: 9,
      title: 'From Vancouver',
      icon: require('@/assets/icons/fromVancouver.png'),
      allowed: trails?.fromVancouver,
    },
  ];

  const handleWishlistToggle = async () => {
    try {
      if (uid) {
        const action = wishlistItems ? 'remove' : 'add';
        Alert.alert(
          `VanTrial`,
          `Are you sure you want to ${action} this trial ${
            action === 'add' ? 'to' : 'from'
          } your wishlist?`,
          [
            {
              text: 'Cancel',
              style: 'cancel',
            },
            {
              text: 'OK',
              onPress: async () => {
                if (wishlistItems) {
                  const result = await deleteWishlist(uid, trails?.id);
                  if (result?.success) {
                    setWishlistItems(false);
                    Alert.alert(
                      'VanTrial',
                      'Trial removed from wishlist successfully!',
                    );
                  } else {
                    Alert.alert(
                      'VanTrial',
                      'Failed to remove trial from wishlist.',
                    );
                  }
                } else {
                  const result = await createWishlist(uid, trails?.id);
                  if (result?.success) {
                    setWishlistItems(true);
                    Alert.alert(
                      'VanTrial',
                      'Trial added to wishlist successfully!',
                    );
                  } else {
                    Alert.alert('VanTrial', 'Failed to add trial to wishlist.');
                  }
                }
              },
            },
          ],
        );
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
          {cancelable: false},
        );
      }
    } catch (error) {
      console.log('Failed to update wishlist:', error);
      Alert.alert('VanTrial', 'Failed to update wishlist.');
    }
  };

  const handleBackButtonPress = () => {
    if (fromWishlist) {
      navigation.navigate('Wishlist', {label: 'Wishlist'});
    } else if (fromRecommendation) {
      navigation.navigate('Wishlist', {label: 'Recommendation'});
    } else if (fromFilter) {
      navigation.navigate('Results', {filters: {}});
    } else if (fromtrials) {
      navigation.navigate('Wishlist', {label: 'My Trials'});
    } else {
      navigation.navigate('HomeStack');
    }
  };

  console.log(trails, 'trals');
  const imageUri = {
    uri: `https://api.trailfinder.ibartstech.com/${trail?.imageUri}`,
  };
  const handleReadMore = () => {
    navigation.navigate('ViewMore', {
      details: trails?.details,
      imageUri: imageUri.uri,
      title: trails?.trailTitle,
      addImages: trails?.images,
    });
  };
  const truncatedDetails = trails?.details
    ? trails.details.split(' ').slice(0, 25).join(' ') + '...'
    : '';

  const refreshReviews = async () => {
    try {
      const response = await fetchReViews(id);
      setReviews(response.data);
      const userReview = response.data.find(review => review?.userId === uid);
      setUserHasReviewed(!!userReview);
    } catch (error) {
      console.log('Failed to fetch reviews after adding a new one:', error);
    }
  };

  const refreshReports = async () => {
    try {
      const response = await fetchReportById(uid, id);
      setReports(response.data);

      const userReport = response.data.find(
        report => report?.userId === uid && report?.trailId === id,
      );
      setUserHasReviewedReport(!!userReport);
    } catch (error) {
      console.log('Failed to fetch reports:', error.message);
    }
  };

  const handleReportAbuse = () => {
    toggleReportModalVisibility();
  };

  // Coordinates for the map
  const mapRegion = {
    latitude: trails?.latitude || 37.78825,
    longitude: trails?.longitude || -122.4324,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/profileBg.png')}
        style={styles.ImageBackground}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBackButtonPress}>
            <Image
              source={require('@/assets/icons/left.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          {!reportsLoading &&
            uid &&
            uid !== createdBy &&
            !userHasReviewedReport && (
              <TouchableOpacity
                style={styles.reportButton}
                onPress={handleReportAbuse}>
                <Text style={styles.reportButtonText}>Report</Text>
              </TouchableOpacity>
            )}
          {!reviewsLoading &&
            uid &&
            !(userHasReviewed || uid === createdBy) && (
              <TouchableOpacity
                style={styles.backButton}
                onPress={toggleModalVisibility}>
                <Image
                  source={require('@/assets/icons/review.png')}
                  style={styles.backIcon}
                />
              </TouchableOpacity>
            )}

          {isModalVisible && (
            <ReviewModal
              toggleModalVisibility={toggleModalVisibility}
              trailId={id}
              refreshReviews={refreshReviews}
            />
          )}
          {isReportModalVisible && (
            <Report
              toggleModalVisibility={toggleReportModalVisibility}
              trailId={id}
              refreshReports={refreshReports}
            />
          )}
        </View>

        {loading ? (
          <View style={styles.customActivityIndicator}>
            <ActivityIndicator size="large" color="#227851" />
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.main}>
              <Image source={imageUri} style={styles.image} />
              <View>
                <Text style={styles.title}>{trails?.trailTitle}</Text>
                <TouchableOpacity
                  style={styles.heartIconContainer}
                  onPress={handleWishlistToggle}>
                  {wishlistItems ? (
                    <Image
                      source={require('@/assets/icons/wishlist.png')}
                      style={[styles.heartIcon, {tintColor: 'red'}]}
                    />
                  ) : (
                    <Image
                      source={require('@/assets/icons/wishlist.png')}
                      style={[styles.heartIcon, {tintColor: 'grey'}]}
                    />
                  )}
                </TouchableOpacity>
              </View>
              <View style={styles.ratingContainer}>
                <Stars
                  default={rating}
                  count={5}
                  half={true}
                  starSize={30}
                  fullStar={
                    <Text style={styles.star}>
                      <Image
                        source={require('@/assets/icons/starFilled.png')}
                        style={styles.starSize}
                      />
                    </Text>
                  }
                  emptyStar={
                    <Text style={styles.star}>
                      <Image
                        source={require('@/assets/icons/emptyStar.png')}
                        style={styles.starSize}
                      />
                    </Text>
                  }
                  halfStar={
                    <Text style={styles.star}>
                      <Image
                        source={require('@/assets/icons/halfFillStar.png')}
                        style={styles.starSize}
                      />
                    </Text>
                  }
                  disabled={true}
                  update={val => console.log(val)}
                />
              </View>
              {trails?.details && (
                <Text style={styles.description}>
                  {trails.details ? (
                    <>
                      {truncatedDetails}{' '}
                      <Text style={styles.readMore} onPress={handleReadMore}>
                        Read more
                      </Text>
                    </>
                  ) : (
                    <Text></Text>
                  )}
                </Text>
              )}
            </View>
            <View style={styles.allowedBoxContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {allowedFeatures.map((feature, index) => (
                  <Allowed
                    key={index}
                    title={feature.title}
                    icon={feature.icon}
                    allowed={feature.allowed}
                    titleColor={colorScheme === 'dark' ? '#36454F' : '#888888'}
                    style={
                      index !== allowedFeatures.length - 1
                        ? styles.allowedFeature
                        : null
                    }
                  />
                ))}
              </ScrollView>
            </View>

            {/* Map Component */}
            <View style={styles.mapContainer}>
              <MapView style={styles.map} region={mapRegion} showsUserLocation>
                <Marker
                  id={trails?.id}
                  title={trails?.trailTitle}
                  coordinate={{
                    latitude: mapRegion.latitude,
                    longitude: mapRegion.longitude,
                  }}
                />
              </MapView>
            </View>

            <View style={styles.comments}>
              <Text
                style={[
                  styles.commentTitle,
                  colorScheme === 'dark' && {color: '#36454F'},
                ]}>
                Reviews
              </Text>
              {reviews.map(comment => (
                <View key={comment.id} style={styles.commentCard}>
                  <View style={styles.commentHeader}>
                    <View style={styles.avatar}>
                      <Text style={styles.avatarText}>
                        {comment.userName.charAt(0)}
                      </Text>
                    </View>
                    <View style={styles.commentInfo}>
                      <Text style={styles.userName}>{comment.userName}</Text>
                      <Text style={colorScheme === 'dark' && {color: 'black'}}>
                        {comment.time}
                      </Text>
                      <Stars
                        default={comment.star}
                        count={5}
                        half={true}
                        starSize={20}
                        fullStar={
                          <Image
                            source={require('@/assets/icons/starFilled.png')}
                            style={styles.commentStar}
                          />
                        }
                        emptyStar={
                          <Image
                            source={require('@/assets/icons/emptyStar.png')}
                            style={styles.commentStar}
                          />
                        }
                        halfStar={
                          <Image
                            source={require('@/assets/icons/halfFillStar.png')}
                            style={styles.commentStar}
                          />
                        }
                        disabled={true}
                      />
                    </View>
                  </View>
                  <Text style={styles.commentText}>{comment.review}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        )}
      </ImageBackground>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ImageBackground: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  image: {
    width: '100%',
    height: 380,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 30,
    marginVertical: 10,
    color: 'black',
    width: '70%',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  star: {
    color: '#FFB800',
    height: 40,
  },
  starSize: {
    width: 30,
    height: 30,
    resizeMode: 'contain',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: '3%',
    paddingHorizontal: '3%',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: '#227851',
    borderWidth: 2,
    borderColor: '#227851',
    marginTop: 20,
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  main: {
    marginHorizontal: '4%',
    marginTop: 20,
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
  },
  allowedBoxContainer: {
    flexDirection: 'row',
    marginTop: 20,
    paddingHorizontal: '2%',
    marginBottom: 20,
    gap: 4,
  },
  allowedFeature: {
    marginRight: 15,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginVertical: 10,
    color: 'black',
  },
  readMore: {
    color: '#5CA2EC',
    fontWeight: 'bold',
  },
  customActivityIndicator: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    transform: [{scale: 2}],
  },
  commentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  comments: {
    marginTop: '5%',
    marginHorizontal: '4%',
    marginBottom: 80,
  },
  commentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#227851',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  commentInfo: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 4,
  },
  commentStar: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  commentText: {
    fontSize: 14,
    color: 'black',
    lineHeight: 20,
    marginTop: 5,
  },
  mapContainer: {
    marginHorizontal: '4%',
    marginTop: 20,
    height: 200,
    borderRadius: 10,
    overflow: 'hidden',
  },
  map: {
    flex: 1,
  },
  horizontalScrollView: {
    marginHorizontal: '4%',
    marginTop: 10,
  },
  scrollFeature: {
    marginRight: 15,
  },
  reportButton: {
    position: 'absolute',
    bottom: 10,
    right: 80,
    padding: 10,
    backgroundColor: '#F33F3A',
    borderRadius: 5,
  },
  reportButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '900',
  },
});

export default TrailDetail;
