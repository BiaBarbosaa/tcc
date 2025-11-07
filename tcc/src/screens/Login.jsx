import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '@react-native-vector-icons/ionicons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Login({ navigation }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const toggleMostrarSenha = () => {
        setMostrarSenha(!mostrarSenha);
    };

    const handleLogin = async () => {
        if (!email || !senha) {
            Alert.alert("Erro", "Preencha email e senha!");
            return;
        }

        try {
            const response = await axios.post("http://10.0.2.2:3002/login", {
                email,
                senha
            });

            // console.log(response.data.usuario.id);
            // AsyncStorage.setItem("id",response) 
            const idUsuario = response.data.usuario.id;
            console.log(idUsuario);
            await AsyncStorage.setItem("id", String(idUsuario))

            if (response.status === 200) {

                navigation.navigate("Home", { usuario: response.data.usuario });
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                Alert.alert("Erro", "Email ou senha incorretos");
            } else {
                Alert.alert("Erro", "Não foi possível realizar o login");
                console.error(error);
            }
        }
    };

    return (
        <LinearGradient
            colors={['#89CFF0', '#FF6B9E', '#9966CC']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundo}>

            <View style={styles.container}>
                <Text style={styles.titulo}>Entrar</Text>
                <TextInput
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="E-mail"
                    placeholderTextColor="#FFF9F9"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <View style={styles.containerSenha}>
                    <TextInput
                        style={styles.inputSenha}
                        value={senha}
                        onChangeText={setSenha}
                        placeholder="Senha"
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

                <TouchableOpacity onPress={handleLogin}>
                    <LinearGradient
                        colors={['#FF6B9E', '#9966CC']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.botaoCriarConta}>
                        <Text style={styles.textoBotao}>Entrar</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={styles.containerLinha}>
                    <Text style={styles.texto}>Não tem uma conta?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Cadastrar")}>
                        <Text style={styles.textoLink}> Cadastrar</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.containerLinha}>
                    <Text style={styles.texto}>Esqueceu sua senha?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("RedefinirSenha")}>
                        <Text style={styles.textoLink}> Redefinir</Text>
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
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        borderRadius: 30,
        padding: 20,
    },
    inputSenha: {
        height: 50,
        width: "100%",
        borderColor: "#FFF9F9",
        borderWidth: 1,
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingRight: 50,
        fontSize: 16,
        color: "#FFF9F9",
    },
    containerSenha: {
        position: 'relative',
        width: "100%",
        marginBottom: 15,
    },
    containerLinha: {
        width: "100%",
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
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
    iconeContainer: {
        position: 'absolute',
        right: 15,
        top: 13,
        padding: 5,
    },
    botaoCriarConta: {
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
    },
    textoLink: {
        fontSize: 17,
        color: "#FFF9F9",
        fontWeight: "bold",
        textAlign: "center",
    },
    icone: {
        color: "rgba(255, 255, 255, 0.63)",
    },
});

export default Login;