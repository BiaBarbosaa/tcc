import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";


function AdicionarHabito({ navigation }) {
    const [tituloHabito, setTituloHabito] = useState("");


    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1 }}>
                <LinearGradient
                    colors={['#89CFF0', '#FF6B9E', '#9966CC']}
                    start={{ x: 1, y: 0 }}
                    end={{ x: 0, y: 1 }}
                    style={styles.cabecalho}>
                    <Text style={styles.titulo}>Adicionar Hábito</Text>
                </LinearGradient>

                <View style={styles.containerConteudo}>
                    <Text style={styles.texto}>Título do Hábito</Text>
                    <TextInput style={styles.input} value={tituloHabito} onChangeText={setTituloHabito} />

                    <Text style={styles.texto}>Escolher Ícone</Text>
                    <View style={styles.containerIcone}>
                    </View>

                    <Text style={styles.texto}>Frequência</Text>
                     <View style={styles.containerIcone}>
                    </View> 

                    <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                        <LinearGradient
                            colors={['#89CFF0','#FF6B9E', '#9966CC']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.botaoCriarConta}>
                            <Text style={styles.textoBotao}>Adicionar</Text>
                        </LinearGradient>
                    </TouchableOpacity>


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
    texto: {
        fontSize: 17,
        color: "#1E1E1E",
    },
    containerConteudo: {
        flex: 1,
        padding: 25,
        
    },
    input: {
        height: 50,
        width: "100%",
        borderRadius: 10,
        paddingHorizontal: 20,
        marginBottom: 15,
        fontSize: 16,
        backgroundColor: "#ff6b9f87",
        marginTop: 10,
    },
    containerIcone: {
        width: "100%",
        height: "25%",
        backgroundColor: "#9966cc7a",
        borderRadius: 10,
        marginTop: 10,
        marginBottom: 10,
    },
    botaoCriarConta: {
        backgroundColor: "#f6429c",
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '80%',
        overflow: 'visible',
        marginBottom: 10,
    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold",
    },

});

export default AdicionarHabito;
