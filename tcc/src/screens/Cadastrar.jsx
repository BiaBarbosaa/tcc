import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Picker } from '@react-native-picker/picker';
import axios from 'axios';

function Cadastrar({ navigation }) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [sexo, setSexo] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    const toggleMostrarSenha = () => setMostrarSenha(!mostrarSenha);

    const handleCadastrar = async () => {
        if (!nome || !email || !senha || !sexo) {
            Alert.alert("Erro", "Todos os campos são obrigatórios!");
            return;
        }

        const formData = { nome, email, senha, sexo };

        try {
            const response = await axios.post('http://10.0.2.2:3002/cadastrar', formData);
            if (response.status === 201) {
                Alert.alert("Sucesso", "Cadastro efetuado com sucesso!");
                // Limpa os campos
                setNome('');
                setEmail('');
                setSenha('');
                setSexo('');
                navigation.navigate("Home"); // MND PARA A HOME DEPOIS DO CADASTRO
            }
        } catch (error) {
            if (error.response) {
                if (error.response.status === 403) {
                    Alert.alert("Erro", "Erro de autenticação ao cadastrar!");
                } else {
                    console.log(error);
                    Alert.alert("Erro", "Erro ao cadastrar.");
                }
            } else if (error.request) {
                Alert.alert("Erro", "Não foi possível conectar-se ao servidor. Verifique a API.");
            } else {
                Alert.alert("Erro", "Erro inesperado: " + error.message);
            }
        }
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
                        value={nome} 
                        onChangeText={setNome} 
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

                    <View style={styles.pickerContainer}>
                        <Picker
                            selectedValue={sexo}
                            onValueChange={(itemValue) => setSexo(itemValue)}
                            style={styles.picker}
                            dropdownIconColor="#FFF9F9"
                        >
                            <Picker.Item label="Selecione o sexo" value="" />
                            <Picker.Item label="Feminino" value="feminino" />
                            <Picker.Item label="Masculino" value="masculino" />
                        </Picker>
                    </View>
                    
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
                        <TouchableOpacity onPress={handleCadastrar}>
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
                            <TouchableOpacity onPress={() => navigation.navigate("Home")}>
                                <Text style={styles.textoLink}> Entrar</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </LinearGradient>
        </SafeAreaProvider>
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
        height: "70%", // aumentei um pouco para caber o picker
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
    pickerContainer: {
        borderWidth: 1,
        borderColor: "#FFF9F9",
        borderRadius: 25,
        marginBottom: 15,
        overflow: 'hidden',
    },
    picker: {
        height: 50,
        color: "#FFF9F9",
        width: "100%",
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
