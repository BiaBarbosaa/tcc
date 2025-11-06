import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";

function AdicionarHabito({ navigation }) {
    //  estados controlados
    const [tituloHabito, setTituloHabito] = useState(""); // armazena o texto do campo de título
    const [frequenciaSelecionada, setFrequenciaSelecionada] = useState(''); // armazena qual frequência o usuário selecionou

    // função que salvar o hábito no AsyncStorage 
    const salvarHabito = async () => {


        try {
            // busca hábitos existentes salvos anteriormente
            const data = await AsyncStorage.getItem('@habitos');
            const habitosExistentes = data ? JSON.parse(data) : [];

            // Cria um novo objeto de hábito com id único (usando o timestamp atual)
            const novoHabito = {
                id: Date.now(),
                titulo: tituloHabito,
                frequencia: frequenciaSelecionada,
            };

            // Junta o novo hábito com os existentes
            const novaLista = [...habitosExistentes, novoHabito];

            // Salva novamente no AsyncStorage em formato JSON
            await AsyncStorage.setItem('@habitos', JSON.stringify(novaLista));

            // Limpa os campos de entrada e retorna à tela inicial
            setTituloHabito("");
            setFrequenciaSelecionada("");
            navigation.navigate("Home");
        } catch (error) {
            console.log("Erro ao salvar hábito:", error);
        }
    };
    return (
        <ScrollView>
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
                        <TextInput
                            style={styles.input}
                            value={tituloHabito}
                            onChangeText={setTituloHabito}
                        />
                        <Text style={styles.texto}>Escolher Ícone</Text>
                        <View style={styles.containerIcone}>
                            <View style={styles.containerMenor1}>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                            </View>

                            <View style={styles.containerMenor2}>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                                <View style={styles.circulo}>
                                    <Image source={require('../../res/img/icon_livro.png')} style={styles.imagem} />
                                </View>
                            </View>
                        </View>

                        <Text style={styles.texto}>Frequência</Text>
                        <View style={styles.containerFreq}>
                            <View style={styles.linhaFreq1}>
                                <TouchableOpacity
                                    style={[styles.freq, frequenciaSelecionada === 'diariamente' && styles.freqSelecionado]}
                                    onPress={() => setFrequenciaSelecionada('diariamente')}>
                                    <Text style={[styles.textoFreq, frequenciaSelecionada === 'diariamente' && styles.textoFreqSelecionado]}>
                                        Diariamente
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.freq, frequenciaSelecionada === 'semanalmente' && styles.freqSelecionado]}
                                    onPress={() => setFrequenciaSelecionada('semanalmente')}>
                                    <Text style={[styles.textoFreq, frequenciaSelecionada === 'semanalmente' && styles.textoFreqSelecionado]}>
                                        Semanalmente
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <View style={styles.linhaFreq2}>
                                <TouchableOpacity
                                    style={[styles.freq, frequenciaSelecionada === 'mensalmente' && styles.freqSelecionado]}
                                    onPress={() => setFrequenciaSelecionada('mensalmente')}>
                                    <Text style={[styles.textoFreq, frequenciaSelecionada === 'mensalmente' && styles.textoFreqSelecionado]}>
                                        Mensalmente
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.freq, frequenciaSelecionada === 'segSex' && styles.freqSelecionado]}
                                    onPress={() => setFrequenciaSelecionada('segSex')}>
                                    <Text style={[styles.textoFreq, frequenciaSelecionada === 'segSex' && styles.textoFreqSelecionado]}>
                                        Seg à Sex
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        <TouchableOpacity onPress={salvarHabito}>
                            <View style={styles.containerBotao}>
                                <LinearGradient
                                    colors={['#89CFF0', '#FF6B9E', '#9966CC']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 0 }}
                                    style={styles.botaoAdicionar}>
                                    <Text style={styles.textoBotao}>Adicionar</Text>
                                </LinearGradient>
                            </View>
                        </TouchableOpacity>
                    </View>
                </SafeAreaView>
            </SafeAreaProvider>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    cabecalho: {
        width: '100%',
        height: "25%",
        alignItems: "center",
        justifyContent: "center"
    },
    titulo: {
        color: "#FFF9F9",
        fontSize: 23
    },
    texto: {
        fontSize: 17,
        color: "#1E1E1E",
        marginTop: 5
    },
    textoFreq: {
        fontSize: 15,
        color: "#1E1E1E"
    },
    textoFreqSelecionado: {
        color: "#fff"
    },
    containerConteudo: {
        flex: 1,
        padding: 25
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
    containerMenor1: {
        width: "90%",
        height: "35%",
        flexDirection: 'row',
        marginBottom: 5
    },
    circulo: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#9966CC",
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 5,
    },
    imagem: {
        width: 30,
        height: 30,
        tintColor: "#fff"
    },
    botaoAdicionar: {
        borderRadius: 30,
        height: 50,
        width: '80%',
        alignItems: "center",
        justifyContent: "center",
    },
    containerBotao: {
        width: '100%',
        alignItems: "center",
        justifyContent: "center",
        marginTop: 30,
    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold"
    },
    containerIcone: {
        width: "100%",
        height: "25%",
        backgroundColor: "#9966cc7a",
        borderRadius: 20,
        marginTop: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    containerFreq: {
        width: "100%",
        height: "25%",
        marginTop: 10
    },
    linhaFreq1: {
        width: "100%",
        height: "50%",
        flexDirection: 'row',
        marginBottom: 7
    },
    linhaFreq2: {
        width: "100%",
        height: "50%",
        flexDirection: 'row'
    },
    freq: {
        width: "50%",
        height: "100%",
        backgroundColor: "#C3E6F7",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 5,
    },
    freqSelecionado: {
        backgroundColor: "#9966CC"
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
    texto: {
        fontSize: 17,
        color: "#1E1E1E",
    },
    textoFreq: {
        fontSize: 15,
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
    containerMenor1: {
        width: "100%",
        height: "35%",
        //  backgroundColor: "#ec06ba",
        //marginTop: 20,
        marginBottom: 5,
        flexDirection: 'row',
        spaceBetween: 100,

    },
    containerMenor2: {
        width: "100%",
        height: "35%",
        // backgroundColor: "#ec0653",
        marginTop: 10,
        marginBottom: 5,
        flexDirection: 'row',
        spaceBetween: 100,

    },
    circulo: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: "#9966CC",
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 5, // Espaçamento horizontal fixo
    },
    botaoAdicionar: {
        borderRadius: 30,
        height: 50,
        marginTop: 20,
        width: '80%',
        //  overflow: 'visible',
        marginBottom: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    containerBotao: {
        width: '100%',
        height: '40%',
        // backgroundColor: "#fc298b",
        alignItems: "center",
        justifyContent: "center",

    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold",
    },
    containerIcone: {
        width: "100%",
        height: "30%",
        backgroundColor: "#9966cc7a",
        borderRadius: 20,
        marginTop: 10,
        marginBottom: 10,
        alignItems: "center",
        justifyContent: "center",
        paddingLeft: 20,
        paddingRight: 20,
    },
    containerFreq: {
        width: "100%",
        height: "25%",
        // backgroundColor: "#9966cc7a",
        borderRadius: 20,
    },
    linhaFreq1: {
        width: "100%",
        height: "50%",
        // backgroundColor: "#f23775",
        flexDirection: 'row',
        borderRadius: 20,
        marginBottom: 7,

    },
    linhaFreq2: {
        width: "100%",
        height: "50%",
        //   backgroundColor: "#f06c98",
        flexDirection: 'row',
        borderRadius: 20,

    },
    freq: {
        width: "50%",
        height: "100%",
        backgroundColor: "#C3E6F7",
        flexDirection: 'row',
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        //marginLeft:5,
    },
});

export default AdicionarHabito;