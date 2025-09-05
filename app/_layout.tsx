
import { AuthProvider, useAuthContext } from '@/context/AuthContext';
import { MaterialIcons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { SplashScreen, Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { Pressable } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import 'react-native-reanimated';

SplashScreen.preventAutoHideAsync();
const InitialLayout = () => {
  const router = useRouter();
  const segments = useSegments();
  const authContext = useAuthContext();
  const authToken = authContext?.authToken;
  const authLoading = authContext?.loading;

  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (error) throw error;
  }, [error]);


  useEffect(() => {
    if (loaded && !authLoading) {
      SplashScreen.hideAsync();

      // const inAuthGroup = segments[0] === "(auth)";

      // if (authToken && !inAuthGroup) {
      //   // Logged in but outside → go to main app
      //   router.replace("/(auth)");
      // } else if (!authToken && inAuthGroup) {
      //   // Logged out but inside → kick out
      //   router.replace("/");
      // }
      // // else:
      // // - logged in + already in (auth) → stay
      // // - logged out + on / or /login → stay
    }
  }, [loaded, authLoading, authToken, segments, router]);

  if (!loaded || authLoading) {
    return null;
  }
  return (

    <Stack>
      <Stack.Screen name="index" options={{ headerShown: false }} />

      <Stack.Screen name="login" options={{
        headerShadowVisible: false,
        headerBackVisible: false,
        presentation: "modal",
        animation: "slide_from_bottom",
        headerTitleAlign: "center",
        headerTitle: "Authentication",
        headerLeft: () => (
          <Pressable onPress={() => router.replace('/')} className="pl-4">
            <MaterialIcons name="arrow-back-ios" size={24} color="black" />
          </Pressable>
        ),

      }} />

      <Stack.Screen name="(auth)" options={{ headerShown: false }} />

    </Stack>
  );
}


export default function RootLayoutNav() {
  return (
    <AuthProvider>
      <GestureHandlerRootView>
        <InitialLayout />
      </GestureHandlerRootView>
    </AuthProvider>
  );
}
