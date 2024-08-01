import React from "react";
import { Image, ImageBackground, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../../Components/Button";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { useNavigation } from "@react-navigation/native";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import auth from '@react-native-firebase/auth';


GoogleSignin.configure({
    webClientId: '1041374468076-vf9bdqi8k4gs5oeol1ojm5i1p1pk2v46.apps.googleusercontent.com',
});

const SignIn = () => {

    const navigation = useNavigation()


    async function onGoogleButtonPress() {
        try {


            // Check if your device supports Google Play
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
            // Get the users ID token
            const { idToken, user } = await GoogleSignin.signIn();

            console.log(user)
            navigation.navigate("Details")
            // Create a Google credential with the token
            const googleCredential = auth.GoogleAuthProvider.credential(idToken);

            // Sign-in the user with the credential
            return auth().signInWithCredential(googleCredential);
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <ImageBackground source={require('../../Assets/falloverLogo3.jpeg')} style={styless.backgroundImage} >

            <SafeAreaView style={styless.container}>

                {/* <View style={styless.imageContainer}>

                <Image style={styless.image} source={require('./../../Assets/falloverLogo1.jpeg')} />
            </View> */}

                <View style={styless.btnStyle}>
                    {/* <TouchableOpacity style = {styless.tryCont} onPress={()=> navigation.navigate('Details')}> */}
                    <TouchableOpacity style={styless.tryCont} onPress={onGoogleButtonPress}>
                        {/* <TouchableOpacity style={styless.tryCont} onPress={()=> onGoogleButtonPress()}> */}
                        <View style={styless.tryButtonCon}>
                            <Image source={require('../../Assets/googleIcon.png')} style={styless.tryImage} />
                            <Text style={styless.tryTitle}>Sign in with Google </Text>
                        </View>
                    </TouchableOpacity>


                    {Platform.OS === 'ios' && (
                        <TouchableOpacity style={styless.tryCont}>
                            <View style={styless.tryButtonCon}>
                                <Image source={require('../../Assets/appleIcon2.png')} style={styless.tryImage2} />
                                <Text style={styless.tryTitle}>Sign in with Apple </Text>
                            </View>
                        </TouchableOpacity>
                    )}



                    {/* <Button text="Sign in with Google " theme="primary" icon={"google"} /> */}
                    {/* <Button text="Sign in with Apple " theme="secondary" icon={"apple"} /> */}

                </View>

                <Pressable />


            </SafeAreaView>

        </ImageBackground>

    )
}

export default SignIn;

const styless = StyleSheet.create({
    container: {
        //backgroundColor : '#fcbe03',
        //backgroundColor: '#fcc203',
        flex: 1,
        justifyContent: 'flex-end',
    },
    btnStyle: {
        marginBottom: 29
    },

    image: {
        width: 300,
        height: 300,
    },

    imageContainer: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    backgroundImage: {
        flex: 1,
        justifyContent: 'center',
        resizeMode: 'contain'

    },

    tryButtonCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },

    tryImage: {
        width: 38,
        height: 38
    },

    tryImage2: {
        width: 30,
        height: 35
    },

    tryCont: {
        padding: 8,
        margin: 10,
        alignItems: 'center',
        borderRadius: 25,
        //backgroundColor: '#3369b0',
        backgroundColor: 'white',
        borderColor: '#00897b',
        borderColor: '#e0752d',
        borderWidth: 1,
    },

    tryTitle: {
        marginLeft: 5,
        color: 'black',
        fontWeight: 'bold',
        fontSize: 17,

    }


})