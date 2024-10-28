import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import Icon3 from 'react-native-vector-icons/FontAwesome5'



const WelcomeCard = ({ usernName }) => {

    const navigation = useNavigation();

    return (

        //Safearea yi temizleyince uyguladigimiz view da kaldiramadigimiz o bosluklar gitti
        // <SafeAreaView styl={styles.safeArea}> 
        // <TouchableOpacity onPress={() => navigation.navigate("FalDetails")}>

        //  <LinearGradient colors={['#00bf8f', '#001550']} style = {{ borderBottomLeftRadius : 32, borderBottomRightRadius : 32}} >
        //  <LinearGradient colors={['#da4453', '#89216b']} style = {{ borderBottomLeftRadius : 32, borderBottomRightRadius : 32}} >
        //  <LinearGradient colors={['#4b6cb7', '#182848']} style = {{ borderBottomLeftRadius : 32, borderBottomRightRadius : 32}} >
        //<LinearGradient colors={['#00bf8f', '#373b44']} style = {{ borderBottomLeftRadius : 32, borderBottomRightRadius : 32}} >
        <LinearGradient colors={['#134e5e', '#71b280']} style={{ borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }} >
            <View style={styles.container}>

                <View style={styles.tabright}>
                    <View style={styles.tabTextContainer}>
                        <Text style={{ color: 'black' }}>255</Text>
                        <Icon3 name="coins" size={17} style={{ paddingLeft: 3 }} color="gold" />
                    </View>

                </View>
                <View style={styles.falciContainer}>

                    <View style={{ flexDirection: 'column', }}>



                        <Text style={styles.userName}>Hoş geldin {usernName}</Text>
                        <Text style={styles.welcomeText}>Ne sevdigin belli, ne sevmedigin </Text>
                        <Text style={styles.welcomeText}>papatya fali gibi</Text>
                        {/* <View style={{width :120, height : 30, backgroundColor : 'white', alignContent : 'center', alignItems : 'center', flex : 1}}>

                    </View> */}
                        <Button text={'Papatya Falıma Bak'} theme="fourth" onPress={() => navigation.navigate("PapatyaFali")} />

                    </View>

                    <View style={{
                        //alignContent: 'center', 
                        //alignItems:'center', 
                        justifyContent: 'center',
                        marginLeft: 15,
                        
                    }}>
                        {/* <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} /> */}
                        <Image source={require('../../Assets/womanCat.png')} style={styles.image} />
                    </View>
                </View>


            </View >
        </LinearGradient>

        // </TouchableOpacity>
        // </SafeAreaView>
    )
}

export default WelcomeCard;

const styles = StyleSheet.create({


    container: {
        //borderRadius: 15,
        borderBottomRightRadius: 32,
        borderBottomLeftRadius: 32,
        // borderColor: '#2d4cb3',
        //borderWidth: 1,
        //marginLeft: 6,
        //marginRight: 6,
        padding: 13,

        paddingTop: 70,

        // backgroundColor: "#6856c2",
        // backgroundColor: "blue",
        // backgroundColor: "#5232a8", //guzel
        // backgroundColor: "#2d4cb3",
        // position : 'absolute',
        // top : 0
        //flex : 1


        //alignContent : 'flex-end',
    },

    falciContainer: {
        flexDirection: 'row',
        marginTop : 15
    },

    image: {
        width: 175,
        height: 195,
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
        fontSize: 54,
        color: 'white'
    },


    welcomeText: {
        color: 'white',
        fontSize: 16,
        marginBottom: 3
    },


    butoncontainer: {
        width: 58,
        height: 34,
        backgroundColor: 'purple'
    },


    butonText: {
        color: 'white'
    },

    tabTextContainer: {
        justifyContent: 'center',
        marginRight: 14,
        flexDirection: 'row',
        //borderWidth : 1,
        //borderColor : 'gold',
        backgroundColor: '#f0efeb',
        borderRadius: 7,
        padding: 7,
        alignItems: 'flex-end',
        justifyContent: 'flex-end'


    },

    tabright: {
        flexDirection: 'row',
        // alignItems : 'flex-end',
        justifyContent: 'flex-end',
        //backgroundColor : 'blue',
        // marginTop : 50,
        //marginBottom : 64
    },




})