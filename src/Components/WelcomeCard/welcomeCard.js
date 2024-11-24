import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import { useSelector } from "react-redux";


const WelcomeCard = ({ usernName }) => {

    const navigation = useNavigation();

    const { GeneralResponse } = useSelector(state => state);

    return (

        <View style={{ marginTop: 17 }}>

            <View style={{ marginHorizontal: 19, marginBottom: 15 }}>
                <Text style={styles.welcomeText}>
                    Hoșgeldin, {GeneralResponse.name}
                </Text>
            </View>

            <View style={styles.container}>
                <View style={styles.falciContainer}>

                    <View style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', paddingLeft: 8, paddingTop: 5 }}>

                        <Text style={styles.textStyle}>Ne sevdigin belli, ne sevmedigin </Text>
                        <Text style={styles.textStyle}>papatya fali gibi</Text>

                        <View style={styles.butoncontainer}>
                            <Button text={'Papatya Falıma Bak'} theme="fourth" onPress={() => navigation.navigate("PapatyaFali")} />
                        </View>

                    </View>

                    <View style={{
                        //alignContent: 'center', 
                        alignItems: 'flex-end',
                        justifyContent: 'flex-end',
                        //marginLeft: 3
                        paddingLeft: 4,
                        marginLeft: 21,
                        //backgroundColor : 'blue'
                    }}>
                        {/* <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} /> */}
                        <Image source={require('../../Assets/womanCat.png')} style={styles.image} />
                    </View>


                </View>


            </View >
        </View>

    )
}

export default WelcomeCard;

const styles = StyleSheet.create({


    container: {
        borderRadius: 15,
        marginHorizontal: 20,

        //kenarlik ile kalin kenar
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,

        //golge ile kalin kenar
        shadowOpacity: 1,
        shadowOffset: 1,
        shadowOffset: {
            width: 3, // sağa doğru
            height: 3,  //aşağı doğru
        },
        shadowOpacity: 0.6, // gölgenin opaklığı


        // backgroundColor: "#6856c2",
        // backgroundColor: "blue",
        // backgroundColor: "#5232a8", //guzel
        // backgroundColor: "#2d4cb3",
        backgroundColor: '#d2e8ff',


    },

    falciContainer: {
        flexDirection: 'row',
    },

    image: {
        width: 95,
        height: 135,


        // backgroundColor : 'grey'
        //borderRadius: 45,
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


    textStyle: {

        color: 'black',
        fontSize: 17,
        fontWeight: '400',
        marginBottom: 3,
        fontFamily: 'GillSans',
        //fontFamily: 'Iowan Old Style',
        //fontFamily: 'HoeflerText-Black',
        //fontFamily: 'Menlo-Bold',
        //fontFamily: 'Hoefler Text',
        // fontFamily: 'PHOSPHATE',
        //fontFamily: 'HoeflerText-Black',
        //fontFamily: 'Bradley Hand', //G
        //fontFamily: 'Menlo-Bold',
        //fontFamily: 'Iowan Old Style',
        //fontFamily: 'AmericanTypewriter-CondensedLight',
        //fontFamily: 'Hoefler Text',        
        //      fontFamily: 'American Typewriter',
        //fontFamily: 'Marker Felt', //G
        //fontWeight : '500',
        //fontFamily: 'AcademyEngravedLetPlain',
        //fontFamily: 'Noteworthy', //G
        //fontFamily: 'Copperplate', //G
        paddingLeft: 4

    },

    welcomeText: {
        fontSize: 27,
        marginBottom: 3,   
        //fontFamily: 'HoeflerText-Black',
        //fontFamily: 'Bodoni 72 Smallcaps',
        fontFamily: 'Chalkduster',

        paddingLeft: 4,
        //fontFamily: 'Bradley Hand', //G
        //fontFamily: 'Menlo-Bold',
        //fontFamily: 'Iowan Old Style',
        //fontFamily: 'AmericanTypewriter-CondensedLight',
        //fontFamily: 'Hoefler Text',        
        //      fontFamily: 'American Typewriter',
        //fontFamily: 'Marker Felt', //G
        //fontWeight : '500',
        //fontFamily: 'AcademyEngravedLetPlain',
        //fontFamily: 'Noteworthy', //G
        //fontFamily: 'Copperplate', //G
    },


    butoncontainer: {
        width: 208,
        height: 47,
        // backgroundColor: 'purple',
        // justifyContent : 'flex-end',
        alignItems: 'center'
    },


    butonText: {
        color: 'white'
    }



})