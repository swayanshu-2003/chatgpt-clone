
import Colors from '@/constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';


const Layout = () => {
  const router = useRouter();
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{
        headerShown: true
      }}>
        <Stack.Screen name='(drawer)' options={{ headerShown: false }} />
        <Stack.Screen
          name="(modal)/settings"
          options={{
            headerTitle: 'Settings',
            presentation: 'modal',
            headerShadowVisible: false,
            headerStyle: { backgroundColor: Colors.selected },
            headerTitleAlign: "center",
            animation: "slide_from_bottom",
            headerLeft: () => (
              <TouchableOpacity
                onPress={() => router.back()}>
                <MaterialIcons name="arrow-back-ios" size={24} color="black" />
              </TouchableOpacity>
            ),
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
};

export default Layout;