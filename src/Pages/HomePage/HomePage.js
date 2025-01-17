import React, { useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView, TextInput } from "react-native";
import FalCard from "../../Components/FalListCard/falListCard";
import { useNavigation } from "@react-navigation/native";
import WelcomeCard from "../../Components/WelcomeCard";
import BurcYorumCard from "../../Pages/BurcYorumCard";
import Boxes from "../../Components/Boxes";
import LinearGradient from "react-native-linear-gradient";
import Button from "../../Components/Button";
import Cards from "../../Components/Cards";
import auth from "@react-native-firebase/auth"
import database from "@react-native-firebase/database"

//reduxyeni
import { useSelector, useDispatch } from "react-redux";
import { SetName, SetGender, SetBirthDate, SetRelationship, SetZodiacSign } from "../../Redux/action";

const FalList = () => {

    const dispatch = useDispatch();

    const fetchCurrentUserDataFromDatabase = async () => {

        // const dispatch = useDispatch(); 
        //dispatch i bir hook icinde tanilama.burada oldugu gibi.disinda tanimlayip oyle kullan

        try {
            const user = auth().currentUser;

            if (!user) {
                throw new Error('Kullanıcı giriş yapmamış.');
            }

            // Realtime Database'den veriyi al
            const userSnapshot = await database()
                .ref(`/users/${user.uid}`)
                .once('value');

            if (!userSnapshot.exists()) {
                throw new Error('Kullanıcı verisi bulunamadı.');
            }

            const data = userSnapshot.val();
            //console.log(data.email);
            // dispatch(SetName(data.email))
            dispatch(SetName(data.name));
            dispatch(SetBirthDate(data.birthdate));
            dispatch(SetGender(data.gender));
            dispatch(SetRelationship(data.relationShip));
            dispatch(SetZodiacSign(data.zodiacSign))
            // dispatch


            //return data

        } catch (error) {
            console.error('Hata oluştu:', error);
            throw error;
        }
    };

    useEffect(() => {

        // getCurrentUser();
        fetchCurrentUserDataFromDatabase();
    }, []) // Boş bir bağımlılık dizisi kullanarak sadece bileşenin ilk renderında çalışmasını sağlıyoruz


    const { GeneralResponse } = useSelector(state => state);
    const {GeneralResponse3} = useSelector(state => state)


    const navigation = useNavigation();

    const handleButtonPress = () => {
        navigation.navigate('Details');
    };

    const burcNav = () => {
        navigation.navigate("BurcYorum")
    }

    const goldenNav = () => {
        navigation.navigate("AltinDeneme")
    }

    const goldUyelikNav = () => {
        navigation.navigate("GoldUyelik")
    }

    // const localImage = require('./../../Assets/SatinAl.png');
    const localImage = require('./../../Assets/altin14.jpeg');
    // const localImage2 = require('./../../Assets/watch2.png');
    const localImage2 = require('./../../Assets/watch.jpeg');
    const removeAdd = require('./../../Assets/removeAdd.png');

    // const cardImage = require('./../../Assets/turkishCup13.png');
    const cardImage = require('./../../Assets/fincan8.jpeg');
    // const card2Image2 = require('./../../Assets/horoscope12.png');
    const card2Image2 = require('./../../Assets/astrolojiharitasi.jpeg');
    const cardImage3 = require('./../../Assets/fincan15.jpeg');


    return (

        <View style={styles.container}>
            {/* <View style={{ marginTop: 9, marginBottom: 5, marginHorizontal: 4 }}> */}

            <View style={{ marginBottom: 5, marginTop: 8 }}>
                <WelcomeCard />
            </View>




            <View style={{ marginHorizontal: 15, marginTop: 23 }}>
                <Text style={styles.cardText}>Fal ve Daha fazlası</Text>
            </View>

            <View style={{ marginBottom: 15 }}>
                {/* Yatay kaydırılabilir kartlar */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
                    {/* Burç Yorum Kartı */}
                    <Cards image={cardImage} text1={"Kahve"} text2={"Falı"} text3={"Kahve Falı"} onPress={handleButtonPress} backgroundColor={'#fde4dd'} />
                    {/* <Cards image={card2Image2} text1={"Günlük Burç"} text2={"Yorumun"} onPress={burcNav} backgroundColor={'#d2e8ff'} /> */}
                    <Cards image={card2Image2} text1={"Günlük Burç"} text2={"Yorumun"} text3={"Astroloji"} onPress={burcNav} backgroundColor={'#cce4eb'} />
                    <Cards image={cardImage3} text1={"Fallarımı"} text2={"Göster"} text3={"Tum Fallarim"} />

                </ScrollView>
            </View>

            <View style={{ marginHorizontal: 15, marginTop: 13, marginBottom: 7 }}>
                <Text style={styles.cardText2}>Altın Al & Kazan</Text>
            </View>
            <View style={styles.boxesContainer}>
                <Boxes left={34} text3={'Altin Al'} image={localImage} onPress={goldenNav} />
                <Boxes left={16} text3={'Altın Kazan!'} customBG={{ backgroundColor: 'rgba(224,226,229,255)' }} image={localImage2} />
                <Boxes left={14} text3={"Reklam Kaldır"} customBG={{ backgroundColor: 'rgba(253,200,192,255)' }} image={removeAdd} onPress={goldUyelikNav} />
            </View>



        </View>
    );
}

export default FalList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        backgroundColor: "rgba(254,246,240,255)",


    },
    boxesContainer: {
        flexDirection: 'row',
        //margin: 5,
        //marginTop: 12,
        //marginBottom: 12,
        marginHorizontal: 15
    },
    scrollContainer: {
        marginTop: 10,
        // shadowOffset : 132,
        //shadowRadius : 82,
        // shadowOpacity : 1,
        // shadowColor : 'grey',
        paddingTop: 3,
        marginHorizontal: 12,


    },
    card: {
        width: 250, // Sabit genişlik
        height: 300, // Sabit yükseklik
        borderRadius: 15,
        padding: 10,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fallCardContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    fallText: {
        fontFamily: 'MarkerFelt-Thin',
        fontSize: 22,
        color: 'white',
        marginBottom: 5,
    },
    fixedButton: {
        borderWidth: 3,
        borderColor: '#6856c2',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        width: 60,
        height: 60,
    },
    buttonImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    belowText: {
        color: 'white',
        fontSize: 22,
        fontFamily: 'Party LET',
        fontWeight: 'bold',
        marginTop: 10,
    },

    cardText: {
        fontSize: 21,
        fontWeight: '400',
        marginBottom: 4,
        marginTop: 4,
        fontWeight: 'bold',
        paddingLeft: 4,
        fontFamily: 'GillSans',
        //fontFamily: 'HoeflerText-Black',
        //fontFamily: 'Menlo-Bold',
        // fontFamily: 'Chalkduster',
        //fontFamily: 'Copperplate', //G
    },


    cardText2: {
        fontSize: 20,
        fontWeight: '400',
        marginBottom: 3,
        fontFamily: 'GillSans',
        fontFamily: 'Iowan Old Style',
        fontFamily: 'HoeflerText-Black',
        fontFamily: 'Menlo-Bold',
        fontFamily: 'Hoefler Text',
        fontFamily: 'GillSans',

        paddingLeft: 4,
        fontWeight: 'bold',
        color: 'grey'
    },
});