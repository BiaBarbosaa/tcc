import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@react-native-vector-icons/ionicons";


function Historico({ navigation }) {
    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <LinearGradient
                    colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.cabecalho}
                >
                    <View style={styles.containerTitulo}>
                        <View style={styles.containerDoIcon}>
                            <TouchableOpacity style={styles.containerIcon} onPress={() => navigation.navigate("Home")}>
                                <Ionicons name="chevron-back" size={25} color="#666464" />
                            </TouchableOpacity>
                        </View>
                        <View style={styles.containerDoTitulo}>
                            <Text style={styles.titulo}>Histórico</Text>
                        </View>


                    </View>

                </LinearGradient>
                <View style={styles.containerConteudo}>



                </View>
            </SafeAreaView>
        </SafeAreaProvider>

    );
}

const styles = StyleSheet.create({
    containerTitulo: {
        width: "100%",
        // backgroundColor: '#303aff', 
        height: "30%",
        flexDirection: "row",
        flexWrap: "wrap",
    },
    containerDoIcon: {
        width: "20%",
        //backgroundColor: '#30fff5', 
        height: "100%",
        marginLeft: 20,
    },
    containerDoTitulo: {
        width: "50%",
        //backgroundColor: '#30ff7c', 
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    containerIcon: {
        width: 40,
        height: 40,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFF9F9',
    },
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