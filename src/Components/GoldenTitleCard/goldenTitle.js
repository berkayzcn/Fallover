import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import { useSelector } from "react-redux";


const GoldTitle = () => {

    const navigation = useNavigation();

    return (

        <View>
            <View style={styles.container}>
                <View style={styles.falciContainer}>
                    <View style={{
                        //alignContent: 'center', 
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        //marginLeft: 3
                        // paddingLeft: 4,
                        marginLeft: 11,
                        //backgroundColor : 'blue'
                    }}>
                        {/* <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} /> */}
                        <Image source={require('../../Assets/womanCat.png')} style={styles.image} />
                    </View>
                    <View style={{ flexDirection: 'column', justifyContent: 'center', alignItems: 'center', paddingTop: 5, maxWidth : 220 }}>
                        {/* <Text style={styles.textStyle}>Kredin bittiyse kolayca ve guvenli altin paketi satin al, fallarin aksamasin  </Text> */}
                        <Text style={styles.textStyle}>Altinin bittiyse kolayca paket satin al fallarin aksamasin</Text>
                    </View>
                </View>
            </View >
        </View>

    )
}

export default GoldTitle;

const styles = StyleSheet.create({

    container: {
        borderRadius: 15,
        marginHorizontal: 20,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        width: 340,
        height: 105
    },

    falciContainer: {
        flexDirection: 'row',
    },

    image: {
        width: 95,
        height: 115,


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
        textAlign: 'center',
        maxWidth: 250,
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
        // paddingLeft: 4

    },

    welcomeText: {
        fontSize: 27,
        marginBottom: 3,
        fontFamily: 'Chalkduster',
        paddingLeft: 4,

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