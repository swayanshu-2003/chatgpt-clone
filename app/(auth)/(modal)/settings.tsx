import Colors from '@/constants/Colors';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'expo-router';
import { Button, StyleSheet, View } from 'react-native';

const Page = () => {

    const router = useRouter();
    const authContext = useAuthContext();




    return (


        <View style={styles.container}>


            <Button title="Sign Out" onPress={() => authContext?.signOut()} color={Colors.grey} />
        </View>

    );
};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 20,
    },
    label: {
        fontSize: 18,
        marginBottom: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: Colors.primary,
        borderRadius: 5,
        paddingHorizontal: 10,
        paddingVertical: 10,
        marginBottom: 20,
        backgroundColor: '#fff',
    },

    buttonText: {
        color: 'white',
        textAlign: 'center',
        fontSize: 16,
    },
});
export default Page;