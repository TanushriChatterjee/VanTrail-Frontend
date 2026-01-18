import { StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';

const Allowed = ({ title, icon, allowed, titleColor  }) => {
    const getDisplayText = () => {
        if (title === 'Difficulty' || title === 'Time' || title === 'Round Trip' || title === 'Elevation Gain' || title === 'Season Year-around' || title === 'From Vancouver') {
            return allowed.charAt(0).toUpperCase() + allowed.slice(1);
        }
        return allowed ? 'Yes' : 'No';
    };

    return (
        <View style={styles.container}>
            <Image source={icon} style={styles.icon} />
            <Text style={[styles.title,{ color: titleColor }]}>{title}</Text>
            <Text style={[styles.allowedText, title === 'Difficulty' ? styles.difficultyText : (allowed ? styles.yesText : styles.noText)]}>
                {getDisplayText()}
            </Text>
        </View>
    );
};

export default Allowed;

const styles = StyleSheet.create({
    container: {
        borderWidth: 1,
        borderColor: 'gray',
        width: 100,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 5,
        marginHorizontal: 7,
    },
    icon: {
        width: 40,
        height: 40,
        resizeMode: 'contain',
    },
    title: {
        fontWeight: 'bold',
        textAlign: 'center',
        paddingVertical: 15,
        width: '98%',
        lineHeight: 25,
        fontSize: 12,
    },
    allowedText: {
        fontWeight: 'bold',
        textAlign: 'center',
        position: 'absolute',
        bottom: 5,
    },
    yesText: {
        color: 'green',
    },
    noText: {
        color: 'red',
    },
    difficultyText: {
        color: 'blue',
    },
});
