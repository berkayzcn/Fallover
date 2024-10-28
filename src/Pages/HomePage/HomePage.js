

import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from "react-native";
import FalCard from "../../Components/FalListCard/falListCard";
import { useNavigation } from "@react-navigation/native";
import WelcomeCard from "../../Components/WelcomeCard";
import BurcYorumCard from "../../Components/BurcYorumCard";
import Boxes from "../../Components/Boxes";
import LinearGradient from "react-native-linear-gradient";
import Button from "../../Components/Button";
import Cards from "../../Components/Cards";

const FalList = () => {

    const navigation = useNavigation();

    const handleButtonPress = () => {
        navigation.navigate('Details');
    };

     const burcNav = () => {
        navigation.navigate("BurcYorum")
     }

    // const presButton = (navigation) => {
    //     navigation.navigate({navigation})
    // }

    const localImage = require('./../../Assets/SatinAl.png');
    const localImage2 = require('./../../Assets/altinKazan.png');
    const removeAdd = require('./../../Assets/removeAdd.png');


    const cardImage = require('./../../Assets/turkishCup13.png');
    const card2Image2 = require('./../../Assets/horoscope12.png');
    const cardImage3 = require('./../../Assets/removeAdd.png');

    return (
        <View style={styles.container}>
            {/* <View style={{ marginTop: 9, marginBottom: 5, marginHorizontal: 4 }}> */}
            <View style={{ marginBottom: 5, }}>
                <WelcomeCard />
            </View>

            <View style={styles.boxesContainer}>
                <Boxes text={"Altın Satın Al"} image={localImage} />
                <Boxes text={'Altın Kazan!'} image={localImage2} />
                <Boxes text={"Reklam Kaldır"} image={removeAdd} />
            </View>

            {/* Yatay kaydırılabilir kartlar */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
                {/* Burç Yorum Kartı */}
        
                    <Cards image={cardImage} text1={"Kahve"} text2={"Falı"} onPress={handleButtonPress}/>
                    <Cards image={card2Image2} text1={"Günlük Burç"} text2={"Yorumun"} onPress={burcNav}/>
                    <Cards image={cardImage} text1={"Fallarımı"} text2={"Göster"} />
                    <Cards image={cardImage} text1={"Günlük Burç"} text2={"Yorumun"} />
        

                {/* <View style={styles.card}>
                    <Cards image={cardImage} text1={"Kahve"} text2={"Falı"} />
                </View> */}

                

                {/* <View style={styles.card}>
                    <BurcYorumCard />
                </View> */}


                {/* Fallarım Kartı */}
                {/* <LinearGradient colors={['#667db6', '#0082c8']} style={styles.card}>
                    <View style={styles.fallCardContent}>
                        <Text style={styles.fallText}>Fallarım</Text>
                        <FalCard falciName={"anonim"} falText={"Asdfasdf"} />
                        <Button text={"Bütün Fallarımı Göster"} theme="fiveth" />
                    </View>
                </LinearGradient> */}

                {/* Fal Kapat Kartı */}
                {/* <LinearGradient colors={['#C33764', '#1D2671']} style={styles.card}>
                    <TouchableOpacity style={styles.fixedButton} onPress={handleButtonPress}>
                        <Image source={require('./../../Assets/coffeeCup.png')} style={styles.buttonImage} />
                    </TouchableOpacity>
                    <Text style={styles.belowText}>Fal Kapat</Text>
                </LinearGradient> */}

            </ScrollView>




        </View>
    );
}

export default FalList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor : 'white',

    },
    boxesContainer: {
        flexDirection: 'row',
        margin: 5,
        marginTop : 12,
        marginBottom : 12
    },
    scrollContainer: {
        marginTop: 10,
        // shadowOffset : 132,
        //shadowRadius : 82,
        // shadowOpacity : 1,
        // shadowColor : 'grey',
        paddingTop : 6,
        
        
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
});


