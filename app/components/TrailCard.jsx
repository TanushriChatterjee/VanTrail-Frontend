import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

const TrailCard = ({ trail }) => {
    const imageUri = { uri: `https://api.trailfinder.ibartstech.com/${trail.imageUri}` };
    const maxRating = 5;
    const rating = Math.max(0, Math.min(maxRating, Number(trail.rating) || 0));
    const filledStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0; 
    const emptyStars = maxRating - filledStars - (hasHalfStar ? 1 : 0);

    // Paths to star images
    const filledStarImage = require('@/assets/icons/starFilled.png'); 
    const halfFilledStarImage = require('@/assets/icons/halfFillStar.png'); 
    const emptyStarImage = require('@/assets/icons/emptyStar.png'); 

    return (
        <View style={styles.card}>
            <View style={styles.imageContainer}>
                <Image source={imageUri} style={styles.cardImage} />
            </View>
            <View style={styles.cardContent}>
                <View style={styles.starContainer}>
                    {/* Render filled stars */}
                    {Array(filledStars)
                        .fill()
                        .map((_, index) => (
                            <Image key={`filled-${index}`} source={filledStarImage} style={styles.stars} />
                        ))}
                    {/* Render half star */}
                    {hasHalfStar && (
                        <Image key="half-star" source={halfFilledStarImage} style={styles.star} />
                    )}
                    {/* Render empty stars */}
                    {Array(emptyStars)
                        .fill()
                        .map((_, index) => (
                            <Image key={`empty-${index}`} source={emptyStarImage} style={styles.star} />
                        ))}
                </View>
                <Text 
                    style={styles.userNameTitle}
                    numberOfLines={2}
                    ellipsizeMode="tail"
                >
                    {trail.userName}
                </Text>
                <Text 
                    style={styles.cardTitle}
                    numberOfLines={2}
                    ellipsizeMode="tail"
                >
                    {trail.trailTitle}
                </Text>
            </View>
        </View>
    );
};

export default TrailCard;

const styles = StyleSheet.create({
    card: {
        width: 160,
        height: 270,
        marginHorizontal: 10,
        borderRadius: 5,
        overflow: 'hidden',
        backgroundColor: '#fff',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
    imageContainer: {
        padding: 8,
        backgroundColor: 'white',
    },
    cardImage: {
        width: '100%',
        height: 144,
        resizeMode: 'cover',
    },
    cardContent: {
        alignItems: 'center',
    },
    cardTitle: {
        fontSize: 16,
        color: 'black',
        fontWeight: '500',
        textAlign: 'center',
        marginTop: 4,
    },
    userNameTitle: {
        fontSize: 16,
        color: 'black',
        fontWeight: '800',
        textAlign: 'center',
        marginTop: 4,
    },
    starContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
    },
    star: {
        width: 25,
        height: 25,
        marginRight: 2,
        resizeMode: 'contain',
    },
    stars: {
        width: 25,
        height: 25,
        marginRight: 2,
        resizeMode: 'contain',
        tintColor: '#FFB800',
    },
});
