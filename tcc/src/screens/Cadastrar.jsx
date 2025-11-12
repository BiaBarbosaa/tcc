// Importações principais — trazem as ferramentas do React Native e bibliotecas externas
import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient'; // usado pra o fundo colorido com degradê
import Icon from "@react-native-vector-icons/ionicons"; // ícones (olho pra mostrar/ocultar senha)
import { SafeAreaProvider } from "react-native-safe-area-context"; // evita que conteúdo encoste na borda da tela
import { Picker } from '@react-native-picker/picker'; // campo de seleção (sexo)
import axios from 'axios'; // pra enviar os dados pro back-end (API)

// Componente principal da tela de cadastro
function Cadastrar({ navigation }) {

    // Estados (armazenam os valores digitados)
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [sexo, setSexo] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false); // controla se a senha aparece ou não
    const [erroSenha, setErroSenha] = useState(false); // controla a exibição dos avisos

    // Alterna entre mostrar e esconder a senha
    const toggleMostrarSenha = () => setMostrarSenha(!mostrarSenha);

    // ⚙️ Regras individuais de validação da senha
    const temTamanhoMinimo = senha.length >= 8;         // pelo menos 8 caracteres
    const temMaiuscula = /[A-Z]/.test(senha);           // tem letra maiúscula
    const temEspecial = /[^A-Za-z0-9]/.test(senha);     // tem caractere especial

    // Função que valida se todos os critérios estão ok
    const validarSenha = () => temTamanhoMinimo && temMaiuscula && temEspecial;

    // 🔹 Função executada quando o usuário clica em “Criar conta”
    const handleCadastrar = async () => {
        setErroSenha(false); // reseta o erro no começo

        // Verifica se todos os campos estão preenchidos
        if (!nome || !email || !senha || !sexo) {
            setErroSenha(true);
            return;
        }

        // Verifica se a senha segue os critérios
        if (!validarSenha()) {
            setErroSenha(true);
            return;
        }

        // Dados que serão enviados pra API
        const formData = { nome, email, senha, sexo };

        try {
            const response = await axios.post('http://10.0.2.2:3002/cadastrar', formData);
            if (response.status === 201) {
                // Limpa os campos e volta pra tela de login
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
            {/* Fundo colorido com gradiente */}
            <LinearGradient
                colors={['#89CFF0', '#FF6B9E', '#9966CC']} // muda essas cores pra alterar o fundo
                start={{ x: 1, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={styles.fundo}
            >
                {/* Container branco semi-transparente */}
                <View style={styles.container}>
                    <Text style={styles.titulo}>Cadastrar-se</Text>
                    
                    {/* Campo de nome */}
                    <TextInput 
                        style={styles.input}
                        value={nome}
                        onChangeText={setNome}
                        placeholder="Nome completo"
                        placeholderTextColor="#FFF9F9"
                    />

                    {/* Campo de e-mail */}
                    <TextInput 
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="E-mail"
                        placeholderTextColor="#FFF9F9"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    {/* Campo de seleção de sexo */}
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

                    {/* Campo de senha com ícone de olho */}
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

                    {/* Avisos sobre os requisitos da senha */}
                    {erroSenha && (
                        <View style={styles.requisitosContainer}>
                            <Text style={[styles.requisitoTexto, { color: temTamanhoMinimo ? "#FFF9F9" : "#ff4d4d" }]}>
                                • No mínimo 8 caracteres
                            </Text>
                            <Text style={[styles.requisitoTexto, { color: temMaiuscula ? "#FFF9F9" : "#ff4d4d" }]}>
                                • 1 letra maiúscula
                            </Text>
                            <Text style={[styles.requisitoTexto, { color: temEspecial ? "#FFF9F9" : "#ff4d4d" }]}>
                                • 1 caractere especial
                            </Text>
                        </View>
                    )}

                    {/* Botão de criar conta */}
                    <TouchableOpacity onPress={handleCadastrar}>
                        <LinearGradient
                            colors={['#FF6B9E', '#9966CC']} // muda pra alterar o degradê do botão
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={styles.botaoCriarConta}
                        >
                            <Text style={styles.textoBotao}>Criar conta</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* Link pra tela de login */}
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

//
// 🎨 STYLES (toda parte visual da tela)
//
const styles = StyleSheet.create({
    fundo: { // fundo da tela (gradiente)
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    container: { // “caixa branca” principal
        width: '80%',
        height: "70%", 
        backgroundColor: "rgba(255, 255, 255, 0.4)", // opacidade
        borderRadius: 30,
        padding: 20,
    },
    titulo: { // texto “Cadastrar-se”
        fontSize: 30,
        fontWeight: "bold",
        color: "#FFF9F9",
        textAlign: "center",
        marginBottom: 20,
    },
    input: { // campos de texto (nome, email)
        height: 50,
        width: "100%",
        borderColor: "#FFF9F9", // muda essa cor pra alterar a borda
        borderWidth: 1,
        borderRadius: 25,
        paddingHorizontal: 20,
        marginBottom: 15,
        fontSize: 16,
        color: "#FFF9F9",
    },
    pickerContainer: { // contorno do select de sexo
        borderWidth: 1,
        borderColor: "#FFF9F9",
        borderRadius: 25,
        marginBottom: 15,
        overflow: 'hidden',
    },
    picker: { // select interno
        height: 50,
        color: "#FFF9F9",
        width: "100%",
    },
    containerSenha: { // envolve o input e o ícone do olho
        position: 'relative',
        marginBottom: 10,
    },
    inputSenha: { // campo da senha
        height: 50,
        width: "100%",
        borderColor: "#FFF9F9",
        borderWidth: 1,
        borderRadius: 25,
        paddingHorizontal: 20,
        paddingRight: 50, // espaço pro ícone
        fontSize: 16,
        color: "#FFF9F9",
    },
    inputSenhaErro: { // borda vermelha quando a senha é inválida
        borderColor: "#ff4d4d",
        borderWidth: 2,
    },
    iconeContainer: { // posição do ícone de olho
        position: 'absolute',
        right: 15,
        top: 13,
        padding: 5,
    },
    icone: {
        color: "rgba(255, 255, 255, 0.8)", // cor do ícone
    },
    requisitosContainer: { // container dos textos de erro
        marginBottom: 10,
    },
    requisitoTexto: { // estilo dos textos dos requisitos da senha
        fontSize: 14,
        textAlign: "center",
        fontWeight: "bold",
    },
    botaoCriarConta: { // botão de criar conta
        backgroundColor: "#f6429c",
        borderRadius: 30,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '100%',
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
    containerLinha: { // linha “já tem conta?”
        width: "100%",
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
    },
});

export default Cadastrar;
