import React, {useEffect, useState} from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Image,
  SafeAreaView,
  Alert,
  TextInput,
  Text,
  ScrollView,
  useColorScheme,
  ActivityIndicator,
  PermissionsAndroid,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {launchImageLibrary, launchCamera} from 'react-native-image-picker';
import CustomDropdown from '../../components/CustomDropdown';
import {addTrail} from '../../services/api';
import GetLocation from 'react-native-get-location';
import {useAuth} from '../../context/AuthContext';

const AddTrail = () => {
  const {uid} = useAuth();
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const [selectedImages, setSelectedImages] = useState([
    null,
    null,
    null,
    null,
  ]);
  const [trailName, setTrailName] = useState('');
  const [description, setDescription] = useState('');
  const [longitude, setLongitude] = useState('');
  const [latitude, setLatitude] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [publicTransport, setPublicTransport] = useState(null);
  const [dogFriendly, setDogFriendly] = useState(null);
  const [camping, setCamping] = useState(null);
  const [time, setTime] = useState('');
  const [roundTrip, setRoundTrip] = useState('');
  const [elevationGain, setElevationGain] = useState(null);
  const [season, setSeason] = useState(null);
  const [fromVancouver, setFromVancouver] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    if (Platform.OS === 'android') {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        Alert.alert(
          'Permission Denied',
          'Location permission is required to fetch your current location.',
        );
        return;
      }
    }

    GetLocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 15000,
    })
      .then(location => {
        setLatitude(String(location.latitude));
        setLongitude(String(location.longitude));
      })
      .catch(error => {
        console.log('Error getting location:', error);
        Alert.alert(
          'Error',
          'Unable to fetch your location. Please try again.',
        );
      });
  };

  const requestLocationPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'VanTrial Location Permission',
            message:
              'VanTrial needs access to your location to show your current position.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };
  const handleBackButtonPress = () => {
    navigation.goBack();
  };

  const handleImagePicker = index => {
    Alert.alert(
      'VanTrial',
      'Choose an option to select an image',
      [
        {
          text: 'Camera',
          onPress: () =>
            launchCamera({mediaType: 'photo', saveToPhotos: true}, response => {
              if (!response.didCancel && response.assets) {
                const image = response.assets[0];
                const newImages = [...selectedImages];
                newImages[index] = {
                  uri: image.uri,
                  type: image.type,
                  fileName: image.fileName,
                };
                setSelectedImages(newImages);
              }
            }),
        },
        {
          text: 'Gallery',
          onPress: () =>
            launchImageLibrary({mediaType: 'photo'}, response => {
              if (!response.didCancel && response.assets) {
                const image = response.assets[0];
                const newImages = [...selectedImages];
                newImages[index] = {
                  uri: image.uri,
                  type: image.type,
                  fileName: image.fileName,
                };
                setSelectedImages(newImages);
              }
            }),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ],
      {cancelable: true},
    );
  };

  const handleNumericInput = (value, setter) => {
    const numericValue = value.replace(/[^0-9.]/g, '');
    setter(numericValue);
  };

  const handleSelect = (option, type) => {
    console.log(option, type);
    if (type === 'time') handleNumericInput(option, setTime);
    else if (type === 'roundTrip') handleNumericInput(option, setRoundTrip);
    else if (type === 'elevationGain') setElevationGain(option);
    else if (type === 'season') setSeason(option);
    else if (type === 'fromVancouver') {
      const numericValue = option?.split(' ')[0];
      console.log(numericValue, 'numericValue');
      setFromVancouver(numericValue);
    } else if (type === 'dogFriendly') setDogFriendly(option);
  };

  console.log(fromVancouver, 'fromVancouver');

  const handleSelectDifficulty = difficulty => {
    setSelectedDifficulty(prevDifficulty =>
      prevDifficulty === difficulty ? null : difficulty,
    );
  };

  const handleTogglePublicTransport = option => {
    setPublicTransport(prevOption => (prevOption === option ? null : option));
  };

  const handleToggleCamping = option => {
    setCamping(prevOption => (prevOption === option ? null : option));
  };

  const handleSubmit = async () => {
    try {
      if (
        !selectedImages[0] ||
        !selectedImages[1] ||
        !selectedImages[2] ||
        !selectedImages[3]
      ) {
        Alert.alert('Error', 'Please select all images.');
        return;
      }

      setLoading(true);

      const trailData = {
        userId: uid,
        trailTitle: trailName,
        description: description,
        camping:
          camping === 'Yes' ? true : camping === 'No' ? false : undefined,
        difficulty: selectedDifficulty,
        dogFriendly: dogFriendly,
        publicTransit:
          publicTransport === 'Yes'
            ? true
            : publicTransport === 'No'
            ? false
            : undefined,
        time: time,
        roundTrip: roundTrip,
        elevationGain: elevationGain,
        season: season,
        fromVancouver: fromVancouver,
        longitude: longitude,
        latitude: latitude,
        details: description,
        file: selectedImages[0],
        image1: selectedImages[1],
        image2: selectedImages[2],
        image3: selectedImages[3],
      };

      const response = await addTrail(trailData);
      setLoading(false);
      if (response) {
        Alert.alert('VanTrial', 'Trial created successfully!');
        navigation.goBack();
      } else {
        Alert.alert('VanTrial', response.message);
      }
    } catch (error) {
      setLoading(false);
      console.log('Error submitting trail:', error);
      Alert.alert('VanTrial', 'Failed to submit the trial.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={handleBackButtonPress}>
          <Image
            source={require('@/assets/icons/left.png')}
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Add Trial</Text>
      </View>

      <ScrollView>
        {/* Image Placeholder Section */}
        <View style={styles.imageGrid}>
          <TouchableOpacity
            onPress={() => handleImagePicker(0)}
            style={styles.largeImageContainer}>
            <View style={styles.imagePlaceholderLarge}>
              {selectedImages[0] ? (
                <Image
                  source={{uri: selectedImages[0].uri}}
                  style={styles.selectedLargeImage}
                />
              ) : (
                <Image
                  source={require('@/assets/icons/placeHolder.png')}
                  style={styles.imagePlaceholderIcon}
                />
              )}
            </View>
          </TouchableOpacity>

          <View style={styles.smallImagesContainer}>
            {selectedImages.slice(1).map((image, index) => (
              <TouchableOpacity
                key={index + 1}
                onPress={() => handleImagePicker(index + 1)}
                style={styles.smallImageWrapper}>
                <View style={styles.imagePlaceholderSmall}>
                  {image ? (
                    <Image
                      source={{uri: image.uri}}
                      style={styles.selectedSmallImage}
                    />
                  ) : (
                    <Image
                      source={require('@/assets/icons/placeHolder.png')}
                      style={styles.imagePlaceholderIcon}
                    />
                  )}
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Form Section */}
        <View style={styles.formContainer}>
          <Text style={styles.label}>Trail Name</Text>
          <TextInput
            style={styles.input}
            value={trailName}
            onChangeText={setTrailName}
            placeholder="Add Trail Name"
            placeholderTextColor="#000000"
          />

          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Add Description"
            placeholderTextColor="#000000"
            multiline={true}
            numberOfLines={4}
          />

          <Text style={styles.label}>Location</Text>

          <View style={styles.row}>
            <View style={styles.column}>
              <Text style={styles.label}>Longitude</Text>
              <TextInput
                style={styles.input}
                value={longitude}
                onChangeText={setLongitude}
                placeholder="Enter Longitude"
                placeholderTextColor="#000000"
                keyboardType="numeric"
              />
            </View>

            <View style={styles.column}>
              <Text style={styles.label}>Latitude</Text>
              <TextInput
                style={styles.input}
                value={latitude}
                onChangeText={setLatitude}
                placeholder="Enter Latitude"
                placeholderTextColor="#000000"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.MainBoxContainer}>
            {/* Time Input */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                Time
              </Text>
              <TextInput
                style={[
                  styles.input2,
                  colorScheme === 'dark' && {
                    color: '#36454F',
                    borderColor: '#36454F',
                  },
                ]}
                placeholder="Time"
                value={time}
                onChangeText={text => handleNumericInput(text, setTime)}
                placeholderTextColor={
                  colorScheme === 'dark' ? 'black' : '#8E8E93'
                }
                keyboardType="numeric"
              />
            </View>

            {/* Round Trip Selection */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                Round Trip
              </Text>
              <TextInput
                style={[
                  styles.input2,
                  colorScheme === 'dark' && {
                    color: '#36454F',
                    borderColor: '#36454F',
                  },
                ]}
                placeholder="Round Trip"
                placeholderTextColor={
                  colorScheme === 'dark' ? 'black' : '#8E8E93'
                }
                value={roundTrip}
                onChangeText={text => handleNumericInput(text, setRoundTrip)}
                keyboardType="numeric"
              />
            </View>

            {/* Elevation Gain Selection */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                Elevation Gain
              </Text>
              <CustomDropdown
                options={['Minimal', 'Normal', 'High']}
                onSelect={option => handleSelect(option, 'elevationGain')}
                label="Select"
              />
            </View>

            {/* Season Selection */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                Season
              </Text>
              <CustomDropdown
                options={['Winter', 'Summer', 'Spring', 'Autumn']}
                onSelect={option => handleSelect(option, 'season')}
                label="Select"
              />
            </View>

            {/* From Vancouver Selection */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                From Vancouver
              </Text>
              <CustomDropdown
                options={['1 Hour', '2 Hour', '3 Hour', '4 Hour', '5 Hour']}
                onSelect={option => handleSelect(option, 'fromVancouver')}
                label="Select"
              />
            </View>

            {/* Dog Friendly Selection */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                  {marginBottom: 20},
                ]}>
                Dog Friendly
              </Text>
              <CustomDropdown
                options={['Yes', 'No', 'On leash']}
                onSelect={option => handleSelect(option, 'dogFriendly')}
                label="Select"
              />
            </View>

            {/* Difficulty Toggle Buttons */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label2,
                  colorScheme === 'dark' && {color: '#36454F'},
                ]}>
                Difficulty
              </Text>
              <View style={styles.buttonContainer}>
                {['Easy', 'Medium', 'Hard'].map(difficulty => (
                  <TouchableOpacity
                    key={difficulty}
                    style={[
                      styles.button,
                      difficulty === 'Easy' && styles.easyButton,
                      difficulty === 'Medium' && styles.mediumButton,
                      difficulty === 'Hard' && styles.hardButton,
                      selectedDifficulty === difficulty &&
                        styles.selectedButton,
                    ]}
                    onPress={() => handleSelectDifficulty(difficulty)}>
                    <Text style={styles.buttonText}>{difficulty}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Public Transport Toggle */}
            <View style={styles.BoxContainer2}>
              <Text
                style={[
                  styles.label2,
                  colorScheme === 'dark' && {color: '#36454F'},
                ]}>
                Public Transport
              </Text>
              <View style={styles.toggle}>
                <TouchableOpacity
                  style={[
                    styles.toggleOption,
                    publicTransport === 'Yes' && styles.toggleOptionSelectedYes,
                  ]}
                  onPress={() => handleTogglePublicTransport('Yes')}>
                  <Text
                    style={[
                      styles.toggleText,
                      colorScheme === 'dark' && {color: '#36454F'},
                    ]}>
                    Yes
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.toggleOption,
                    publicTransport === 'No' && styles.toggleOptionSelectedNo,
                  ]}
                  onPress={() => handleTogglePublicTransport('No')}>
                  <Text
                    style={[
                      styles.toggleText,
                      colorScheme === 'dark' && {color: '#36454F'},
                    ]}>
                    No
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Camping Toggle */}
            <View style={styles.BoxContainer2}>
              <Text
                style={[
                  styles.label2,
                  colorScheme === 'dark' && {color: '#36454F'},
                ]}>
                Camping
              </Text>
              <View style={styles.toggle}>
                <TouchableOpacity
                  style={[
                    styles.toggleOption,
                    camping === 'Yes' && styles.toggleOptionSelectedYes,
                  ]}
                  onPress={() => handleToggleCamping('Yes')}>
                  <Text
                    style={[
                      styles.toggleText,
                      colorScheme === 'dark' && {color: '#36454F'},
                    ]}>
                    Yes
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.toggleOption,
                    camping === 'No' && styles.toggleOptionSelectedNo,
                  ]}
                  onPress={() => handleToggleCamping('No')}>
                  <Text
                    style={[
                      styles.toggleText,
                      colorScheme === 'dark' && {color: '#36454F'},
                    ]}>
                    No
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        style={styles.apply}
        onPress={handleSubmit}
        disabled={loading}>
        {loading ? (
          <ActivityIndicator size="smaill" color="#ffffff" />
        ) : (
          <Text style={styles.applyText}>Submit</Text>
        )}
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default AddTrail;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginBottom: 80,
  },
  header: {
    flexDirection: 'row',
    marginLeft: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#227851',
    paddingTop: 18,
    paddingLeft: '25%',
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
  imageGrid: {
    flexDirection: 'row',
    marginTop: 20,
    justifyContent: 'space-between',
    marginHorizontal: 20,
  },
  largeImageContainer: {
    flex: 2,
    marginRight: 10,
    height: 380,
    backgroundColor: '#ccc',
  },
  imagePlaceholderLarge: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
  selectedLargeImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  smallImagesContainer: {
    flex: 1,
    justifyContent: 'space-between',
    // marginTop: 10,
  },
  smallImageWrapper: {
    flex: 1,
    marginBottom: 10,
    maxHeight: 120,
  },
  imagePlaceholderSmall: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ccc',
  },
  selectedSmallImage: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  imagePlaceholderIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  formContainer: {
    marginTop: 20,
    marginHorizontal: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
    backgroundColor: '#E3E3E3',
    color: '#000',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  column: {
    flex: 1,
    marginRight: 10,
  },
  sliderContainer: {
    paddingTop: 15,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sliderLabel: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  slider: {
    width: '70%',
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4CAF50',
  },
  MainBoxContainer: {
    justifyContent: 'center',
    marginTop: 20,
  },
  BoxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  BoxContainer2: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginTop: 20,
  },
  label2: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginHorizontal: 5,
    borderRadius: 5,
  },
  easyButton: {
    backgroundColor: '#287C56',
  },
  mediumButton: {
    backgroundColor: '#FFB800',
  },
  hardButton: {
    backgroundColor: 'rgba(254, 85, 85, 0.7)',
  },
  selectedButton: {
    borderWidth: 2,
    borderColor: '#000000',
  },
  buttonText: {
    fontSize: 16,
    color: '#ffffff',
  },
  label2: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  toggle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 120,
    backgroundColor: '#D9D9D9',
    borderRadius: 20,
    padding: 5,
    height: 40,
    justifyContent: 'space-between',
  },
  toggleOption: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 5,
    borderRadius: 20,
  },
  toggleOptionSelectedYes: {
    backgroundColor: '#287C56',
  },
  toggleOptionSelectedNo: {
    backgroundColor: '#F33A3A',
  },
  toggleText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  apply: {
    backgroundColor: '#287C56',
    borderRadius: 5,
    padding: 10,
    marginTop: 20,
    alignSelf: 'center',
    width: '95%',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  applyText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
  input2: {
    height: 40,
    borderColor: '#ffffff',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    width: '37%',
    color: '#000000',
    backgroundColor: '#ffffff',
    marginBottom: '7%',
  },
  loaderContainer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
});
