import React from "react";
import { StyleSheet, TouchableOpacity, View, Text } from "react-native";
import Button from "./Components/Button";
import { SafeAreaView } from "react-native-safe-area-context";

import { AppleButton, appleAuth } from '@invertase/react-native-apple-authentication';
import auth from '@react-native-firebase/auth';


const AppleButon = () => {

    async function onAppleButtonPress() {
        // Start the sign-in request
        const appleAuthRequestResponse = await appleAuth.performRequest({
            requestedOperation: appleAuth.Operation.LOGIN,
            // As per the FAQ of react-native-apple-authentication, the name should come first in the following array.
            // See: https://github.com/invertase/react-native-apple-authentication#faqs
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

    return (
        <SafeAreaView style={style.container}>

            <AppleButton
                buttonStyle={AppleButton.Style.WHITE}
                buttonType={AppleButton.Type.SIGN_IN}
                style={{
                    width: 160,
                    height: 45,
                }}
                onPress={() => onAppleButtonPress().then(() => console.log('Apple sign-in complete!'))}
            />
            {/* <TouchableOpacity>
                <Text style={style.Buton}>fasfdadsf</Text>
            </TouchableOpacity> */}

        </SafeAreaView>
    )

}
export default AppleButon;

const style = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',


    },

    Buton: {

        width: 180,
        height: 30,
        backgroundColor: 'blue',
        color: 'white',
        justifyContent: 'center',
        alignItems: 'center'
    }
})