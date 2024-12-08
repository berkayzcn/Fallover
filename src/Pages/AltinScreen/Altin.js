


import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import WelcomeCard from '../Profile';
import GoldCard from '../../Components/GoldCard';
import GoldTitle from '../../Components/GoldenTitleCard/goldenTitle';
import { useNavigation } from '@react-navigation/native';

const GoldOffersScreen = () => {

    const navigation = useNavigation();

    const goldOffers = [
        { id: '1', amount: '100 Altın', ekstra: '+10 Kredi BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '2', amount: '200 Altın', ekstra: '+20 Kredi BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '3', amount: '300 Altın', ekstra: '+50 Kredi BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '4', amount: '400 Altın', ekstra: '+100 Kredi BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '5', amount: '500 Altın', ekstra: '+250 Kredi BEDAVA!', image: require('./../../Assets/golden.png') },
    ];

    const renderCard = ({ item }) => (
        <View style={styles.card}>
            <Image source={item.image} style={styles.cardImage} />
            <Text style={styles.cardText}>{item.amount}</Text>
            <Text style={styles.ekstraText}>{item.ekstra}</Text>
            <TouchableOpacity style={styles.buyButton}>
                <Text style={styles.buyButtonText}>Satın Al</Text>
            </TouchableOpacity>
        </View>
    );

    const navigationToGoldUyelik = () => {
        navigation.navigate('GoldUyelik')
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Altın Paketleri</Text>

            <View style={{ marginTop: 15 }}>
                <GoldTitle />
            </View>

            <View style={{ marginBottom: 18, marginTop: 14, alignItems: 'center' }}>
                <GoldCard onpress={navigationToGoldUyelik}/>
            </View>

            <FlatList
                data={goldOffers}
                renderItem={renderCard}
                keyExtractor={(item) => item.id}
                numColumns={2}  // 2 sütunlu düzen
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 20,
        // marginTop: 50,
        backgroundColor: "rgba(254,246,240,255)",


    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        // marginBottom: 20,
        marginTop: 40
    },
    list: {
        paddingBottom: 20,
    },
    card: {
        backgroundColor: '#f9f9f9',
        borderRadius: 15,
        //padding: 15,
        marginBottom: 10,
        marginHorizontal: 10,  // Aralarındaki boşluğu artırmak için
        height: 230,
        width: 170,  // Kartın yüksekliğini belirledik
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderColor: 'grey',
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,

        shadowOpacity: 1,
        shadowOffset: 1,
        shadowOffset: {
            width: 2, // sağa doğru
            height: 2,  //aşağı doğru
        },
        shadowOpacity: 0.3, //
        shadowColor: ''
    },
    cardImage: {
        width: 100,  // Resmin genişliği
        height: 100, // Resmin yüksekliği
        borderRadius: 10,  // Resmin kenarlarını yuvarlatmak için
        marginBottom: 10,  // Resim ve metin arasındaki boşluk
    },
    cardText: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },

    ekstraText: {
        fontSize: 15,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    buyButton: {
        backgroundColor: 'gold',
        backgroundColor: 'rgba(243,159,26,255)',

        paddingVertical: 8,
        paddingHorizontal: 35,
        borderRadius: 7,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 3, // alt kenar daha kalın
        borderRightWidth: 3,
    },
    buyButtonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});

export default GoldOffersScreen;
