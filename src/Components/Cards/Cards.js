import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Card = ({ text1, text2, image, onPress, navigation }) => {

// const navigation = useNavigation();

    return (
         <TouchableOpacity onPress={onPress}>
        {/* <TouchableOpacity onPress={() => navigation.navigate({onPress})}> */}

            <View style={styles.container}>
                <View>
                    <View>
                        <View style={{ alignItems : 'center', marginBottom : 4}}>

                        <Image source={image} style={styles.image} />
                        </View>

                        <View style={{ alignItems: 'flex-start', marginLeft: 1, justifyContent : 'center'}}>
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
        width: 155,
        height: 257,
       // backgroundColor: 'yellow',
        borderRadius: 16,
       backgroundColor: '#fde4dd',
        marginHorizontal: 7,
        // shadowRadius : ,
        // shadowColor: "#ebedf0",
        shadowOpacity: 1,
        shadowColor: "grey",
        shadowRadius: 4,
    },

    image: {
        width: 100,
        height: 110,
        justifyContent : 'center',
        
        
    },

    textStyle: {
        fontSize: 32,
        fontWeight: '600',
        color: "#2f2851",

    }

})