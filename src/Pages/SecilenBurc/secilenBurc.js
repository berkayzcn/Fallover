import React from "react";
import { Text, StyleSheet, View, Image, TouchableOpacity } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için
import { useNavigation } from "@react-navigation/native";

const SecilenBurc = ({ route }) => {

    const navigation = useNavigation();

    const { horoscope } = route.params;
    return (
        <LinearGradient colors={['#0f0c29', '#302b63', '#24243e']} style={{ flex: 1 }}>
            <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                <Icon name="times" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.container}>
                <Image source={horoscope.image} style={styles.image} />
                <Text style={styles.name}>{horoscope.name}</Text>
                <Text style={styles.description}>
                    {/* Burçla ilgili açıklama veya günlük yorum buraya gelebilir */}
                    Günlük burç yorumunuz burada görüntülenecek...
                </Text>
            </View>
        </LinearGradient>
    )
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        //backgroundColor: '#fff',
    },
    image: {
        width: 100,
        height: 100,
        marginBottom: 16,
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        paddingHorizontal: 16,
    },
    closeButton: {
        position: 'absolute',
        top: 60,
        //marginTop : 60,
        left: 345,
        zIndex: 1,
    },
});

export default SecilenBurc;