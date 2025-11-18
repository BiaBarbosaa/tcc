import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from "@react-native-vector-icons/ionicons";
import axios from "axios";

function RedefinirSenha({ navigation }) {
    const [email, setEmail] = useState("");
    const [novaSenha, setNovaSenha] = useState(""); // renomeei para consistência
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [erroSenha, setErroSenha] = useState(false); // controla a exibição dos avisos
    

    const toggleMostrarSenha = () => setMostrarSenha(!mostrarSenha);

    const temTamanhoMinimo = novaSenha.length >= 8;      
    const temMaiuscula = /[A-Z]/.test(novaSenha);         
    const temEspecial = /[^A-Za-z0-9]/.test(novaSenha);     

    const validarSenha = () => temTamanhoMinimo && temMaiuscula && temEspecial;

    const handleRedefinirSenha = () => {
        setErroSenha(false); 

        if (!email || !novaSenha) {
            if (novaSenha && !validarSenha()) {
                setErroSenha(true);
            }
            return;
        }

        if (!validarSenha()) {
            setErroSenha(true);
            return;
        }
    
        const data = { email, novaSenha };
    
        axios
          .patch("http://10.0.2.2:3002/usuario/redefinir-senha", data)
          .then((response) => {
            setEmail('');
            setNovaSenha('');
            setErroSenha(false);
            navigation.navigate("Login");
          })
          .catch((error) => {
            console.log(error);
            if (error.response && error.response.status === 404) {
              Alert.alert("Erro", "E-mail não encontrado na base de dados.");
            } else if (error.response && error.response.status === 400) {
              Alert.alert("Erro", "Dados inválidos. Verifique o e-mail informado.");
            } else {
              Alert.alert(
                "Erro",
                "Ocorreu um erro ao redefinir a senha. Por favor, tente novamente."
              );
            }
          });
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
                                           style={[
                                               styles.inputSenha,
                                               erroSenha && !validarSenha() ? styles.inputSenhaErro : null
                                           ]}
                                           value={novaSenha}
                                           onChangeText={setNovaSenha}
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
               
                                   {erroSenha && (
                                       <View style={styles.requisitosContainer}>
                                            
                                           <Text style={styles.requisitoTexto}>
                                           <Icon 
                                               name={temTamanhoMinimo ? "checkmark" : "close"} 
                                               size={15}
                                               color={temTamanhoMinimo ? "#EFD7E4" : "#E66579"}/>
                                                    Mínimo de 8 caracteres
                                           </Text>
                                           <Text style={styles.requisitoTexto}>
                                           <Icon 
                                               name={temEspecial ? "checkmark" : "close"} 
                                               size={15}
                                               color={temEspecial ? "#EFD7E4" : "#E66579"}
                                               
                                           />
                                                Pelo menos 1 caractere especial
                                           </Text>
                                           <Text style={styles.requisitoTexto}>
                                           <Icon 
                                               name={temMaiuscula ? "checkmark" : "close"} 
                                               size={15}
                                               color={temMaiuscula ? "#EFD7E4" : "#E66579"}
                                               
                                           />
                                                Pelo menos 1 letra maiúscula
                                           </Text>
                                       </View>
                                   )}
               

                <TouchableOpacity
                    onPress={handleRedefinirSenha}
                >
                    <LinearGradient
                        colors={['#FF6B9E', '#9966CC']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[
                            styles.botaoCriarConta,
                            
                        ]}
                    >
                        <Text style={styles.textoBotao}>Redefinir</Text>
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
    inputSenhaErro: { // borda vermelha quando a senha é inválida
        borderColor: "#FD5C5C",
        borderWidth: 1,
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
    requisitosContainer: { // container dos textos de erro
        marginBottom: 10,
    //backgroundColor: "#99f642",
    alignItems:"flex-start"
    
    },
    requisitoTexto: { // estilo dos textos dos requisitos da senha
        fontSize: 14,
        textAlign: "center",
        color: "#FFF9F9",
       //backgroundColor: "#0dd0fc",
      

    },
});

export default RedefinirSenha;