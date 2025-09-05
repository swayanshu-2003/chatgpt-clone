import Colors from '@/constants/Colors'
import { Ionicons } from '@expo/vector-icons'
// import { BlurView } from 'expo-blur'
import React, { useState } from 'react'
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export type MessageInputProps = {
    onShouldMessageSend: (message: string) => void
}

const MessageInput = ({ onShouldMessageSend }: MessageInputProps) => {
    const [message, setMessage] = useState("");
    const { bottom } = useSafeAreaInsets();

    const onSend = () => {
        if (onShouldMessageSend) {
            onShouldMessageSend(message);
        }
        setMessage("");
    }

    return (
        // <BlurView experimentalBlurMethod='none' intensity={10} style={{ paddingTop: 0 }} tint='dark'>

        <View style={styles.row}>
            <TextInput
                autoFocus
                placeholder='Type your message'
                style={styles.messageInput}
                multiline
                value={message}
                onChangeText={setMessage}
            />
            {message?.length > 0 && (
                <TouchableOpacity onPress={onSend}>
                    <Ionicons name="arrow-up-circle" size={40} color="black" />
                </TouchableOpacity>
            )}
        </View>
        // </BlurView>
    )
}
const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    messageInput: {
        flex: 1,
        marginHorizontal: 10,
        borderWidth: StyleSheet.hairlineWidth,
        borderColor: Colors.greyLight,
        borderRadius: 20,
        padding: 10,
        backgroundColor: Colors.light,
    }

})
export default MessageInput