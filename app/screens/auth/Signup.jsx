import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, ImageBackground, Image, TextInput, Alert, ActivityIndicator, Modal, useColorScheme, Linking } from 'react-native';
import React, { useState } from 'react';
import { Ui } from '@/common/style';
import { useNavigation } from '@react-navigation/native';
import { registerReq, verifyOtp } from '../../services/api';

const Signup = () => {
  const navigation = useNavigation();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [otp, setOtp] = useState('');
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const colorScheme = useColorScheme();
  const isDarkMode = colorScheme === 'dark';

  const handleSignup = async () => {
    try {
      if (!email || !username) {
        Alert.alert("Please enter both username and email");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Alert.alert("Please enter a valid email address");
        return;
      }

      if (!password || !confirmPassword) {
        Alert.alert("Please enter both password and confirm password");
        return;
      }

      if (password.length < 8) {
        Alert.alert("Password must be at least 8 characters long");
        return;
      }

      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,}$/;
      if (!passwordRegex.test(password)) {
        Alert.alert("Password must contain at least one letter, one number, and one special character");
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert("Passwords do not match");
        return;
      }

      setButtonDisabled(true);
      setLoading(true);
      const res = await registerReq(username, email, password);
      console.log(res, "res");
      setLoading(false);

      if (res) {
        Alert.alert(
          "VanTrial",
          "OTP sent successfully to user's email. OTP is valid only for 15 mins",
          [
            {
              text: "OK",
              onPress: () => setModalVisible(true)
            }
          ]
        );
      } else {
        Alert.alert("VanTrial", "An error occurred. Please try again.");
        setButtonDisabled(false);
      }
    } catch (error) {
      Alert.alert("VanTrial", error.message);
      setLoading(false);
      setButtonDisabled(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 4) {
      Alert.alert("Please enter a 4-digit OTP");
      return;
    }

    try {
      const response = await verifyOtp(email, otp);
      if (response.success) {
        Alert.alert("OTP Verified Successfully");
        setModalVisible(false);
        navigation.navigate("Login");
      } else {
        Alert.alert("VanTrial", response.message || "Please try again.");
      }
    } catch (error) {
      Alert.alert("VanTrial", error.message || "An error occurred. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ImageBackground source={require('@/assets/images/loginBg.png')} style={styles.ImageBackground}>
        <ScrollView contentContainerStyle={styles.scrollViewContent} style={{ width: '100%' }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <Image source={require('@/assets/icons/logo.png')} style={styles.logo} />
          <Text style={[Ui.textExtraLarge, Ui.textGreen, Ui.bold]}>VanTrial</Text>
          <View style={styles.container1}>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="User name"
                placeholderTextColor={isDarkMode ? '#B0B0B0' : '#888888'}  
                style={[styles.input, isDarkMode && styles.inputDarkMode]} 
                value={username}
                onChangeText={setUsername}
              />
              <Image source={require('@/assets/icons/users.png')} style={styles.icon} />
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email"
                placeholderTextColor={isDarkMode ? '#B0B0B0' : '#888888'}
                style={[styles.input, isDarkMode && styles.inputDarkMode]}
                value={email}
                onChangeText={(text) => setEmail(text.charAt(0).toLowerCase() + text.slice(1))}
                keyboardType="email-address"
              />
              <Image source={require('@/assets/icons/emails.png')} style={styles.icon} />
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Password"
                placeholderTextColor={isDarkMode ? '#B0B0B0' : '#888888'}
                style={[styles.input, isDarkMode && styles.inputDarkMode]}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!passwordVisible}
              />
              <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
                <Image
                  source={passwordVisible ? require('@/assets/icons/open.png') : require('@/assets/icons/close.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Confirm Password"
                placeholderTextColor={isDarkMode ? '#B0B0B0' : '#888888'}
                style={[styles.input, isDarkMode && styles.inputDarkMode]}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!confirmPasswordVisible}
              />
              <TouchableOpacity onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
                <Image
                  source={confirmPasswordVisible ? require('@/assets/icons/open.png') : require('@/assets/icons/close.png')}
                  style={styles.icon}
                />
              </TouchableOpacity>
            </View>
            <TouchableOpacity onPress={handleSignup} style={[styles.button, Ui.bgGreen]} disabled={buttonDisabled}>
              {loading ? (
                <ActivityIndicator color={'#ffffff'} size={24} />
              ) : (
                <Text style={[Ui.textMedium, Ui.textWhite]}>Sign Up</Text>
              )}
            </TouchableOpacity>
            <TouchableOpacity style={styles.button1} onPress={() => navigation.navigate('Login')}>
              <Text style={[Ui.textMedium, Ui.textWhite]}>Already have an account? Log in</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.terms}>
            <Text style={[Ui.textMedium, Ui.textWhite, Ui.textCenter]}>By Signing In you are agreeing to all our</Text>
            <TouchableOpacity>
              <Text style={[Ui.textMedium, Ui.textWhite, Ui.underline, Ui.textCenter]}
               onPress={() => {
                Linking.openURL(
                  'https://admin.trailfinder.ibartstech.com/terms',
                ).catch(err => console.warn('Failed to open URL:', err));
              }}>Terms and Conditions</Text>
            </TouchableOpacity>
          </View>

          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <View style={styles.centeredView}>
              <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Enter 4-digit OTP sent to {email}</Text>
                <TextInput
                  style={[styles.otpInput, isDarkMode && styles.inputDarkMode]}  
                  keyboardType="numeric"
                  maxLength={4}
                  value={otp}
                  onChangeText={setOtp}
                  placeholder="----"
                  placeholderTextColor={isDarkMode ? '#B0B0B0' : '#888888'}
                  textAlign="center"
                />
                <TouchableOpacity style={[styles.button2, Ui.bgGreen]} onPress={handleVerifyOtp}>
                  <Text style={[Ui.textMedium, Ui.textWhite]}>Verify OTP</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={[Ui.textMedium, Ui.textGreen, styles.closeText]}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

        </ScrollView>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Signup;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    resizeMode: 'contain',
    backgroundColor: 'black',
  },
  scrollViewContent: {
    alignItems: 'center',
    paddingBottom: 40,
    flexGrow: 1,
  },
  logo: {
    width: 100,
    height: 100,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: 20,
  },
  icon: {
    width: 20,
    height: 20,
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  container1: {
    width: '90%',
    marginTop: '20%',
  },
  inputContainer: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    borderRadius: 10,
    borderColor: '#227851',
    borderWidth: 1.7,
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 50,
  },
  input: {
    width: '80%',
    color: 'black',
  },
  button1: {
    padding: 10,
    borderRadius: 10,
    height: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  terms: {
    flexDirection: 'column',
    alignSelf: 'center',
    position: 'relative',
    marginTop: 'auto',
    marginBottom: 40,
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    padding: 20,
  },
  modalView: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  otpInput: {
    width: '80%',
    height: 50,
    borderColor: '#227851',
    borderWidth: 1.7,
    borderRadius: 10,
    marginBottom: 20,
    fontSize: 20,
    color: 'black',
    backgroundColor: '#FFFFFF',
    textAlign: 'center',
  },
  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginTop: 40,
  },
  button2: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    width: '80%',
  },
  closeText: {
    marginTop: 20,
    fontSize: 16,
    textAlign: 'center',
  },
});
