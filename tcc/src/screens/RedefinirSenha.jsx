import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";

function RedefinirSenha({ navigation }) {
    const [email, setEmail] = useState("");
    const [novaSenha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const toggleMostrarSenha = () => {
        setMostrarSenha(!mostrarSenha);
    };


    return (
        <LinearGradient
            colors={['#89CFF0', '#FF6B9E', '#9966CC']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundo}>

            <View style={styles.container}>
                <Text style={styles.titulo}>Redefinir senha</Text>
                <TextInput style={styles.input} value={email} onChangeText={setEmail} placeholder="E-mail" placeholderTextColor="#FFF9F9" />
                
                <View style={styles.containerSenha}>
                    <TextInput
                        style={styles.inputSenha}
                        value={novaSenha}
                        onChangeText={setSenha}
                        placeholder="Nova senha"
                        placeholderTextColor="#FFF9F9"
                        secureTextEntry={!mostrarSenha}
                    />
                    <TouchableOpacity
                        style={styles.iconeContainer}
                        onPress={toggleMostrarSenha}
                    >
                        <Icon
                            name={mostrarSenha ? "eye" : "eye-off"}
                            size={24}
                            style={styles.icone}
                        />
                    </TouchableOpacity>
                </View>

                <View>
                    <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                        <LinearGradient
                            colors={['#FF6B9E', '#9966CC']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.botaoCriarConta}>
                            <Text style={styles.textoBotao}>Redefinir</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    fundo: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    container: {
        width: '80%',
        height: "50%",
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        borderRadius: 30,
        padding: 20,
    },
    containerLinha: {
        width: "100%",
        // height: "7%", // Remove esta linha
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15, // Adiciona margem superior para espaçamento
    },
    titulo: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#FFF9F9",
        textAlign: "center",
        marginBottom: 20,
    },
    input: {
        height: 50,
        width: "100%",
        borderColor: "#FFF9F9",
        borderWidth: 1,
        borderRadius: 25,
        paddingHorizontal: 20,
        marginBottom: 15,
        fontSize: 16,
        color: "#FFF9F9",
    },
    botaoEntrar: {
        backgroundColor: "#f6429c",
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
        overflow: 'visible',
        marginBottom: 10,
    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold",
    },
    texto: {
        fontSize: 17,
        color: "#FFF9F9",
        textAlign: "center",
        //marginVertical: 10,
    },
    textoLink: {
        fontSize: 17,
        color: "#FFF9F9",
        textAlign: "center",
        fontWeight: "bold",
        //marginVertical: 10,
    },
    icone: {
        color: "rgba(255, 255, 255, 0.63)",
    },
    botaoCriarConta: {
        backgroundColor: "#f6429c",
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
        overflow: 'visible',
        marginBottom: 10,
    },
    containerSenha: {
        position: 'relative',
        width: "100%",
        marginBottom: 15,
    },
    inputSenha: {
        height: 50,
        width: "100%",
        borderColor: "#FFF9F9",
        borderWidth: 1,
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingRight: 50, // Espaço para o ícone
        fontSize: 16,
    },
    iconeContainer: {
        position: 'absolute',
        right: 15,
        top: 13,
        padding: 5,
    },
});

export default RedefinirSenha;
