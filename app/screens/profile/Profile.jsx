import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ImageBackground,
  Alert,
  ActivityIndicator,
  useColorScheme,
} from 'react-native';
import CustomButton from '../../components/CustomButton';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useNavigation } from '@react-navigation/native';
import {
  fetchUserDetails,
  updateUserProfile,
  deleteUser,
} from '../../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from '../../context/AuthContext';

const Profile = () => {
  const { logout, uid } = useAuth();
  const [profileImage, setProfileImage] = useState(
    require('@/assets/images/profile.png'),
  );
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [currentAvatarUri, setCurrentAvatarUri] = useState('');
  const [loading, setLoading] = useState(true);
  const [imageLoading, setImageLoading] = useState(false);
  const navigation = useNavigation();
  const colorScheme = useColorScheme();

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        setLoading(true);
        const userDetails = await fetchUserDetails(uid);
        setUserName(userDetails.data.userName);
        setEmail(userDetails.data.email);
        setContact(userDetails.data.contact || '');

        if (userDetails.data.avatarUri) {
          const avatarUri = `https://api.trailfinder.ibartstech.com/${userDetails?.data?.avatarUri}`;
          setProfileImage({ uri: avatarUri });
          setCurrentAvatarUri(avatarUri);
        }
      } catch (error) {
        console.log('Error fetching user details:', error);
      } finally {
        setLoading(false);
      }
    };

    getUserDetails();
  }, []);

  const handleImagePicker = () => {
    Alert.alert(
      'VanTrial',
      'Choose an option to select an image',
      [
        {
          text: 'Camera',
          onPress: () =>
            launchCamera(
              { mediaType: 'photo', saveToPhotos: true },
              handleImageResponse,
            ),
        },
        {
          text: 'Gallery',
          onPress: () =>
            launchImageLibrary({ mediaType: 'photo' }, handleImageResponse),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      { cancelable: true },
    );
  };

  const handleImageResponse = response => {
    if (response.didCancel) {
      console.log('User cancelled image picker');
    } else if (response.errorCode) {
      console.log('ImagePicker Error: ', response.errorMessage);
    } else if (response.assets && response.assets.length > 0) {
      const source = { uri: response.assets[0].uri };
      setProfileImage(source);
    }
  };

  const handleSave = async () => {
    Alert.alert(
      'VanTrial',
      'Are you sure you want to save the changes?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Save',
          onPress: async () => {
            setLoading(true);

            try {
              const response = await updateUserProfile(
                uid,
                userName,
                email,
                contact,
                profileImage,
                currentAvatarUri,
              );

              if (response && response.success) {
                setLoading(false);

                Alert.alert('VanTrial', 'Profile updated successfully!', [
                  {
                    text: 'OK',
                    onPress: async () => {
                      const refreshedUserDetails = await fetchUserDetails(uid);
                      setUserName(refreshedUserDetails?.data?.userName);
                      setEmail(refreshedUserDetails?.data?.email);
                      setContact(refreshedUserDetails?.data?.contact || '');
                      if (refreshedUserDetails?.data?.avatarUri) {
                        const updatedUri = `https://api.trailfinder.ibartstech.com/${refreshedUserDetails?.data?.avatarUri}`;
                        setProfileImage({ uri: updatedUri });
                        setCurrentAvatarUri(updatedUri);
                      }
                    },
                  },
                ]);
              } else {
                setLoading(false);
                Alert.alert('VanTrial', 'Failed to update profile.');
              }
            } catch (error) {
              setLoading(false);
              console.log('Error updating profile:', error);
              Alert.alert('VanTrial', 'Failed to update profile.');
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  const handleDelete = async () => {
    Alert.alert(
      'VanTrial',
      'Are you sure you want to delete your profile?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);

            try {
              const response = await deleteUser(uid);

              if (response) {
                setLoading(false);

                Alert.alert('VanTrial', 'Profile deleted successfully', [
                  {
                    text: 'OK',
                    onPress: () => {
                      AsyncStorage.removeItem('uid');
                      AsyncStorage.removeItem('token');
                      navigation.navigate('Signup');
                    },
                  },
                ]);
              } else {
                setLoading(false);
                Alert.alert('VanTrial', 'Failed to delete profile.');
              }
            } catch (error) {
              setLoading(false);
              console.log('Error deleting profile:', error);
              Alert.alert('VanTrial', 'Failed to delete profile.');
            }
          },
        },
      ],
      { cancelable: true },
    );
  };

  const handleLogout = () => {
    Alert.alert(
      'VanTrial',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          onPress: async () => {
            await logout();
            navigation.navigate('Splash');
          },
        },
      ],
      { cancelable: true },
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={require('@/assets/images/profileBg.png')}
          style={styles.ImageBackground}>
          <Text style={styles.title}>VanTrial</Text>
          <View>
            <View style={styles.profileImageContainer}>
              {imageLoading && (
                <ActivityIndicator
                  size="large"
                  color="#227851"
                  style={styles.imageLoader}
                />
              )}
              <Image
                source={profileImage}
                style={styles.profileImage}
                onLoadStart={() => setImageLoading(true)}
                onLoadEnd={() => setImageLoading(false)}
              />
              <TouchableOpacity
                style={styles.cameraIcon}
                onPress={handleImagePicker}>
                <Image source={require('@/assets/images/camera.png')} />
              </TouchableOpacity>
            </View>
          </View>

          {/* Input Fields */}
          <View style={styles.inputContainer}>
            <View style={styles.inputRow}>
              <Image
                source={require('@/assets/icons/username.png')}
                style={styles.inputIcon}
              />
              <Text style={styles.inputLabel}>User Name</Text>
              <TextInput
                style={styles.inputField}
                value={userName}
                onChangeText={setUserName}
                placeholder="Enter your username"
                placeholderTextColor={
                  colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'
                }
              />
            </View>
            <View style={styles.inputRow}>
              <Image
                source={require('@/assets/icons/email.png')}
                style={styles.inputIcon}
              />
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.inputField}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                placeholderTextColor={
                  colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'
                }
              />
            </View>
            <View style={styles.inputRow}>
              <Image
                source={require('@/assets/icons/contact.png')}
                style={styles.inputIcon}
              />
              <Text style={styles.inputLabel}>Contact</Text>
              <TextInput
                style={styles.inputField}
                value={contact}
                onChangeText={setContact}
                placeholder="Enter your contact number"
                placeholderTextColor={
                  colorScheme === 'dark' ? '#8E8E93' : '#8E8E93'
                }
              />
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.parentButton}>
            <View style={styles.buttonContainer}>
              <CustomButton
                title="My Trials"
                buttonStyle={styles.trialButton}
                icon={
                  <Image
                    source={require('@assets/icons/trial.png')}
                    style={{ width: 24.81, height: 24.81 }}
                  />
                }
                onPress={() =>
                  navigation.navigate('Wishlist', {
                    label: 'My Trials',
                    fromtrials: true,
                  })
                }
              />
            </View>
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Save"
                buttonStyle={styles.saveButton}
                icon={<Image source={require('@assets/icons/save.png')} />}
                onPress={handleSave}
              />
              <CustomButton
                title="Wishlist"
                buttonStyle={styles.wishlistButton}
                icon={<Image source={require('@assets/icons/wishlist.png')} />}
                textStyle={styles.wishlistButtonText}
                onPress={() =>
                  navigation.navigate('Wishlist', {
                    label: 'Wishlist',
                    fromWishlist: true,
                  })
                }
              />
            </View>
            <View style={styles.buttonContainer}>
              <CustomButton
                title="Logout"
                buttonStyle={styles.logoutButton}
                icon={<Image source={require('@assets/icons/logout.png')} />}
                onPress={handleLogout}
              />
              <CustomButton
                title="Delete"
                buttonStyle={styles.deleteButton}
                icon={<Image source={require('@assets/icons/delete.png')} />}
                onPress={handleDelete}
              />
            </View>
          </View>
        </ImageBackground>
      </ScrollView>

      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#227851" />
        </View>
      )}
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  ImageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  title: {
    fontSize: 30,
    justifyContent: 'left',
    fontWeight: 'bold',
    color: '#227851',
    alignSelf: 'flex-start',
    paddingVertical: '8%',
    paddingHorizontal: '4%',
  },
  profileImageContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  profileImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 5,
    borderColor: '#227851',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    padding: '2%',
    left: '55%',
  },
  inputContainer: {
    width: '100%',
    marginTop: '20%',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '3%',
    paddingHorizontal: '5%',
  },
  inputIcon: {
    marginRight: '5%',
  },
  inputLabel: {
    flex: 1.5,
    fontSize: 18,
    color: '#404040',
    fontWeight: '700',
  },
  inputField: {
    flex: 2,
    height: '100%',
    borderColor: '#227851',
    borderWidth: 1.5,
    borderRadius: 5,
    paddingHorizontal: '2%',
    backgroundColor: '#E6E6E6',
    fontSize: 13,
    color: '#404040',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    marginTop: '8%',
  },
  parentButton: {
    marginTop: '10%',
    marginBottom: '20%',
  },
  trialButton: {
    backgroundColor: '#5CA2EC',
    borderRadius: 5,
  },
  saveButton: {
    backgroundColor: '#227851',
    borderRadius: 5,
  },
  wishlistButton: {
    backgroundColor: '#D9D9D9',
    borderRadius: 5,
  },
  logoutButton: {
    backgroundColor: '#404040',
    borderRadius: 5,
  },
  deleteButton: {
    backgroundColor: '#FE5555',
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  wishlistButtonText: {
    color: '#000',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  imageLoader: {
    position: 'absolute',
    alignSelf: 'center',
    marginTop: '20%',
    zIndex: 1,
  },
});
