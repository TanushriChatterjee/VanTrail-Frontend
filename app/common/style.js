import { StyleSheet } from "react-native";

export const Ui = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#fff",
        alignItems: "center",
    },
    // colors
    bgWhite: {backgroundColor: '#ffffff'},
    bgGreen: {backgroundColor: '#227851'},
    textDark: {color: '#404040'},
    textGreen: {color: '#227851'},
    textWhite: {color: '#ffffff'},

    // fonts
    bold: {fontWeight: 'bold'},
    boldLight: {fontWeight: '400'},
    italic: {fontStyle: 'italic'},
    underline: {textDecorationLine: 'underline'},
    center: {textAlign: 'center'},
    right: {textAlign: 'right'},
    textLarge: {fontSize: 20},
    textSmall: {fontSize: 12},
    textMedium: {fontSize: 16},
    textExtraLarge: {fontSize: 30},
    underline: {textDecorationLine: 'underline'},
    textCenter: {textAlign: 'center'},

});
