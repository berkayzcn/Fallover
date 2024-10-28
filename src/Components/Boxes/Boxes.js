import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const Boxes = ({image, text}) => {
    return(
        <View style={styles.container}>  
            <TouchableOpacity>
                <View>
                    {/* <Image style={styles.image} source={image}/> */}
                    <Image style={styles.image} source={image}/>
                    <Text style={styles.text}>{text}</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

export default Boxes ;

const styles = StyleSheet.create({
    container : {
        // width : 40,
        // height : 40
        flex : 1,
        borderWidth : 3,
        borderRadius : 14,
        borderColor : 'purple',
        borderColor : 'grey',
        margin : 4,
        alignItems : 'center',
        width : 50,
        height : 110,
        shadowColor : 'white' ,
        shadowOpacity : 1,
        shadowOffset : 1,
        justifyContent : 'center',

        //shadowRadius : 2,
    },
    image : {
        width : 60,
        height : 60,
       // margin : 3,
       marginLeft : 13,
       marginBottom: 4,
       marginTop : 4
        
        
    },

    text : {
        //margin : 2,
        marginBottom : 4,
        fontFamily: 'MarkerFelt-Thin',
        fontWeight : '100'
    }
})