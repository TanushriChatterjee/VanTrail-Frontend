import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {Ui} from '@/common/style';
import {useNavigation, useRoute} from '@react-navigation/native';
import {
  fetchFilteredTrails,
  createWishlist,
  deleteWishlist,
  fetchUserWishlist,
  fetchTrailDetail,
} from '../../services/api';
import Stars from 'react-native-stars';
import {useAuth} from '../../context/AuthContext';

const Results = () => {
  const navigation = useNavigation();
  const {uid} = useAuth();
  const route = useRoute();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isGridView, setIsGridView] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrails = async () => {
      try {
        setLoading(true);
        const filters = route.params.filters || {};
        console.log(filters, 'filters in Results');
        const filteredTrails = await fetchFilteredTrails(filters);

        if (uid) {
          const wishlistData = await fetchUserWishlist(uid);
          const trailsWithWishlistStatus = filteredTrails.data.map(trail => ({
            ...trail,
            liked: wishlistData.data.some(
              wishlistItem => wishlistItem.id === trail.id,
            ),
          }));
          setWishlistItems(trailsWithWishlistStatus);
        } else {
          const trailsWithWishlistStatus = filteredTrails.data.map(trail => ({
            ...trail,
            liked: false,
          }));
          setWishlistItems(trailsWithWishlistStatus);
        }

        setLoading(false);
      } catch (error) {
        console.log('Error fetching trails:', error);
        setLoading(false);
      }
    };

    fetchTrails();
  }, [route.params.filters, uid]);

  const handleBackPress = () => {
    navigation.navigate('Filter');
  };

  const handleLikeToggle = trailId => {
    if (!uid) {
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
      );
      return;
    }

    const selectedTrail = wishlistItems.find(item => item.id === trailId);

    if (selectedTrail.liked) {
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
            onPress: () => toggleWishlist(trailId, false),
          },
        ],
      );
    } else {
      Alert.alert(
        'VanTrial',
        'Do you want to add this trial to your wishlist?',
        [
          {
            text: 'Cancel',
            style: 'cancel',
          },
          {
            text: 'OK',
            onPress: () => toggleWishlist(trailId, true),
          },
        ],
      );
    }
  };

  const toggleWishlist = async (trailId, shouldAdd) => {
    try {
      if (!uid) {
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
        );
      }

      const updatedItems = wishlistItems.map(item => {
        if (item.id === trailId) {
          const newLikedStatus = shouldAdd;
          if (newLikedStatus) {
            createWishlist(uid, trailId)
              .then(response => {
                if (response.success) {
                  Alert.alert(
                    'VanTrial',
                    'Trial added to wishlist successfully!',
                  );
                } else {
                  Alert.alert('VanTrial', 'Failed to add trial to wishlist.');
                }
              })
              .catch(error => {
                console.log('Failed to add trial to wishlist:', error);
                Alert.alert('VanTrial', 'Failed to add trial to wishlist.');
              });
          } else {
            deleteWishlist(uid, trailId)
              .then(response => {
                if (response.success) {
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
              })
              .catch(error => {
                console.log('VanTrial to remove trial from wishlist:', error);
                Alert.alert(
                  'VanTrial',
                  'Failed to remove trial from wishlist.',
                );
              });
          }

          return {...item, liked: newLikedStatus};
        }
        return item;
      });

      setWishlistItems(updatedItems);
    } catch (error) {
      console.log('Failed to update wishlist:', error);
      Alert.alert('VanTrial', 'Failed to update wishlist.');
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
    />
  );

  const handleCardPress = async trailId => {
    try {
      const trailDetail = await fetchTrailDetail(trailId);
      if (trailDetail?.success) {
        navigation.navigate('TrailDetail', {
          trail: trailDetail.data,
          fromFilter: true,
        });
      }
    } catch (error) {
      console.log('Failed to fetch trail details:', error.message);
      Alert.alert('VanTrial', 'Failed to fetch trail details.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/profileBg.png')}
        style={styles.ImageBackground}>
        <View style={styles.headerContainer}>
          <TouchableOpacity
            style={styles.iconContainer}
            onPress={handleBackPress}>
            <Image
              source={require('@/assets/icons/left.png')}
              style={styles.left}
            />
          </TouchableOpacity>
          <Text style={[Ui.textExtraLarge, Ui.textGreen, Ui.bold]}>Result</Text>
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[styles.toggleButton, !isGridView && styles.activeToggle]}
              onPress={() => setIsGridView(false)}>
              <Image
                source={require('@/assets/icons/grid.png')}
                style={styles.toggleIcon}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.toggleButton, isGridView && styles.activeToggle]}
              onPress={() => setIsGridView(true)}>
              <Image
                source={require('@/assets/icons/flex.png')}
                style={styles.toggleIcon}
              />
            </TouchableOpacity>
          </View>
        </View>
        {loading ? (
          <View style={styles.customActivityIndicator}>
            <ActivityIndicator size="large" color="#227851" />
          </View>
        ) : wishlistItems.length === 0 ? (
          <View style={styles.noTrialsFoundContainer}>
            <Text style={styles.noTrialsFoundText}>No trials found</Text>
          </View>
        ) : (
          <ScrollView
            contentContainerStyle={styles.wishlistContainer}
            showsVerticalScrollIndicator={false}>
            <View
              style={[
                styles.itemsContainer,
                isGridView && styles.gridContainer,
              ]}>
              {wishlistItems.map(item => (
                <TouchableOpacity
                  key={item.id}
                  style={[styles.card, isGridView && styles.gridCard]}
                  onPress={() => handleCardPress(item.id)}>
                  <View style={styles.imageContainer}>
                    <Image
                      source={{
                        uri: `https://api.trailfinder.ibartstech.com/${item?.imageUri}`,
                      }}
                      style={styles.cardImage}
                    />
                  </View>
                  <View style={styles.cardContent}>
                    <View
                      style={[
                        styles.titleRatingContainer,
                        isGridView ? styles.columnLayout : styles.rowLayout,
                      ]}>
                      <Text style={styles.cardTitle} numberOfLines={1}>
                        {item.trailTitle}
                      </Text>
                      <View style={styles.ratingContainer}>
                        {renderStars(item.rating)}
                      </View>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.heartIconContainer}
                    onPress={() => handleLikeToggle(item.id)}>
                    {item.liked ? (
                      <Image
                        source={require('@/assets/icons/wishlist.png')}
                        style={styles.heartIcon}
                      />
                    ) : (
                      <Image
                        source={require('@/assets/icons/heart.png')}
                        style={styles.heartIcon}
                      />
                    )}
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Results;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 1,
  },
  ImageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'relative',
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 20,
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  iconContainer: {
    padding: 10,
    backgroundColor: '#227851',
    borderRadius: 5,
  },
  left: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#D9D9D9',
    borderRadius: 20,
    padding: 3,
    width: 90,
    height: 40,
  },
  toggleButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  activeToggle: {
    backgroundColor: '#227851',
    borderRadius: 20,
  },
  inactiveToggle: {
    backgroundColor: '#D9D9D9',
  },
  toggleIcon: {
    width: 20,
    height: 20,
    tintColor: '#fff',
  },
  wishlistContainer: {
    padding: 15,
  },
  itemsContainer: {
    flexDirection: 'column',
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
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
  gridCard: {
    width: '48%',
    marginBottom: 15,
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
    padding: 13,
  },
  titleRatingContainer: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  columnLayout: {
    flexDirection: 'column',
  },
  rowLayout: {
    flexDirection: 'row',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 5,
    width: '50%',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  starText: {
    fontSize: 18,
    color: '#FFB800',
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
    marginTop: 50,
  },
  noTrialsFoundText: {
    fontSize: 24,
    color: '#000000',
  },
});
