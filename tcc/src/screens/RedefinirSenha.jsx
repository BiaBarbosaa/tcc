import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";
import axios from "axios";

function RedefinirSenha({ navigation }) {
    const [email, setEmail] = useState("");
    const [novaSenha, setNovaSenha] = useState(""); // renomeei para consistência
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [loading, setLoading] = useState(false); // para desabilitar botão enquanto envia

    const toggleMostrarSenha = () => setMostrarSenha(!mostrarSenha);

    const handleRedefinirSenha = async () => {
        if (!email || !novaSenha) {
            Alert.alert("Atenção", "Preencha todos os campos");
            return;
        }

        setLoading(true);
        try {
            const response = await axios.put("http://10.0.2.2:3002/usuario/redefinir-senha", {
                email,
                novaSenha
            });

            Alert.alert("Sucesso", response.data.msg);
            navigation.navigate("Login");
        } catch (erro) {
            console.error(erro);
            if (erro.response) {
                Alert.alert("Erro", erro.response.data.msg || "Erro ao redefinir senha");
            } else {
                Alert.alert("Erro", "Erro de conexão com o servidor");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={['#89CFF0', '#FF6B9E', '#9966CC']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundo}
        >
            <View style={styles.container}>
                <Text style={styles.titulo}>Redefinir senha</Text>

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
                        value={novaSenha}
                        onChangeText={setNovaSenha}
                        placeholder="Nova senha"
                        placeholderTextColor="#FFF9F9"
                        secureTextEntry={!mostrarSenha}
                        autoCapitalize="none"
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

                <TouchableOpacity
                    onPress={handleRedefinirSenha}
                    disabled={loading}
                >
                    <LinearGradient
                        colors={['#FF6B9E', '#9966CC']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[
                            styles.botaoCriarConta,
                            loading && { opacity: 0.6 }
                        ]}
                    >
                        <Text style={styles.textoBotao}>{loading ? "Enviando..." : "Redefinir"}</Text>
                    </LinearGradient>
                </TouchableOpacity>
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
        paddingRight: 50,
        fontSize: 16,
        color: "#FFF9F9",
    },
    iconeContainer: {
        position: 'absolute',
        right: 15,
        top: 13,
        padding: 5,
    },
    icone: {
        color: "rgba(255, 255, 255, 0.63)",
    },
    botaoCriarConta: {
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
    },
    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold",
    },
});

export default RedefinirSenha;
