import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


function Home({ navigation }) {

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <View style={styles.containerConteudo}>
                    <View style={styles.containerData}>
                        <View style={styles.containerHoje}>

                        </View>
                        <View style={styles.containerSemana}>

                        </View>
                    </View>
                    
                    <View style={styles.containerInicio}> 
                        <View style={styles.containerTexto}>
                            <Text style={styles.texto}> Ei, você ainda não tem nenhum hábito por aqui... Toque no      para começar!</Text>
                        </View>
                    </View>



                </View>
            </SafeAreaView>
        </SafeAreaProvider>

    );
}

const styles = StyleSheet.create({

    containerConteudo: {
        flex: 1,

        //  padding: 25,
        // backgroundColor: '#ff1f753b'
    },
    containerData: {
        width: "100%",
        height: "25%",
        backgroundColor: '#ff1f75a5'
    },
    containerHoje: {
        width: "100%",
        height: "45%",
        backgroundColor: '#e9ff1fa4'
    },
    containerSemana: {
        width: "100%",
        height: "55%",
        backgroundColor: '#1fe5ffa3'
    },
    containerInicio: {
        width: "100%",
        height: "20%",
        backgroundColor: '#1fff79a2',
        display:"flex",
        

    },
    containerTexto: {
        width: "80%",
        height: "100%",
        backgroundColor: '#bc1fffa1',
       

    },
    texto: {
        fontSize: 25,
        color: "#1E1E1E",

    }



});

export default Home;