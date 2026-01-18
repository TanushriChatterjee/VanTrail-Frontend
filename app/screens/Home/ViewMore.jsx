import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ImageBackground,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ViewMore = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { title, details, addImages } = route.params;
  console.log(addImages, "&&&&&&&&&");

  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = event => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const screenWidth = Dimensions.get('window').width;
    const index = Math.round(scrollPosition / screenWidth);
    setActiveIndex(index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/profileBg.png')}
        style={styles.ImageBackground}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}>
            <Image
              source={require('@/assets/icons/left.png')}
              style={styles.backIcon}
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{title}</Text>
        </View>

        {/* Conditionally render images or only details */}
        {addImages && addImages.length > 0 ? (
          <>
            {/* Scrollable Images */}
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              onScroll={handleScroll}
              scrollEventThrottle={16}
              style={styles.imageScrollView}>
              {addImages.map((image, index) => (
                <View key={index} style={styles.imageWrapper}>
                  <Image
                    source={{ uri: `https://api.trailfinder.ibartstech.com/${image.imageUri}` }}
                    style={styles.image}
                  />
                </View>
              ))}
            </ScrollView>

            {/* Indicator Dots */}
            <View style={styles.indicatorContainer}>
              {addImages.map((_, index) => (
                <View
                  key={index}
                  style={[
                    styles.indicatorDot,
                    { opacity: index === activeIndex ? 1 : 0.3 },
                  ]}
                />
              ))}
            </View>
          </>
        ) : null}

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text style={styles.text}>{details}</Text>
        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default ViewMore;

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
    zIndex: 1,
    width: '10%',
  },
  backIcon: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    lineHeight: 24,
    flex: 1,
    textAlign: 'center',
    paddingHorizontal: 50,
    width: '90%',
  },
  imageScrollView: {
    marginTop: 10,
    width: '100%',
    alignSelf: 'center',
  },
  imageWrapper: {
    width: Dimensions.get('window').width,
    paddingHorizontal: 20,
  },
  image: {
    width: '100%',
    height: 500,
    resizeMode: 'cover',
    borderRadius: 10,
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  indicatorDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFB800',
    marginHorizontal: 5,
  },
  text: {
    fontSize: 16,
    marginBottom: 20,
    marginTop: 20,
    marginHorizontal: 20,
    textAlign: 'justify',
    color: 'black',
    lineHeight: 25,
  },
});
