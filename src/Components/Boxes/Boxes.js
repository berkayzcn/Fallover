import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const Boxes = ({image, text, onpress}) => {
    return(
        
        <View style={styles.container}>  
            <TouchableOpacity onPress={onpress}>
                <View>
                    {/* <Image style={styles.image} source={image}/> */}
                    <Image style={styles.image} source={image}/>

                 
                </View>
            </TouchableOpacity>
            <Text style={styles.text}>{text}</Text>
        </View>
    )
}

export default Boxes ;

const styles = StyleSheet.create({
    container : {
        // width : 40,
        // height : 40
        flex : 1,
       // marginHorizontal : 15,
       
        borderRadius : 14,
        margin : 4,
        alignItems : 'center',
        width : 50,
        height : 110,
        shadowColor : 'white' ,
        shadowOpacity : 1,
        shadowOffset : 1,
        justifyContent : 'center',
        
        
        borderColor : 'black',
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 4, // alt kenar daha kalın
        borderRightWidth: 4,
       


        //shadowRadius : 2,
    },
    image : {
        width : 62,
        height : 60,
       // margin : 3,
       marginLeft : 13,
       marginBottom: 4,
       marginTop : 4
        
        
    },

    text : {
        //margin : 2,
        color : 'black',
        marginBottom : 4,
        //fontFamily: 'MarkerFelt-Thin',
        
        //fontFamily: 'Hoefler Text',
        //fontFamily: 'Menlo-Bold',
        //fontFamily: 'Gilsans',
        fontWeight : 'bold',
        fontSize : 13,
   
        //fontWeight : '100'
    }
})