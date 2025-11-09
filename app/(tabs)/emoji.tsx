import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const emoji5 = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>emoji5</Text>
        </View>
    )
}

export default emoji5;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // backgroundColor: '#25292e',
        justifyContent: 'center',
        alignItems: 'center',
    },
    text: {
        color: '#fff',
    },
    links: {
        fontSize: 20,
        textDecorationLine: 'underline',
        color: '#fff',
    },
});
