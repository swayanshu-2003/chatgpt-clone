import Colors from '@/constants/Colors';
import { Message, Role } from '@/utils/interfaces';
import React, { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Image, StyleSheet, View } from 'react-native';
import Markdown from "react-native-markdown-display";

const TypingIndicator = () => {
    const dot1 = useRef(new Animated.Value(0)).current;
    const dot2 = useRef(new Animated.Value(0)).current;
    const dot3 = useRef(new Animated.Value(0)).current;

    const animateDot = (dot: Animated.Value, delay: number) => {
        return Animated.loop(
            Animated.sequence([
                Animated.timing(dot, { toValue: -4, duration: 300, delay, useNativeDriver: true }),
                Animated.timing(dot, { toValue: 0, duration: 300, useNativeDriver: true }),
            ])
        ).start();
    };

    useEffect(() => {
        animateDot(dot1, 0);
        animateDot(dot2, 150);
        animateDot(dot3, 300);
    }, []);

    return (
        <View style={styles.typingContainer}>
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot1 }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot2 }] }]} />
            <Animated.View style={[styles.dot, { transform: [{ translateY: dot3 }] }]} />
        </View>
    );
};

const ChatMessage = ({
    content,
    role,
    imageUrl,
    prompt,
    loading,
}: Message & { loading?: boolean }) => {
    return (
        <View style={styles.row}>
            {role === Role.Bot ? (
                <View style={[styles.item, { backgroundColor: '#000' }]}>
                    <Image source={require('@/assets/images/logo-white.png')} style={styles.btnImage} />
                </View>
            ) : (
                <Image source={{ uri: 'https://galaxies.dev/img/meerkat_2.jpg' }} style={styles.avatar} />
            )}

            {loading ? (
                <View style={styles.loading}>
                    <ActivityIndicator color={Colors.primary} size="small" />
                </View>
            ) : content ? (
                <Markdown>{content}</Markdown>
            ) : (
                <TypingIndicator />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        paddingHorizontal: 14,
        gap: 14,
        marginVertical: 12,
    },
    item: {
        borderRadius: 15,
        overflow: 'hidden',
    },
    btnImage: {
        margin: 6,
        width: 16,
        height: 16,
    },
    avatar: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#000',
    },
    text: {
        padding: 4,
        fontSize: 16,
        flexWrap: 'wrap',
        flex: 1,
    },
    previewImage: {
        width: 240,
        height: 240,
        borderRadius: 10,
    },
    loading: {
        justifyContent: 'center',
        height: 26,
        marginLeft: 14,
    },
    typingContainer: {
        flexDirection: "row",
        alignItems: "flex-end",
        height: 26,
        marginLeft: 14,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.primary,
        marginHorizontal: 2,
    },
});

export default ChatMessage;
