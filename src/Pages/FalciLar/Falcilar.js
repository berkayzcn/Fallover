import FalCard from "../../Components/FalciSecme";
import { View, Text, StyleSheet } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";

const Falcilar = () => {
    return(
        <SafeAreaView style={{flex : 1, alignItems : 'center', justifyContent : 'center'}}>


            <FalCard/>

        </SafeAreaView>
        // <View style={styles.container}>
        // </View>
    )
}
export default Falcilar;

const styles = StyleSheet.create({
    container : {
        flex : 1,
        justifyContent : 'center',
        alignItems : 'center',
    }

})


