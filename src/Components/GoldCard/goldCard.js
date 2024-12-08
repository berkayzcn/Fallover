import React from "react";
import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import { useSelector } from "react-redux";


const GoldCard = ({onpress}) => {

    const navigation = useNavigation();



    return (

        <TouchableOpacity onPress={onpress}>

            <View style={{ width: 335, height: 135, borderRadius: 15, overflow: "hidden" }}>



                <ImageBackground source={require('../../Assets/golden2.jpeg')}
                    style={{
                        //width : 325,
                        height: 135,
                        borderRadius: 43,

                        //flex : 1
                    }}
                >
                    <View style={styles.container}>

                        <View style={styles.falciContainer}>

                            {/* <View style={{ flexDirection: 'column', justifyContent: 'center',  paddingTop: 5 }}> */}



                            {/* <View style={styles.butoncontainer}>
                                <Button text={'Kesfet'} theme="seventh" onPress={() => navigation.navigate("GoldUyelik")} />


                            </View> */}

                            {/* </View> */}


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
                                {/* <Image source={require('../../Assets/womanCat.png')} style={styles.image} />  */}
                                {/* <Image source={require('../../Assets/golden2.jpeg')} style={styles.image} /> */}
                            </View>


                        </View>


                    </View >
                </ImageBackground>
            </View>

        </TouchableOpacity>

    )
}

export default GoldCard;

const styles = StyleSheet.create({


    container: {
        borderRadius: 15,
        marginHorizontal: 20,
        overflow: 'hidden' //arka plan resminin arkalardan tasmasini eklemek icin.border kullanildigi durumlarda

        //kenarlik ile kalin kenar
        // borderTopWidth: 1,
        // borderLeftWidth: 1,
        // borderBottomWidth: 4, // alt kenar daha kalın
        // borderRightWidth: 4,

        // //golge ile kalin kenar
        // shadowOpacity: 1,
        // shadowOffset: 1,
        // shadowOffset: {
        //     width: 3, // sağa doğru
        //     height: 3,  //aşağı doğru
        // },
        // shadowOpacity: 0.6, // gölgenin opaklığı


        // backgroundColor: "#6856c2",
        // backgroundColor: "blue",
        // backgroundColor: "#5232a8", //guzel
        // backgroundColor: "#2d4cb3",
        // backgroundColor: '#d2e8ff',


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
        width: 148,
        height: 47,
        marginTop: 74,
        paddingRight: 75,
        //marginRight : 23,
        alignItems: 'flex-start',
        //backgroundColor : 'blue',

    },


    butonText: {
        color: 'white'
    }



})