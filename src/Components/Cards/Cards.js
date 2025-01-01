
// })

import { useNavigation } from "@react-navigation/native";
import React from "react";
import { StyleSheet, View, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Card = ({ text1, text2, image, onPress, backgroundColor, text3 }) => {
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
            style={{
                fontWeight : 'bold',
                alignItems : 'center',
                // paddingLeft : 44
                left : 55,
                paddingTop : 5
            }}>{text3}</Text>
        </TouchableOpacity>
    );
};

export default Card;

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
        width: 165,
        height: 160,
        borderRadius: 16,
        marginHorizontal: 7,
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
