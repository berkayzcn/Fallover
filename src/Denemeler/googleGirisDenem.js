import React from "react";
import { Pressable, StyleSheet, View, Text, TouchableOpacity } from "react-native";
import {   GoogleSignin, statusCodes} from "@react-native-google-signin/google-signin";
import { GoogleAuthProvider, signInWithCredential, getAuth } from "firebase/auth";


GoogleSignin.configure({
    webClientId: "867916642109-b6dojdn81vpnkh1pb5c4m3umh5qe0i5k.apps.googleusercontent.com", 

  });


export default function GoogleDeneme() {

  
    const signIn = async () => {
        const auth = getAuth()

        try {
          await GoogleSignin.hasPlayServices();
          //const userInfo = await GoogleSignin.signIn(); HEPSINI ISTEMEDIGIMIZ ICIN ASAGIDA SADECE ID TOKEN I ALIYORUZ
          const {idToken} = await GoogleSignin.signIn();

          const googleCredentials = GoogleAuthProvider.credential(idToken) //idtoken ile giris yapmasini sagladiok
          await signInWithCredential(auth, googleCredentials)

        } catch (error) {

            console.log('google signin error', error.message)

          if (isErrorWithCode(error)) {
            switch (error.code) {
              case statusCodes.SIGN_IN_CANCELLED:
                // user cancelled the login flow
                break;
              case statusCodes.IN_PROGRESS:
                // operation (eg. sign in) already in progress
                break;
              case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                // play services not available or outdated
                break;
              default:
              // some other error happened
            }
          } else {
            // an error that's not related to google sign in occurred
          }
        }
      };
      
      

    return(
        <View style= {styles.container}>
            <TouchableOpacity 
            onPress={() => signIn()}
            style={({pressed}) => [
                {
                    backgroundColor: pressed ? 'gray' : 'blue'
                },
                styles.button
            ]
        }>
            <Text>Signin with Google</Text>
            </TouchableOpacity>
            
            <Pressable style={({pressed}) => [
                {
                    backgroundColor: pressed ? 'gray' : 'blue'
                },
                styles.button
            ]
        
        }>
                <Text>Signin with Google</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container : {
        flex : 1,
        backgroundColor : 'tomato',
        alignItems : 'center',
        justifyContent : 'center'
    },
    button : {
        borderWidth : 1,
        width : '90%',
        paddingVertical:10,
        alignItems: 'center',
        borderRadius:10,
    }
})