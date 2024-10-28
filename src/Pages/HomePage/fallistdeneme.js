import React from "react";
import { StyleSheet, Text, View, TouchableOpacity, Image, ScrollView } from "react-native";
import FalCard from "../../Components/FalListCard/falListCard";
import { useNavigation } from "@react-navigation/native";
import WelcomeCard from "../../Components/WelcomeCard";
import { SafeAreaView } from "react-native-safe-area-context";
import BurcYorumCard from "../../Components/BurcYorumCard";
import Boxes from "../../Components/Boxes";
import LinearGradient from "react-native-linear-gradient";
import Button from "../../Components/Button";

const FalList = () => {
    const navigation = useNavigation();
    const handleButtonPress = () => {
        navigation.navigate('Details');
    };

    const localImage = require('./../../Assets/golden.png');
    const localImage2 = require('./../../Assets/golden3.png');
    const removeAdd = require('./../../Assets/removeAdd.png');

    return (
        <View style={styles.container}>
            <View style={{ marginTop: 9, marginBottom: 5, marginHorizontal: 4 }}>
                <WelcomeCard />
            </View>

            <View style={styles.boxesContainer}>
                <Boxes text={"Altın Satın Al"} image={localImage} />
                <Boxes text={'Altın Kazan!'} image={localImage2} />
                <Boxes text={"Reklam Kaldır"} image={removeAdd} />
            </View>

            {/* Yatay kaydırılabilir kartlar */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scrollContainer}>
                {/* Burç Yorum Kartı */}
                <View style={styles.card}>
                    <BurcYorumCard />
                </View>

                {/* Fallarım Kartı */}
                <LinearGradient colors={['#667db6', '#0082c8']} style={styles.fallCard}>
                    <View style={styles.fallCardContent}>
                        <Text style={styles.fallText}>Fallarım</Text>
                        <FalCard falciName={"anonim"} falText={"Asdfasdf"} />
                        <Button text={"Bütün Fallarımı Göster"} theme="fiveth" />
                    </View>
                </LinearGradient>

                {/* Fal Kapat Kartı */}
                <LinearGradient colors={['#C33764', '#1D2671']} style={styles.falKapatCard}>
                    <TouchableOpacity style={styles.fixedButton} onPress={handleButtonPress}>
                        <Image source={require('./../../Assets/coffeeCup.png')} style={styles.buttonImage} />
                    </TouchableOpacity>
                    <Text style={styles.belowText}>Fal Kapat</Text>
                </LinearGradient>
            </ScrollView>
        </View>
    );
}

export default FalList;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    boxesContainer: {
        flexDirection: 'row',
        margin: 5,
    },
    scrollContainer: {
        marginTop: 10,
    },
    card: {
        width: 250,
        marginHorizontal: 10,
    },
    fallCard: {
        width: 250,
        borderRadius: 15,
        padding: 10,
        marginHorizontal: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
    fallCardContent: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    fallText: {
        fontFamily: 'MarkerFelt-Thin',
        fontSize: 22,
        color: 'white',
        marginBottom: 5,
    },
    falKapatCard: {
        width: 250,
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 10,
    },
    fixedButton: {
        borderWidth: 3,
        borderColor: '#6856c2',
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
        width: 60,
        height: 60,
    },
    buttonImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    belowText: {
        color: 'white',
        fontSize: 22,
        fontFamily: 'Party LET',
        fontWeight: 'bold',
        marginTop: 10,
    },
});
