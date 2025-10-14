import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

function Cadastrar({ navigation }) {
    const [nomeCompleto, setNomeCompleto] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    // Definindo as mensagens de erro
    const MESSAGE = {
        email: "Por favor, insira um email válido",
        senha: "A senha deve ter pelo menos 8 caracteres",
        nomeCompleto: "Por favor, insira seu nome completo"
    };

    // Função para mostrar mensagens
    const showMessage = (message) => {
        Alert.alert("Erro", message);
    };

    const toggleMostrarSenha = () => {
        setMostrarSenha(!mostrarSenha);
    };

    const signIn = () => {
        const strongRegex = new RegExp("^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z0-9.]+$");
        
        // Validação do nome completo
        if (nomeCompleto.trim().length < 2) {
            showMessage(MESSAGE.nomeCompleto);
            return false;
        }
        
        // Validação do email
        if (!strongRegex.test(email)) {
            showMessage(MESSAGE.email);
            return false;
        } 
        
        // Validação da senha
        if (senha.length < 8) {
            showMessage(MESSAGE.senha);
            return false;
        }

        // Se chegou até aqui, todos os dados são válidos
        Alert.alert("Sucesso", "Conta criada com sucesso!", [
            { text: "OK", onPress: () => navigation.navigate("Home") }
        ]);
        return true;
    };

    return (
        <SafeAreaProvider>
            <LinearGradient
                colors={['#89CFF0', '#FF6B9E', '#9966CC']}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.fundo}>

                <View style={styles.container}>
                    <Text style={styles.titulo}>Cadastrar-se</Text>
                    
                    <TextInput 
                        style={styles.input} 
                        value={nomeCompleto} 
                        onChangeText={setNomeCompleto} 
                        placeholder="Nome completo" 
                        placeholderTextColor="#FFF9F9" 
                    />
                    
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

                    <View>
                        <TouchableOpacity onPress={signIn}>
                            <LinearGradient
                                colors={['#FF6B9E', '#9966CC']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.botaoCriarConta}>
                                <Text style={styles.textoBotao}>Criar conta</Text>
                            </LinearGradient>
                        </TouchableOpacity>

                        <View style={styles.containerLinha}>
                            <Text style={styles.texto}>Já tem uma conta?</Text>
                            <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                                <Text style={styles.textoLink}> Entrar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </SafeAreaProvider>
    );
}
       // </SafeAreaView>


const styles = StyleSheet.create({
    fundo: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    container: {
        width: '80%',
        height: "60%",
        backgroundColor: "rgba(255, 255, 255, 0.4)",
        borderRadius: 30,
        padding: 20,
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
    },
    iconeContainer: {
        position: 'absolute',
        right: 15,
        top: 13,
        padding: 5,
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
        textAlign: "center",
        fontWeight: "bold",
    },
    icone: {
        color: "rgba(255, 255, 255, 0.8)",
    },
});

export default Cadastrar;