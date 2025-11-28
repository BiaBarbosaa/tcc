import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";
import { SafeAreaProvider } from "react-native-safe-area-context";
import axios from 'axios';

function Cadastrar({ navigation }) {

    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [sexo, setSexo] = useState(""); // "" | "feminino" | "masculino"
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erroSenha, setErroSenha] = useState(false);
    const [dropdownAberto, setDropdownAberto] = useState(false);

    const toggleMostrarSenha = () => setMostrarSenha(!mostrarSenha);

    const temTamanhoMinimo = senha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temEspecial = /[^A-Za-z0-9]/.test(senha);

    const validarSenha = () => temTamanhoMinimo && temMaiuscula && temEspecial;

    const handleCadastrar = async () => {
        setErroSenha(false);

        if (!nome || !email || !senha || !sexo) {
            setErroSenha(true);
            return;
        }
        if (!validarSenha()) {
            setErroSenha(true);
            return;
        }

        const formData = { nome, email, senha, sexo };

        try {
            const response = await axios.post('http://10.0.2.2:3002/cadastrar', formData);
            if (response.status === 201) {
                setNome('');
                setEmail('');
                setSenha('');
                setSexo('');
                navigation.navigate("Login");
            }
        } catch (error) {
            console.log(error);
            setErroSenha(true);
        }
    };

    return (
        <SafeAreaProvider>
            <LinearGradient
                colors={['#89CFF0', '#FF6B9E', '#9966CC']}
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.fundo}
            >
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

                    <View style={styles.inputContainer}>
                        <TouchableOpacity
                            style={[
                                styles.input,
                                styles.inputSexo,
                                dropdownAberto && styles.inputFocado
                            ]}
                            onPress={() => setDropdownAberto(!dropdownAberto)}
                        >
                            <Text style={[
                                styles.textoInputSexo,
                                !sexo && styles.placeholderSexo
                            ]}>
                                {sexo ? (sexo === "feminino" ? "Feminino" : "Masculino") : "Selecione o sexo"}
                            </Text>
                            <Icon
                                name={dropdownAberto ? "chevron-up" : "chevron-down"}
                                size={22}
                                color="rgba(255,255,255,0.8)"
                            />
                        </TouchableOpacity>

                        {/* Dropdown simples – aparece logo abaixo */}
                        {dropdownAberto && (
                            <View style={styles.dropdown}>
                                <TouchableOpacity
                                    style={styles.opcao}
                                    onPress={() => {
                                        setSexo("feminino");
                                        setDropdownAberto(false);
                                    }}
                                >
                                    <Text style={styles.textoOpcao}>Feminino</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={styles.opcao}
                                    onPress={() => {
                                        setSexo("masculino");
                                        setDropdownAberto(false);
                                    }}
                                >
                                    <Text style={styles.textoOpcao}>Masculino</Text>
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>

                    {/* Campo Senha */}
                    <View style={styles.containerSenha}>
                        <TextInput
                            style={[
                                styles.inputSenha,
                                erroSenha && !validarSenha() ? styles.inputSenhaErro : null
                            ]}
                            value={senha}
                            onChangeText={setSenha}
                            placeholder="Senha"
                            placeholderTextColor="#FFF9F9"
                            secureTextEntry={!mostrarSenha}
                        />
                        <TouchableOpacity style={styles.iconeContainer} onPress={toggleMostrarSenha}>
                            <Icon
                                name={mostrarSenha ? "eye-outline" : "eye-off-outline"}
                                size={24}
                                style={styles.icone}
                            />
                        </TouchableOpacity>
                    </View>

                    {erroSenha && (
                        <View style={styles.requisitosContainer}>
                            <Text style={styles.requisitoTexto}>
                                <Icon
                                    name={temTamanhoMinimo ? "checkmark" : "close"}
                                    size={15}
                                    color={temTamanhoMinimo ? "#EFD7E4" : "#F4737E"}
                                /> Mínimo de 8 caracteres
                            </Text>
                            <Text style={styles.requisitoTexto}>
                                <Icon
                                    name={temEspecial ? "checkmark" : "close"}
                                    size={15}
                                    color={temEspecial ? "#EFD7E4" : "#F4737E"}
                                /> Pelo menos 1 caractere especial
                            </Text>
                            <Text style={styles.requisitoTexto}>
                                <Icon
                                    name={temMaiuscula ? "checkmark" : "close"}
                                    size={15}
                                    color={temMaiuscula ? "#EFD7E4" : "#E66579"}
                                /> Pelo menos 1 letra maiúscula
                            </Text>
                        </View>
                    )}

                    <TouchableOpacity onPress={handleCadastrar}>
                        <LinearGradient
                            colors={['#FF6B9E', '#9966CC']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.botaoCriarConta}
                        >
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
            </LinearGradient>
        </SafeAreaProvider>
    );
}

const styles = StyleSheet.create({
    fundo: { flex: 1, alignItems: "center", justifyContent: "center" },
    container: { width: '85%', height: "70%", backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: 30, padding: 20 },
    titulo: { fontSize: 30, fontWeight: "bold", color: "#FFF9F9", textAlign: "center", marginBottom: 20 },
    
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
        justifyContent: "center",
    },

    // Estilo exatamente igual ao input normal
    inputSexo: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 15,
    },
    inputFocado: {
        borderColor: "#FFF",
        borderWidth: 1.5,
    },
    textoInputSexo: {
        fontSize: 16,
        color: "#FFF9F9",
    },
    placeholderSexo: {
        color: "rgba(255,255,255,0.7)",
    },

    // Container para manter o espaçamento igual aos outros campos
    inputContainer: {
        marginBottom: 5,
    },

    // Dropdown que aparece abaixo
    dropdown: {
       // backgroundColor: "rgba(255,255,255,0.25)",
        borderRadius: 20,
        marginTop: -10,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#FFF9F9",
    },
    opcao: {
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    textoOpcao: {
        color: "#FFF9F9",
        fontSize: 16,
    },

    containerSenha: { position: 'relative', marginBottom: 10 },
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
    inputSenhaErro: { borderColor: "#FD5C5C", borderWidth: 1 },
    iconeContainer: { position: 'absolute', right: 15, top: 9, padding: 5 },
    icone: { color: "rgba(255, 255, 255, 0.8)" },
    requisitosContainer: { marginBottom: 10, alignItems: "flex-start" },
    requisitoTexto: { fontSize: 14, color: "#FFF9F9", marginVertical: 1 },
    botaoCriarConta: { borderRadius: 30, height: 50, justifyContent: 'center', alignItems: 'center', marginTop: 20, width: '100%', marginBottom: 10 },
    textoBotao: { fontSize: 18, color: "#FFF9F9", fontWeight: "bold" },
    texto: { fontSize: 17, color: "#FFF9F9", textAlign: "center" },
    textoLink: { fontSize: 17, color: "#FFF9F9", textAlign: "center", fontWeight: "bold" },
    containerLinha: { width: "100%", flexDirection: "row", justifyContent: 'center', alignItems: 'center', marginTop: 15 },
});

export default Cadastrar;