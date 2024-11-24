import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../../Components/Button";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";


const WelcomeCard = ({ usernName }) => {

    const navigation = useNavigation();

    const { GeneralResponse } = useSelector(state => state);

    return (

        //Safearea yi temizleyince uyguladigimiz view da kaldiramadigimiz o bosluklar gitti
        // <SafeAreaView styl={styles.safeArea}> 
        // <TouchableOpacity onPress={() => navigation.navigate("FalDetails")}>

        <View style={{backgroundColor: "rgba(254,246,240,255)", flex : 1}}>

            <View style={styles.container}>

                <View style={styles.userContainer}>

                    <View style={{
                        //alignContent: 'center', 
                        //alignItems:'center', 
                        justifyContent: 'center',
                        //marginLeft: 15,
                        alignItems: 'center',
                    }}>
                        <TouchableOpacity>
                            <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} />
                        </TouchableOpacity>
                        <Text style={styles.userName}>userName</Text>
                        <Text style={styles.userName}>{GeneralResponse.name}</Text>
                        <Text style={{ color: 'white' }}>27 Yasinda </Text>
                        <Text style={{ color: 'white' }} >Evli</Text>
                    </View>
                </View>
            </View>

            

            <View style={{ marginHorizontal : 22, height : 350, paddingTop : 15, }}>
                <Text style={{ fontWeight: '450', fontSize: 25 }}>
                    Fallarım
                </Text>
                <Text>asdfasdfdsa sakjdnfklasdjf akljsdnfka.sdnf jkansflkaj.ns dflkja.nsd flkajdsnfljkasdnf lka.sdjn flkajsdnflka.jnd sflkaj dsflkf</Text>
               
                <Text>asdfasdfdsaf</Text>
            </View>

            <View style={{ justifyContent: 'flex-end', alignItems: 'center', marginTop : 25 }}>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}>Uygulama ile ilgili sormak istediklerini bize mesaj</Text>
                <Text style={{ alignItems: 'center', fontWeight: '600', fontSize: 15, color: 'grey' }}> gönderebilirsin</Text>
                <View style={{ bottom: 8 }}>
                    <Button text={'Mesaj Gõnder'} theme="third" />
                </View>
            </View>




        </View>
        // </TouchableOpacity>


        // </SafeAreaView>
    )
}

export default WelcomeCard;

const styles = StyleSheet.create({


    container: {

        borderRadius: 15,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,
        marginHorizontal: 20,

        padding: 13,
        justifyContent: 'center',
        alignItems: 'center',
        //backgroundColor: "#6856c2",
        // backgroundColor: "blue",
        backgroundColor: "#5232a8", //guzel
        backgroundColor: "#2d4cb3",
        backgroundColor: '#d2e8ff',


        // backgroundColor: "white",
        // position : 'absolute',
        // top : 0
        //flex : 1


        //alignContent : 'flex-end',
    },

    userContainer: {
        flexDirection: 'row',
    },

    image: {
        width: 85,
        height: 85,
        borderRadius: 45,
        // alignSelf: 'flex-end',
        //flexDirection: 'row'
        // alignContent : 'center',
        //alignSelf : 'center',
        //justifyContent : 'center'

    },

    falciIsimContainer: {
        paddingTop: 12,
        paddingLeft: 8,
    },


    userName: {
        fontFamily: 'Party LET',
        fontSize: 32,
        color: 'white'
    },


    welcomeText: {
        color: 'white',
        fontSize: 14,
        marginBottom: 3
    },


    butoncontainer: {
        width: 58,
        height: 34,
        backgroundColor: 'purple'
    },


    butonText: {
        color: 'white'
    }



})