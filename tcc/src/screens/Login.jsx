import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '@react-native-vector-icons/ionicons';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

function Login({ navigation }) {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erroLogin, setErroLogin] = useState(false); 

    const toggleMostrarSenha = () => {
        setMostrarSenha(!mostrarSenha);
    };

    const handleLogin = async () => {
        setErroLogin(false); 
        if (!email || !senha) {
            setErroLogin(true); 
            return;
        }

        try {
            const response = await axios.post("http://10.0.2.2:3002/login", { email, senha });
            const idUsuario = response.data.usuario.id;
            await AsyncStorage.setItem("id", String(idUsuario));
            navigation.navigate("Home", { usuario: response.data.usuario });
        } catch (error) {
            console.error(error.response?.data || error);
            setErroLogin(true); 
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
                    style={[styles.input, erroLogin ? styles.inputErro : null]}
                    value={email}
                    onChangeText={setEmail}
                    placeholder="E-mail"
                    placeholderTextColor="#FFF9F9"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <View style={styles.containerSenha}>
                    <TextInput
                        style={[styles.inputSenha, erroLogin ? styles.inputErro : null]}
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
                            name={mostrarSenha ? "eye-outline" : "eye-off-outline"}
                            size={24}
                            style={styles.icone}
                        />
                    </TouchableOpacity>
                </View>

                {erroLogin && (
                    <View style={styles.erroContainer}>
                        <Icon name="close" size={16} color="#F4737E" style={{ marginRight: 5 }} />
                        <Text style={styles.erroTexto}>
                            Usuário ou senha incorretos
                        </Text>
                    </View>
                )}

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

               
            </View>
             <View style={styles.containerLinha}>
                    <Text style={styles.texto}>Esqueceu sua senha?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("RedefinirSenha")}>
                        <Text style={styles.textoLink}> Redefinir</Text>
                    </TouchableOpacity>
                </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    erroContainer: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
        marginBottom: 10,
        marginLeft:10,
      //  backgroundColor: "rgba(217, 49, 203, 0.4)",

    },
    fundo: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center"
    },
    container: {
        width: '85%',
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        borderRadius: 30,
        padding: 20,
        height:"60%"
    },
    titulo: {
        fontSize: 30,
        fontWeight: "bold",
        color: "#FFF9F9",
        textAlign: "center",
        marginBottom: 30,
        marginTop:25,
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
        color: "#FFF9F9"
    },
    containerSenha: {
        position: 'relative',
        width: "100%",
        marginBottom: 20,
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
        color: "#FFF9F9"
    },
    inputErro: {
        borderColor: "#FD5C5C",
        borderWidth: 1
    },
    iconeContainer: {
        position: 'absolute',
        right: 15,
        top: 9,
        padding: 5
    },
    icone: {
        color: "rgba(255, 255, 255, 0.8)"
    },
    botaoCriarConta: {
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
        marginBottom: 10
    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold"
    },
    containerLinha: {
        width: "100%",
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 2,
    },
    texto: {
        fontSize: 17,
        color: "#FFF9F9",
        textAlign: "center"
    },
    textoLink: {
        fontSize: 17,
        color: "#FFF9F9",
        fontWeight: "bold",
        textAlign: "center"
    },
    erroTexto: {
        color: "#FD5C5C",
        fontSize: 14,
        marginBottom: 10,
        textAlign: "center"
    }
});

export default Login;
