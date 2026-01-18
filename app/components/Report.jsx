import { StyleSheet, Text, View, Modal, TouchableOpacity, Image, TextInput, Alert, ActivityIndicator, useColorScheme, KeyboardAvoidingView, Keyboard } from 'react-native';
import React, { useState } from 'react';
import Slider from '@react-native-community/slider';
import { addReport } from '../services/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { format } from 'date-fns';
import { useAuth } from '../context/AuthContext';

const Report = ({ toggleModalVisibility, trailId, refreshReports }) => {
    const { uid } = useAuth();
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const colorScheme = useColorScheme();

    const handleSubmit = async () => {
        Alert.alert(
            'VanTrial',
            'Are you sure you want to submit this report?',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                    onPress: () => console.log('Report submission canceled')
                },
                {
                    text: 'OK',
                    onPress: async () => {
                        setLoading(true);
                        try {
                            if (uid) {
                                if (!message) {
                                    setLoading(false);
                                    Alert.alert('VanTrial', 'Please enter the message');
                                    return;
                                }

                                const response = await addReport(uid, trailId, message);

                                if (response.success) {
                                    setLoading(false);
                                    Alert.alert('VanTrial', 'Your message has been added!');
                                    refreshReports();
                                    toggleModalVisibility();
                                } else {
                                    setLoading(false);
                                    Alert.alert('VanTrial', 'Failed to add your message. Please try again.');
                                }
                            } else {
                                setLoading(false);
                                console.log('User ID not found.');
                                Alert.alert('VanTrial', 'Failed to get user ID.');
                            }
                        } catch (error) {
                            setLoading(false);
                            console.log('Failed to submit report:', error);
                            Alert.alert('VanTrial', error.message);
                        }
                    }
                }
            ]
        );
    };

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={true}
        >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <View style={styles.header}>
                        <Text style={[styles.headerText, colorScheme === 'dark' && { color: '#36454F' }]}>Add message!</Text>
                        <TouchableOpacity onPress={toggleModalVisibility} style={styles.crossIcon}>
                            <Image source={require('@/assets/icons/cross.png')} style={styles.cross} />
                        </TouchableOpacity>
                    </View>

                    <View>
                        <View style={styles.sliderContainer}>
                            <TextInput
                                style={[styles.reviewInput, colorScheme === 'dark' && { color: '#36454F' }]}
                                placeholder="Add message...."
                                placeholderTextColor="#000000"
                                value={message}
                                multiline
                                onChangeText={(value) => setMessage(value)}
                                onSubmitEditing={Keyboard.dismiss}
                                onKeyPress={({ nativeEvent }) => {
                                    if (nativeEvent.key === 'Enter') {
                                        Keyboard.dismiss();
                                    }
                                }}

                            />
                        </View>
                        <View style={styles.buttonContainer}>
                            <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
                                {loading ? (
                                    <ActivityIndicator size="small" color="#ffffff" />
                                ) : (
                                    <Text style={styles.buttonText}>Submit</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default Report;

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 22,
    },
    modalView: {
        margin: 20,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 35,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
        width: '85%',
    },
    modalText: {
        marginBottom: 15,
        textAlign: 'center',
    },
    cross: {
        width: 22,
        height: 22,
        tintColor: 'white',
    },
    crossIcon: {
        backgroundColor: '#287C56',
        width: 30,
        height: 30,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'absolute',
        right: 0,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
    },
    headerText: {
        flex: 1,
        textAlign: 'center',
    },
    sliderContainer: {
        alignItems: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 40,
        width: '100%',
    },
    sliderLabel: {
        fontSize: 18,
        fontWeight: 'bold',
        paddingBottom: 5,
    },
    slider: {
        width: '65%',
    },
    sliderValue: {
        fontSize: 16,
        fontWeight: 'bold',
        marginLeft: 10,
        color: '#4CAF50',
    },
    reviewInput: {
        borderWidth: 0,
        borderRadius: 5,
        padding: 10,
        width: '100%',
        height: 150,
        backgroundColor: '#EBEBEB',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    button: {
        paddingVertical: 10,
        paddingHorizontal: 40,
        marginHorizontal: 5,
        borderRadius: 5,
        backgroundColor: '#287C56',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
    },
});
