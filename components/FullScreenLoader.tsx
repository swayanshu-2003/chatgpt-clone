import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";

const FullScreenLoader = () => {
    return (
        <View style={styles.container}>
            <ActivityIndicator size="large" color="#007AFF" />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,                 // take full screen
        justifyContent: "center", // center vertically
        alignItems: "center",     // center horizontally
        backgroundColor: "white", // optional, can make it transparent
    },
});

export default FullScreenLoader;
