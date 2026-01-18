import { StyleSheet, Text, View, Modal, TouchableOpacity, SafeAreaView, ImageBackground, Image, TextInput, Alert, ActivityIndicator, useColorScheme } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Ui } from '@/common/style';
import { forgotPassword, changePassword } from '../../services/api';

const ForgotPassword = () => {
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const [loading, setLoading] = useState(false);
    const colorScheme = useColorScheme();
    const isDarkMode = colorScheme === 'dark';

    const handleVerifyEmail = async () => {
        setLoading(true);
        try {
            const response = await forgotPassword(email);
            setLoading(false);
            if (response) {
                Alert.alert(
                    "VanTrial",
                    "OTP sent successfully to your email. OTP is valid only for 15 mins.",
                    [
                        {
                            text: "OK",
                            onPress: () => setModalVisible(true),
                        }
                    ]
                );
            } else {
                Alert.alert("VanTrial", "Unable to send OTP. Please check your email and try again.");
            }
        } catch (error) {
            setLoading(false);
            Alert.alert("VanTrial", "An error occurred while sending OTP. Please try again.");
        }
    };


    const validatePassword = (password) => {
        const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
        return regex.test(password);
    };

    const handlePasswordChange = async () => {
        if (!validatePassword(password)) {
            Alert.alert(
                'Invalid Password',
                'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one special character.'
            );
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('VanTrial', 'Passwords do not match');
            return;
        }

        try {
            setLoading(true);
            const response = await changePassword(email, otp, password);
            setLoading(false);
            if (response) {
                Alert.alert("VanTrial", "Password changed successfully. Please log in with your new password.");
                setModalVisible(false);
                navigation.navigate('Login');
            } else {
                Alert.alert("VanTrial", "Failed to change password. Please check your OTP and try again.");
            }
        } catch (error) {
            setLoading(false);
            Alert.alert("VanTrial", "An error occurred while changing password. Please try again.");
        }
    };

    return (
        <SafeAreaView>
            <ImageBackground source={require('@/assets/images/loginBg.png')} style={styles.ImageBackground}>
                <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.backContainer}>
                    <Image source={require('@/assets/icons/left.png')} style={styles.back} />
                </TouchableOpacity>
                <Image source={require('@/assets/icons/logo.png')} style={styles.logo} />
                <Text style={[Ui.textLarge, Ui.textGreen, Ui.bold, { marginTop: 20, textAlign: 'center' }]}>
                    Forgot Your Password? Let us help you restore account access
                </Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Email"
                        placeholderTextColor={isDarkMode ? '#888888' : '#888888'}
                        style={[styles.input, { color: isDarkMode ? '#000000' : '#000000' }]}
                        value={email}
                        onChangeText={(text) => setEmail(text.charAt(0).toLowerCase() + text.slice(1))}
                        keyboardType="email-address"
                    />
                    <Image source={require('@/assets/icons/emails.png')} style={styles.icon} />
                </View>
                <TouchableOpacity onPress={handleVerifyEmail} style={styles.verify}>
                    <Text style={[Ui.textMedium, { color: 'white' }, Ui.bold]}>Verify Email</Text>
                </TouchableOpacity>
            </ImageBackground>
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
                            style={[styles.otpInput, { color: isDarkMode ? '#000000' : '#000000' }]}
                            keyboardType="numeric"
                            maxLength={4}
                            value={otp}
                            onChangeText={setOtp}
                            placeholder="----"
                            placeholderTextColor={isDarkMode ? '#888888' : '#888888'}
                            textAlign="center"
                        />
                        <View style={styles.inputContainer}>
                            <TextInput
                                placeholder="Password"
                                placeholderTextColor={isDarkMode ? '#888888' : '#888888'}
                                style={[styles.input, { color: isDarkMode ? '#000000' : '#000000' }]}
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
                                placeholderTextColor={isDarkMode ? '#888888' : '#888888'}
                                style={[styles.input, { color: isDarkMode ? '#000000' : '#000000' }]}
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
                        <TouchableOpacity style={[styles.button2, Ui.bgGreen]} onPress={handlePasswordChange}>
                            {loading ? (
                                <ActivityIndicator color={'#ffffff'} size={24} />
                            ) : (
                                <Text style={[Ui.textMedium, Ui.textWhite]}>Verify OTP</Text>
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Text style={[Ui.textMedium, Ui.textGreen, styles.closeText]}>Close</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

export default ForgotPassword;

const styles = StyleSheet.create({
    ImageBackground: {
        width: '100%',
        height: '100%',
        alignItems: 'center',
        resizeMode: 'contain',
    },
    logo: {
        width: 100,
        height: 100,
        alignSelf: 'center',
        resizeMode: 'contain',
        marginTop: 40,
    },
    backContainer: {
        position: 'absolute',
        top: 20,
        left: 20,
        padding: 6,
        borderRadius: 8,
        backgroundColor: '#227851',
        borderWidth: 2,
        borderColor: '#227851',
    },
    back: {
        width: 20,
        height: 20,
        resizeMode: 'contain',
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
    icon: {
        width: 20,
        height: 20,
        alignSelf: 'center',
        resizeMode: 'contain',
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
        width: '90%',
        height: 50,
        borderColor: '#227851',
        borderWidth: 1.7,
        borderRadius: 10,
        fontSize: 20,
        color: 'black',
        backgroundColor: '#FFFFFF',
        textAlign: 'center',
    },
    button2: {
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        width: '80%',
        marginTop: '10%',
    },
    closeText: {
        marginTop: 20,
        fontSize: 16,
        textAlign: 'center',
    },
    verify: {
        alignItems: 'center',
        marginTop: "8%",
        backgroundColor: '#227851',
        borderRadius: 5,
        padding: 12,
    },
});
