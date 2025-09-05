import Colors from '@/constants/Colors'
import { defaultStyles } from '@/constants/Styles'
import { Ionicons } from "@expo/vector-icons"
import {
    GoogleSignin,
    isErrorWithCode,
    isSuccessResponse,
    statusCodes
} from '@react-native-google-signin/google-signin'
import { Link } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

GoogleSignin.configure({
    webClientId: '782100499733-incavf1bquinhea5njm67t1gh2rsdg7g.apps.googleusercontent.com', // client ID of type WEB for your server. Required to get the `idToken` on the user object, and for offline access.
    // scopes: [
    //     /* what APIs you want to access on behalf of the user, default is email and profile
    //     this is just an example, most likely you don't need this option at all! */
    //     'https://www.googleapis.com/auth/drive.readonly',
    // ],
    // offlineAccess: false, // if you want to access Google API on behalf of the user FROM YOUR SERVER
    // hostedDomain: '', // specifies a hosted domain restriction
    // forceCodeForRefreshToken: false, // [Android] related to `serverAuthCode`, read the docs link below *.
    // accountName: '', // [Android] specifies an account name on the device that should be used
    // // iosClientId: '<FROM DEVELOPER CONSOLE>', // [iOS] if you want to specify the client ID of type iOS (otherwise, it is taken from GoogleService-Info.plist)
    // googleServicePlistPath: '', // [iOS] if you renamed your GoogleService-Info file, new name here, e.g. "GoogleService-Info-Staging"
    // openIdRealm: '', // [iOS] The OpenID2 realm of the home web server. This allows Google to include the user's OpenID Identifier in the OpenID Connect ID token.
    // profileImageSize: 120, // [iOS] The desired height (and width) of the profile image. Defaults to 120px
});
const BottomLoginSheet = () => {
    const { bottom } = useSafeAreaInsets()
    const [useInfo, setUserInfo] = useState<any>(null)
    const handleGoogleSignIn = async () => {
        try {
            await GoogleSignin.hasPlayServices();
            const response = await GoogleSignin.signIn();
            if (isSuccessResponse(response)) {
                setUserInfo(response.data);
                console.log("response.data")
                console.log(response.data)
            } else {
                console.log("Google Sign-In failed");
                Alert.alert("Google Sign-In failed");
            }
        } catch (error) {
            if (isErrorWithCode(error)) {
                console.log(error)
                switch (error.code) {
                    case statusCodes.IN_PROGRESS:
                        // operation (eg. sign in) already in progress
                        break;
                    case statusCodes.PLAY_SERVICES_NOT_AVAILABLE:
                        // Android only, play services not available or outdated
                        break;
                    default:
                    // some other error happened
                }
            } else {
                Alert.alert("An unknown error occurred");
            }
        }
    };

    useEffect(() => {
        console.log("useInfo")
        console.log(useInfo)
    }, [useInfo])


    return (
        <View style={[styles.container, { paddingBottom: bottom }]}>
            <TouchableOpacity onPress={handleGoogleSignIn} style={[defaultStyles.btn, styles.btnLight]} >
                <Ionicons name='logo-google' size={20} style={styles.btnIcon} />
                <Text style={styles.btnLightText}>Continue with Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[defaultStyles.btn, styles.btnDark]} >
                <Ionicons name='logo-apple' size={20} style={styles.btnIcon} color="white" />
                <Text style={styles.btnDarkText}>Continue with Apple</Text>
            </TouchableOpacity>
            <Link href={{ pathname: "/login", params: { type: "register" } }} asChild style={[defaultStyles.btn, styles.btnDark]}>
                <TouchableOpacity style={[defaultStyles.btn, styles.btnDark]} >
                    <Ionicons name='mail' size={20} style={styles.btnIcon} color="white" />
                    <Text style={styles.btnDarkText}>Signup with Email</Text>
                </TouchableOpacity>
            </Link>
            <Link href={{ pathname: "/login", params: { type: "login" } }} asChild style={[defaultStyles.btn, styles.btnDark]}>
                <TouchableOpacity style={[defaultStyles.btn, styles.btnDark]} >

                    <Text style={styles.btnDarkText}>Login</Text>
                </TouchableOpacity>
            </Link>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        bottom: 0,
        width: '100%',
        backgroundColor: '#000',
        padding: 26,
        gap: 14,
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    btnLight: {
        backgroundColor: "white"
    },
    btnIcon: {
        paddingRight: 7,
    },
    btnLightText: {
        fontSize: 20
    },
    btnDark: {
        backgroundColor: Colors.grey
    },
    btnDarkText: {
        fontSize: 20,
        color: "white"
    },
    btnOutline: {
        borderWidth: 3,
        borderColor: Colors.grey
    }
})

export default BottomLoginSheet