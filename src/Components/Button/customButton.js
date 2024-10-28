import React from "react";
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Icon from 'react-native-vector-icons/MaterialCommunityIcons'

import styles from './customButtonStyle';

const Button = ({ text, onPress, loading, icon, image, theme = "primary", disabledTheme = 'disabledTheme' }) => {
    // !!!!!! BURDA THEM = 'PRIMARY' I DEFAULT OLARAK VERDIK.BUTON U KULLANDIGIMIZ YERDE OLURDA THEME VERMEZSEKTANIMLAMAZSAK YANI, HATA ALMAMAK ICIN DEFAULT DEGER VERMIS OLDUK
    return (
        <TouchableOpacity
            style={styles[theme].container}
            onPress={onPress}
            disabled={loading} 
        >
            {loading ? (
                // <ActivityIndicator color="white" /> //loading animasyonu yapar
                <View style={styles[disabledTheme].button_container}>
                    {/* <Icon name="google" color = "white" backgroundColor = "orange"/> */}
                    <Icon name = {icon} />
                    {/* <Image source={image} /> */}
                     
                    <Text style={styles[disabledTheme].title}>{text}</Text>
                </View>
            ) : (
                <View style={styles[theme].button_container}>
                    {/* <Icon name="google" color = "white" backgroundColor = "orange"/> */}
                    <Icon name = {icon} />
                    {/* <Image source={image} /> */}
                     
                    <Text style={styles[theme].title}>{text}</Text>
                </View>
            )
            }

            
        </TouchableOpacity>
    );
};

export default Button;