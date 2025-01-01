import React from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image } from 'react-native';
import WelcomeCard from '../Profile';
import GoldCard from '../../Components/GoldCard';
import GoldTitle from '../../Components/GoldenTitleCard/goldenTitle';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome'; // "X" ikonu için


// import Purchases from 'react-native-purchases';

// Purchases.configure({
//     apiKey: 'appl_oFJPbHrGFfqrUdMyJCZfpsVtnmq', // RevenueCat'ten aldığınız API Key
// });



const GoldOffersScreen = () => {

    

    const navigation = useNavigation();

    const goldOffers = [
        { id: '1', amount: '100 Altın', ekstra: '+50 Altın BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '2', amount: '250 Altın', ekstra: '+100 Altın BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '3', amount: '500 Altın', ekstra: '+150 Altın BEDAVA!', image: require('./../../Assets/golden.png') },
        { id: '4', amount: '1000 Altın', ekstra: '+200 Altın BEDAVA!', image: require('./../../Assets/golden.png') },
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

    const purchasePackage = async (packageIdentifier) => {
        try {
            const { purchaserInfo, productIdentifier } = await Purchases.purchaseProduct(packageIdentifier);
    
            // Kullanıcının satın alma işlemi başarılı olduysa
            if (purchaserInfo.entitlements.active.gold_offers) {
                console.log(`Kullanıcı ${productIdentifier} satın aldı!`);
                alert('Satın alma işlemi başarılı!');
            }
        } catch (error) {
            if (error.userCancelled) {
                alert('Satın alma işlemi iptal edildi.');
            } else {
                console.error('Satın alma hatası:', error);
                alert('Bir hata oluştu. Lütfen tekrar deneyin.');
            }
        }
    };
    

    return (
        <View style={styles.container}>
          <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                <Icon name="times" size={24} color="black" />
            </TouchableOpacity>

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
                keyExtractor={(item) => item.id} //opsiyonel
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

    closeButton: {
        position: 'absolute',
        top: 60,
        //marginTop : 60,
        left: 345,
        zIndex: 1,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        // marginBottom: 20,
        marginTop: 55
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
