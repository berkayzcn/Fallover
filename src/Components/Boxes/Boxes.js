// import React from "react";
// import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";


// const Boxes = ({image, text, onpress, customBG}) => {
//     return(
        
//         <View style={[styles.container, customBG]}>  
//             <TouchableOpacity onPress={onpress}>
//                 <View>
//                     {/* <Image style={styles.image} source={image}/> */}
//                     <Image style={styles.image} source={image}/>

                 
//                 </View>
//             </TouchableOpacity>
//             <Text style={styles.text}>{text}</Text>
//         </View>
//     )
// }

// export default Boxes ;

// const styles = StyleSheet.create({
//     container : {
//         // width : 40,
//         // height : 40
//         flex : 1,
//        // marginHorizontal : 15,
       
//         borderRadius : 14,
//         margin : 4,
//         alignItems : 'center',
//         width : 50,
//         height : 110,
//         shadowColor : 'white' ,
//         shadowOpacity : 1,
//         shadowOffset : 1,
//         justifyContent : 'center',
        
        
//         borderColor : 'black',
//         borderTopWidth: 1,
//         borderLeftWidth: 1,
//         borderBottomWidth: 4, // alt kenar daha kalın
//         borderRightWidth: 4,
//         // backgroundColor : 'rgba(224,226,229,255)'
       


//         //shadowRadius : 2,
//     },
//     image : {
//         width :'100%',
//         height : '100',
//        // margin : 3,
//        marginLeft : 13,
//        //marginBottom: 4,
//        marginTop : 4,
//        resizeMode : 'cover'
        
        
//     },

//     text : {
//         //margin : 2,
//         color : 'black',
//         marginBottom : 4,
     
//         fontWeight : 'bold',
//         fontSize : 13,
   
//         //fontWeight : '100'
//     }
// })



import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Card = ({ text1, text2, image, onPress, backgroundColor, text3, left }) => {
    return (
        <TouchableOpacity onPress={onPress}>
            <View style={[styles.container, { backgroundColor }]}>
                <View style={styles.imageContainer}>
                    <Image
                        resizeMode='cover' // Görselin tam oturmasını sağlar, gerekirse kırpar.
                        source={image}
                        style={styles.image}
                    />
                </View>
            </View>
            <Text
            style={[{
                fontWeight : 'bold',
                alignItems : 'center',
                fontSize : 13,
                // paddingLeft : 44
               // left : 55,
              // right : 96,
                paddingTop : 5,
                //fontFamily: 'GillSans',
                fontFamily: 'Menlo-Bold',
                // fontFamily: 'Chalkduster',
            }, {left} ]}>{text3}</Text>
        </TouchableOpacity>
    );
};

export default Card;

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        width: 100,
        height: 100,
        borderRadius: 16,
        marginHorizontal: 11,
        borderTopWidth: 1,
        borderLeftWidth: 1,
        borderBottomWidth: 5,
        borderRightWidth: 5,
    },

    imageContainer: {
        width: "100%", // Parent View genişliği
        height: "100%", // Parent View yüksekliği
        overflow: "hidden", // Taşma olursa gizler
        borderRadius: 12, // Görselin köşelerini yuvarlamak için
    },

    image: {
        flex: 1, // Görselin tüm alanı kaplamasını sağlar
        width: "100%",
        height: "100%",
    },
});
