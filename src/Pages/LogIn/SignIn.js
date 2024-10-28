import React, { useEffect } from "react";
import { Image, ImageBackground, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../../Components/Button";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { useNavigation } from "@react-navigation/native";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import auth from '@react-native-firebase/auth';
import { AppleButton, appleAuth } from '@invertase/react-native-apple-authentication';
import AsyncStorage from "@react-native-async-storage/async-storage";

import { setEmail } from "../../reduxMix/SliceReducer";
import { useDispatch } from "react-redux";

GoogleSignin.configure({
    
    webClientId: '939734907540-iq8o1kvquoiaqrt6endkfo183q5senlm.apps.googleusercontent.com',
});

const SignIn = () => {

    const navigation = useNavigation()
    const dispatch = useDispatch();


    // useEffect(() => {
        
    //     const checkLoginStatus = async () => {
    //         try {
    //             const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
    //             const userEmail = await AsyncStorage.getItem('userEmail');
    //             console.log('isLoggedIn', isLoggedIn, userEmail)
    //             if (isLoggedIn === 'true' && userEmail) {
                   
    //                 dispatch(setEmail(userEmail));
    //                 navigation.navigate('Details');
    //             }
    //         } catch (e) {
    //             console.log('LoginHata.', e);
    //         }
    //     };

    //     checkLoginStatus();
    // }, []);

    useEffect(() => {
        // Giriş yapılıp yapılmadığını kontrol et.
        const checkLoginStatus = async () => {
            try {
                const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
                const userEmail = await AsyncStorage.getItem('userEmail');

                if (isLoggedIn === 'true' && userEmail) {
                    // Eğer giriş yapılmışsa, başka bir sayfaya yönlendir.Yoksa bu page de kalir
                    dispatch(setEmail(userEmail));
                    //navigation.navigate('Details');
                    navigation.navigate('Home');
                }
            } catch (e) {
                console.log('Login durumu kontrol edilemedi.', e);
            }
        };

        checkLoginStatus();
    }, []);



    async function onAppleButtonPress() {
        // Start the sign-in request
        const appleAuthRequestResponse = await appleAuth.performRequest({
            requestedOperation: appleAuth.Operation.LOGIN,
            requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
        });

        // Ensure Apple returned a user identityToken
        if (!appleAuthRequestResponse.identityToken) {
            throw new Error('Apple Sign-In failed - no identify token returned');
        }

        // Create a Firebase credential from the response
        const { identityToken, nonce } = appleAuthRequestResponse;
        const appleCredential = auth.AppleAuthProvider.credential(identityToken, nonce);

        // Sign the user in with the credential
        
        return auth().signInWithCredential(appleCredential);
    }



    async function onGoogleButtonPress() {
        try {


            // Check if your device supports Google Play
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
            // Get the users ID token
            const { idToken, user } = await GoogleSignin.signIn();

            console.log(user)
            // navigation.navigate("Details")
            // Create a Google credential with the token
            const googleCredential = auth.GoogleAuthProvider.credential(idToken);

            //for get email to redux
            //const userCredential = await auth().signInWithCredential(googleCredential),
            
            // Sign-in the user with the credential
            // console.log(googleCredential)
            
            //return auth().signInWithCredential(googleCredential);
            await auth().signInWithCredential(googleCredential);
            dispatch(setEmail(user.email));
            AsyncStorage.setItem('isLoggedIn', 'true')
            AsyncStorage.setItem('userEmail', user.email)
            navigation.navigate("Details")


        } catch (error) {
            console.log(error)
        }
    }

    return (
        <ImageBackground source={require('../../Assets/falloverLogo12.jpeg')} style={styless.backgroundImage} >

            <SafeAreaView style={styless.container}>

       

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
                        <View style={styless.tryCont}>
                        
                            <AppleButton
                                buttonStyle={AppleButton.Style.WHITE}
                                buttonType={AppleButton.Type.SIGN_IN}
                                style={{
                                    width: 190,
                                    height: 45,
                                    //flex : 1,

                                }}
                                onPress={() => onAppleButtonPress().then(() => console.log('Apple sign-in complete!'))}
                            />
                        </View>

                    )}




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





                    {/* <Button text="Sign in with Google " theme="primary" icon={"google"} /> */}
                    {/* <Button text="Sign in with Apple " theme="secondary" icon={"apple"} /> */}

     {/* {Platform.OS === 'ios' && (
                        <TouchableOpacity style={styless.tryCont}>
                            <View style={styless.tryButtonCon}>
                                <Image source={require('../../Assets/appleIcon2.png')} style={styless.tryImage2} />
                                <Text style={styless.tryTitle}>Sign in with Apple </Text>
                            </View>
                        </TouchableOpacity>
                    )} */}