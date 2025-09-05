import Colors from '@/constants/Colors';
import { defaultStyles } from '@/constants/Styles';
import { useAuthContext } from '@/context/AuthContext'; // Updated import path
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

const Login = () => {
    const { type } = useLocalSearchParams<{ type: string }>();
    const router = useRouter();
    const auth = useAuthContext(); // Use the hook
    if (!auth) {
        return null; // or show a loading/error state
    }
    const { login, signUp, loading, error } = auth;

    const [emailAddress, setEmailAddress] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        console.log("Login type changed:", type);
        // You can force state change based on type here
    }, [type]);

    const handleSignIn = async () => {
        console.log(emailAddress, password)
        const result = await login(emailAddress, password);
        console.log(result)
        if (result.success) {
            router.replace('/');
        } else {
            Alert.alert('Login Failed', result.error);
        }
    };

    const handleSignUp = async () => {
        const result = await signUp(emailAddress, password);
        console.log(result)
        if (result.success) {
            router.replace("/login?type=login");
        } else {
            Alert.alert('Sign Up Failed', result.error);
        }
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={70}
            style={styles.container}>
            {loading && (
                <View style={defaultStyles.loadingOverlay}>
                    <ActivityIndicator size="large" color="black" />
                </View>
            )}

            <Image source={require('../assets/images/logo-dark.png')} style={styles.logo} />

            <Text style={styles.title}>{type === 'login' ? 'Welcome back' : 'Create your account'}</Text>
            <View style={{ marginBottom: 30 }}>
                <TextInput
                    autoCapitalize="none"
                    placeholder="john@apple.com"
                    value={emailAddress}
                    onChangeText={setEmailAddress}
                    style={styles.inputField}
                />
                <TextInput
                    placeholder="password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                    style={styles.inputField}
                />
            </View>

            {type === 'login' ? (
                <TouchableOpacity style={[defaultStyles.btn, styles.btnPrimary]} onPress={handleSignIn}>
                    <Text style={styles.btnPrimaryText}>{loading ? 'Loading...' : 'Login'}</Text>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity style={[defaultStyles.btn, styles.btnPrimary]} onPress={handleSignUp}>
                    <Text style={styles.btnPrimaryText}>{loading ? 'Loading...' : 'Create account'}</Text>
                </TouchableOpacity>
            )}
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    logo: {
        width: 60,
        height: 60,
        alignSelf: 'center',
        marginVertical: 80,
    },
    title: {
        fontSize: 30,
        marginBottom: 20,
        fontWeight: 'bold',
        alignSelf: 'center',
    },
    inputField: {
        marginVertical: 4,
        height: 50,
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 12,
        padding: 10,
        backgroundColor: '#fff',
    },
    btnPrimary: {
        backgroundColor: Colors.primary,
        marginVertical: 4,
    },
    btnPrimaryText: {
        color: '#fff',
        fontSize: 16,
    },
});

export default Login;