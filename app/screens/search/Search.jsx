import React, {useState} from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  TextInput,
  ScrollView,
  SafeAreaView,
  ImageBackground,
  useColorScheme,
} from 'react-native';
import {Ui} from '@/common/style';
import Slider from '@react-native-community/slider';
import CustomDropdown from '@/components/CustomDropdown';
import {useNavigation} from '@react-navigation/native';

const Search = () => {
  const navigation = useNavigation();
  const [rating, setRating] = useState(0);
  const [selectedDifficulty, setSelectedDifficulty] = useState(null);
  const [publicTransport, setPublicTransport] = useState(null);
  const [dogFriendly, setDogFriendly] = useState(null);
  const [camping, setCamping] = useState(null);
  const [time, setTime] = useState('');
  const [roundTrip, setRoundTrip] = useState('');
  const [elevationGain, setElevationGain] = useState(null);
  const [season, setSeason] = useState(null);
  const [fromVancouver, setFromVancouver] = useState(null);
  const colorScheme = useColorScheme();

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
      console.log(numericValue,"numericValue")
      setFromVancouver(numericValue);
    }
    else if (type === 'dogFriendly') setDogFriendly(option);
  };

  console.log(fromVancouver,"fromVancouver")

  const handleSelectDifficulty = difficulty => {
    setSelectedDifficulty(prevDifficulty =>
      prevDifficulty === difficulty ? null : difficulty,
    );
  };

  const handleTogglePublicTransport = option => {
    setPublicTransport(prevOption => (prevOption === option ? null : option));
  };

  const handleToggleDogFriendly = option => {
    console.log(option);
    setDogFriendly(option);
  };

  const handleToggleCamping = option => {
    setCamping(prevOption => (prevOption === option ? null : option));
  };

  const handleApplyFilters = () => {
    const filters = {
      rating: rating || undefined,
      difficulty: selectedDifficulty || undefined,
      publicTransit:
        publicTransport === 'Yes'
          ? true
          : publicTransport === 'No'
          ? false
          : undefined,
      dogFriendly: dogFriendly || undefined,
      camping: camping === 'Yes' ? true : camping === 'No' ? false : undefined,
      time: time || undefined,
      roundTrip: roundTrip || undefined,
      elevationGain: elevationGain || undefined,
      season: season || undefined,
      fromVancouver: fromVancouver || undefined,
    };

    const appliedFilters = Object.fromEntries(
      Object.entries(filters).filter(
        ([key, value]) => value !== undefined && value !== null,
      ),
    );

    console.log('Applied filters:', appliedFilters);
    navigation.navigate('Results', {filters: appliedFilters});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/profileBg.png')}
        style={styles.ImageBackground}>
        <Text style={[Ui.textExtraLarge, Ui.textGreen, Ui.bold, {padding: 20}]}>
          VanTrial
        </Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.sliderContainer}>
            <Text
              style={[
                styles.sliderLabel,
                colorScheme === 'dark' && {color: '#36454F'},
              ]}>
              Rating
            </Text>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={5}
              step={0.5}
              value={rating}
              onValueChange={value => setRating(value)}
              minimumTrackTintColor="#4CAF50"
              maximumTrackTintColor="#000000"
              thumbTintColor="white"
              thumbStyle={styles.sliderThumb}
              trackStyle={styles.sliderTrack}
              thumbTouchSize={{width: 30, height: 30}}
            />
            <Text style={styles.sliderValue}>{rating.toFixed(1)}</Text>
          </View>

          <View style={styles.MainBoxContainer}>
            {/* Time Input */}
            <View style={styles.BoxContainer}>
              <Text
                style={[
                  styles.label,
                  colorScheme === 'dark' && {color: '#36454F'},
                ]}>
                Time
              </Text>
              <TextInput
                style={[
                  styles.input,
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
                ]}>
                Round Trip
              </Text>
              <TextInput
                style={[
                  styles.input,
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
        </ScrollView>
        {/* Apply Button */}
        <TouchableOpacity style={styles.apply} onPress={handleApplyFilters}>
          <Text style={styles.applyText}>Apply</Text>
        </TouchableOpacity>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  ImageBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
    position: 'relative',
  },
  sliderContainer: {
    padding: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sliderLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingBottom: 5,
  },
  slider: {
    width: '70%',
  },
  sliderValue: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
    color: '#4CAF50',
  },
  sliderThumb: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: '#4CAF50',
  },
  sliderTrack: {
    height: 50,
    borderRadius: 5,
  },
  sliderWrapper: {
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    flexDirection: 'row',
  },
  labelsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginTop: 10,
    width: '73%',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  MainBoxContainer: {
    justifyContent: 'center',
  },
  BoxContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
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
    borderWidth: 1,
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
    marginBottom: 80,
  },
  applyText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#ffffff',
  },
  input: {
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
});
