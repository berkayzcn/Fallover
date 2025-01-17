import React, { useEffect } from "react";
import { Image, ImageBackground, Pressable, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Button from "../../Components/Button";
import Icon from "react-native-vector-icons/MaterialCommunityIcons"
import { useNavigation } from "@react-navigation/native";
import { GoogleSignin, statusCodes } from "@react-native-google-signin/google-signin";
import auth from '@react-native-firebase/auth';
import { AppleButton, appleAuth } from '@invertase/react-native-apple-authentication';
import AsyncStorage from "@react-native-async-storage/async-storage";

// import { SetBirthDate } from "../../reduxMix/SliceReducer";
import { SetBirthDate } from "../../Redux/action";
import { useDispatch } from "react-redux";

import database from '@react-native-firebase/database';

GoogleSignin.configure({
    
    webClientId: '939734907540-iq8o1kvquoiaqrt6endkfo183q5senlm.apps.googleusercontent.com',
});

const SignIn = () => {

    const navigation = useNavigation()
    const dispatch = useDispatch();



    useEffect(() => {
        // Giriş yapılıp yapılmadığını kontrol et.
        const checkLoginStatus = async () => {
            try {
                const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
                const userEmail = await AsyncStorage.getItem('userEmail');

                if (isLoggedIn === 'true' && userEmail) {
                    // Eğer giriş yapılmışsa, başka bir sayfaya yönlendir.Yoksa bu page de kalir
                    dispatch(SetBirthDate(userEmail));
                    //navigation.navigate('Details');
                    navigation.navigate('Home');
                }
            } catch (e) {
                console.log('Login durumu kontrol edilemedi.', e);
            }
        };

        checkLoginStatus();
    }, []);

//sonkod
const checkUserInDatabase = async (email) => {
    try {
        const snapshot = await database()
            .ref('/users') // Kullanıcıların tutulduğu düğüm
            .orderByChild('email') // Eposta ile sıralama yapıyoruz
            .equalTo(email) // Giriş yapan kullanıcının e-posta adresini karşılaştır
            .once('value');

        return snapshot.exists(); // Eğer kullanıcı varsa true döner
        //snapshot.exists() metodu, Firebase'den alınan verinin var olup olmadığını kontrol eder.
        console.log('Kullanici bulundu')
    } catch (error) {
        console.error('Firebase sorgusu sırasında bir hata oluştu:', error);
        return false;
    }
};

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



    
const onGoogleButtonPress = async () => {
    try {
        // Google ile giriş işlemleri
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        const { idToken, user } = await GoogleSignin.signIn();
       
        const googleCredential = auth.GoogleAuthProvider.credential(idToken);
        //Google kimlik bilgilerini Firebase'e uygun bir forma dönüştürür.

        // Firebase kimlik doğrulama
        await auth().signInWithCredential(googleCredential);//Firebase üzerinde oturum açmayı sağlar.

        const userEmail = user.email; // Kullanıcının e-postası
        dispatch(SetBirthDate(userEmail));

        // Firebase'de e-posta kontrolü
        const isUserInDatabase = await checkUserInDatabase(userEmail);

        if (isUserInDatabase) {
            // Eğer kullanıcı veritabanında varsa
            AsyncStorage.setItem('isLoggedIn', 'true');
            AsyncStorage.setItem('userEmail', userEmail);
            navigation.navigate("Home");
            console.log('Kullanıcı bulundu.');
        } else {
            // Eğer kullanıcı veritabanında yoksa
            console.log('Kullanıcı bulunamadı.');
            // İsterseniz kullanıcıyı ekleyebilir veya bir mesaj gösterebilirsiniz
            navigation.navigate('userIndicator'); // Örn: Kayıt sayfasına yönlendirme
        }
    } catch (error) {
        console.error('Google ile giriş hatası:', error);
    }
};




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