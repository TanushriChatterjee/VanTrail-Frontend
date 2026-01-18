import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ImageBackground,
  Image,
  TextInput,
  Alert,
  ActivityIndicator,
  useColorScheme,
  Linking,
} from 'react-native';
import React, {useState} from 'react';
import {Ui} from '@/common/style';
import {useNavigation} from '@react-navigation/native';
import {logInReq} from '../../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useAuth} from '../../context/AuthContext';

const Login = () => {
  const navigation = useNavigation();
  const {login} = useAuth();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const colorScheme = useColorScheme();

  const handleLogin = async () => {
    try {
      setLoading(true);

      if (!email || !password) {
        Alert.alert('VanTrial', 'Please enter both email and password');
        setLoading(false);
        return;
      }

      const res = await logInReq(email, password);
      const uid = res?.data?.existingUser?.uid;
      const token = res?.data?.token;

      if (uid && token) {
        await login(uid);
        await AsyncStorage.setItem('token', token);
        setLoading(false);
        navigation.navigate('Main');
      } else {
        setLoading(false);
        Alert.alert('VanTrial', 'Invalid credentials');
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      Alert.alert('VanTrial', 'Login failed. Please try again.');
    }
  };

  return (
    <SafeAreaView>
      <ImageBackground
        source={require('@/assets/images/loginBg.png')}
        style={styles.ImageBackground}>
        <Image
          source={require('@/assets/icons/logo.png')}
          style={styles.logo}
        />
        <Text style={[Ui.textExtraLarge, Ui.textGreen, Ui.bold]}>VanTrial</Text>
        <View style={styles.container1}>
          <View style={styles.inputConatiner}>
            <TextInput
              placeholder="Email"
              style={[
                styles.input,
                {color: colorScheme === 'dark' ? '#36454F' : 'black'},
              ]}
              placeholderTextColor={
                colorScheme === 'dark' ? '#B0B0B0' : '#8E8E93'
              }
              value={email}
              onChangeText={text =>
                setEmail(text.charAt(0).toLowerCase() + text.slice(1))
              }
              keyboardType="email-address"
            />
            <Image
              source={require('@/assets/icons/emails.png')}
              style={styles.icon}
            />
          </View>
          <View style={styles.inputConatiner}>
            <TextInput
              placeholder="Password"
              style={[
                styles.input,
                {color: colorScheme === 'dark' ? '#36454F' : 'black'},
              ]}
              placeholderTextColor={
                colorScheme === 'dark' ? '#B0B0B0' : '#8E8E93'
              }
              secureTextEntry={!passwordVisible}
              value={password}
              onChangeText={text => setPassword(text)}
            />
            <TouchableOpacity
              onPress={() => setPasswordVisible(!passwordVisible)}>
              <Image
                source={
                  passwordVisible
                    ? require('@/assets/icons/open.png')
                    : require('@/assets/icons/close.png')
                }
                style={styles.icon}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.forgot}
            onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={[Ui.textMedium, Ui.textWhite]}>Forgot Password</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleLogin}
            style={[styles.button, Ui.bgGreen]}>
            {loading ? (
              <ActivityIndicator color={'#ffffff'} size={24} />
            ) : (
              <Text style={[Ui.textMedium, Ui.textWhite]}>Login</Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Signup')}>
            <Text style={[Ui.textMedium, Ui.textWhite]}>
              Don't have an account? Signup
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.terms}>
          <Text style={[Ui.textMedium, Ui.textWhite, Ui.textCenter]}>
            By Signing In you are agreeing to all our
          </Text>
          <TouchableOpacity>
            <Text
              style={[Ui.textMedium, Ui.textWhite, Ui.underline, Ui.textCenter]}
              onPress={() => {
                Linking.openURL(
                  'https://admin.trailfinder.ibartstech.com/terms',
                ).catch(err => console.warn('Failed to open URL:', err));
              }}>
              Terms and Conditions
            </Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  ImageBackground: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    resizeMode: 'contain',
    backgroundColor: 'black',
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
    alignSelf: 'center',
    marginTop: '20%',
  },
  inputConatiner: {
    flexDirection: 'row',
    marginTop: 20,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 10,
    borderRadius: 10,
    borderColor: '#227851',
    borderWidth: 1.7,
    justifyContent: 'space-between',
    alignItems: 'center', // Added for vertical centering
    height: 50,
  },
  input: {
    width: '80%',
    alignSelf: 'center',
    color: 'black',
  },
  forgot: {
    alignSelf: 'flex-end',
    marginVertical: 30,
  },
  button: {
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
    marginBottom: 30,
  },
});
