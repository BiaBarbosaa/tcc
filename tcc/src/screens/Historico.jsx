import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


function Historico({ navigation }) {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <LinearGradient
                    colors={['#89CFF0', '#FF6B9E', '#9966CC']}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.cabecalho}>
                    <Text style={styles.titulo}>Historico</Text>
                </LinearGradient>
                <View style={styles.containerConteudo}>
                    


                </View>
            </SafeAreaView>
        </SafeAreaProvider>

    );
}

const styles = StyleSheet.create({
    cabecalho: {
        width: '100%',
        height: "25%",
        alignItems: "center",
        justifyContent: "center",
    },
    titulo: {
        color: "#FFF9F9",
        fontSize: 23,
    },
    containerConteudo: {
        flex: 1,
        padding: 25,
    },
});

export default Historico;