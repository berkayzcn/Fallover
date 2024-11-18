import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Card = ({ text1, text2, image, onPress, navigation, backgroundColor }) => {

    // const navigation = useNavigation();

    return (
        <TouchableOpacity onPress={onPress}>
            {/* <TouchableOpacity onPress={() => navigation.navigate({onPress})}> */}

            {/* <View style={styles.container}> */}
            <View style={[styles.container, { backgroundColor }]}>

                <View>
                    <View>
                        <View style={{ alignItems: 'center', marginBottom: 4 }}>

                            <Image source={image} style={styles.image} />
                        </View>

                        <View style={{ alignItems: 'center', marginLeft: 1, justifyContent: 'center' }}>
                            <Text style={styles.textStyle}>{text1} </Text>
                            <Text style={styles.textStyle}>{text2} </Text>
                        </View>

                    </View>
                </View>

            </View>
        </TouchableOpacity>

    )
}

export default Card;

const styles = StyleSheet.create({
    container: {

        justifyContent: "center",
        alignItems: 'center',
        //borderWidth: 1,
        width: 165,
        height: 160,
        // backgroundColor: 'yellow',
        borderRadius: 16,
        // backgroundColor: '#fde4dd',
        marginHorizontal: 7,
        // shadowRadius : ,
        // shadowColor: "#ebedf0",
        // shadowOpacity: 1,
        // shadowColor: "grey",
        // shadowRadius: 4,


        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,

        //golge ile kalin kenar
        // shadowOpacity: 1,
        // shadowOffset: 1,
        // shadowOffset: {
        //     width: 3, // sağa doğru
        //     height: 3,  //aşağı doğru
        // },
        // shadowOpacity: 0.6, // gölgenin opaklığı
    },

    image: {
        width: 80,
        height: 79,
        justifyContent: 'center',


    },

    textStyle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: "#2f2851",
        fontFamily: 'Menlo-Bold',
        fontFamily: 'GillSans',
        fontFamily: 'Bradley Hand', //G
        fontFamily: 'Copperplate', //G

    }

})