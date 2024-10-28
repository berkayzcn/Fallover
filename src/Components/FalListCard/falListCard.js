import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Button from "../Button";
import { useNavigation } from "@react-navigation/native";


const FalCard = ({ falciName, falText }) => {

const navigation = useNavigation();

    return (
        // <SafeAreaView>
            <TouchableOpacity onPress={() => navigation.navigate("FalDetails")}>

            <View style={styles.container}>

                <View style={styles.falTitle}>
                    <Image source={require('../../Assets/falciDilek.jpeg')} style={styles.image} />
                    <View style={styles.falciIsimTarihContainer}>
                        <Text style={styles.falcIsim}>Falci Adi</Text>
                        <Text style={styles.tarih}>8.12.2024</Text>
                    </View>
                </View>

                <View style = {styles.falYorum} >
                    <Text>Fal Yorumu asmd,nf asdnfnasdffaskdjnfkansdfknaksdf aklsdfnklasdnfklansdf kalsk ....</Text>
                </View>
{/* 
                <View style={styles.butoncontainer}>
                <TouchableOpacity>
                <Text style={styles.butonText}>
                Asdfasdf
                </Text>
                </TouchableOpacity>
            </View> */}

            </View>
            </TouchableOpacity>
        // </SafeAreaView>
    )
}

export default FalCard;

const styles = StyleSheet.create({

    container : {
        borderRadius : 5,
        borderColor : 'white',
        borderWidth : 2,
        marginLeft : 6,
        marginRight : 6,
        padding : 7,
        backgroundColor : 'white',
        shadowColor : 'grey',
        shadowOpacity : 1,
        //  shadowOffset : 2,
         shadowRadius : 5,
   

       // marginTop : ,
       
       
   
    },

    falTitle: {
        flexDirection: 'row',
    },

    image: {
        width: 45,
        height: 45,
        borderRadius: 45,
    },

    falciIsimTarihContainer: {
        // paddingTop: 12,
        // paddingLeft: 8,
        
        justifyContent : 'center',
        alignItems : 'center',
        paddingLeft : 4

    },

    falcIsim : {
        // fontFamily : 'Party LET',
        fontSize : 15,
        fontFamily: 'MarkerFelt-Thin',
        
    },

    tarih : {
        fontSize : 12,
     
    },

    falYorum : {
        paddingTop : 14,
        paddingLeft : 12,
        paddingBottom : 4
    },

    butoncontainer : {
         width : 58,
         height : 34,
        backgroundColor : 'purple'
    },

    butonText : {
        color : 'white'
    }

})