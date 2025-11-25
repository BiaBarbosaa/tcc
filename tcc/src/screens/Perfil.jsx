import React, { useState, useEffect } from "react";
import {StyleSheet,Text,View,TextInput,TouchableOpacity,Alert,Image,} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Ionicons from "@react-native-vector-icons/ionicons";

function Perfil({ navigation }) {
  const [id, setId] = useState("");
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [sexo, setSexo] = useState("feminino"); 
  const imagens = {
    masculino: require("../../res/img/userMasculino.png"),
    feminino: require("../../res/img/userFeminino.png"),
  };

  const [loading, setLoading] = useState(true);

useEffect(() => {
  const carregarUsuario = async () => {
    try {
      const usuarioId = await AsyncStorage.getItem("id");
      if (usuarioId) {
        const response = await axios.get(`http://10.0.2.2:3002/usuarios/${usuarioId}`);
        const usuario = response.data;
        setNome(usuario.nome || "");
        setEmail(usuario.email || "");
        setSenha("");
        const sexoFormatado = 
          usuario.sexo?.toLowerCase() === "masculino" || usuario.sexo?.toLowerCase() === "m"
            ? "masculino"
            : "feminino";
        setSexo(sexoFormatado);
      }
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os dados do perfil.");
    } finally {
      setLoading(false); 
    }
  };

  carregarUsuario();
}, []);

  const handleEditar = async () => {
     if (!nome && !email && !senha) {
       Alert.alert("Erro", "Preencha pelo menos um campo para editar.");
       return;
      }

    try {
      const data = {};
       if (nome) data.nome = nome;
       if (email) data.email = email;
       if (senha) data.senha = senha;
      await axios.put(`http://10.0.2.2:3002/usuarios/${id}/perfil`, data);
      setNome("");
      setEmail("");
      setSenha("");
      navigation.navigate("Home");
    } catch (error) {
      console.log(error);
      Alert.alert("Erro", "Ocorreu um erro ao atualizar o perfil.");
    }
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <LinearGradient
                             colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                             start={{ x: 1, y: 0 }}
                             end={{ x: 0, y: 1 }}
                             style={styles.cabecalho}
                           >
                             <View style={styles.containerTitulo}>
                               <View style={styles.containerDoIcon}>
                               <TouchableOpacity style={styles.containerIcon}  onPress={() => navigation.navigate("Home")}>
                               <Ionicons name="chevron-back" size={25} color="#666464" />
                             </TouchableOpacity>
                               </View>
                               <View style={styles.containerDoTitulo}>
                               <Text style={styles.titulo}>Seu Perfil</Text>
                               </View>
                 
                      
                             </View>
                            
                           </LinearGradient>
       

        <View style={styles.containerConteudo}>
          <View style={styles.circulo}>
            <Image source={imagens[sexo]} style={styles.imagem} />
          </View>

          <Text style={styles.texto}>Nome Completo</Text>
          <TextInput
            style={styles.input}
            value={nome}
            onChangeText={setNome}
          />

          <Text style={styles.texto}>Email</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.texto}>Senha</Text>
          <TextInput
            style={styles.input}
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <TouchableOpacity onPress={handleEditar}>
            <View style={styles.containerBotao}>
              <LinearGradient
                colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.botaoAdicionar}
              >
                <Text style={styles.textoBotao}>Editar Perfil</Text>
              </LinearGradient>
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  containerTitulo:{
    width:"100%",
   // backgroundColor: '#303aff', 
    height:"30%",
    flexDirection: "row",
    flexWrap: "wrap",
  },
  containerDoIcon:{
    width:"20%",
    //backgroundColor: '#30fff5', 
    height:"100%",
    marginLeft:20,
  },
  containerDoTitulo:{
    width:"50%",
    //backgroundColor: '#30ff7c', 
    height:"100%",
    alignItems:"center",
    justifyContent:"center"
  },
  containerIcon: {
    width: 40,
    height: 40,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9F9', 
  },
  cabecalho: {
    width: "100%",
    height: "25%",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    color: "#FFF9F9",
    fontSize: 23,
  },
  containerConteudo: {
    flex: 1,
    //   backgroundColor: "#7a002b87",

    padding: 25,
  },
  texto: {
    fontSize: 17,
    color: "#1E1E1E",
    marginTop: 5,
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
  containerBotao: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 5,
    //  backgroundColor: "#ff6b9f87",

  },
  textoBotao: {
    fontSize: 18,
    color: "#FFF9F9",
    fontWeight: "bold",
  },
  botaoAdicionar: {
    borderRadius: 30,
    height: 50,
    width: "80%",
    alignItems: "center",
    justifyContent: "center",
  },
  circulo: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#9966CC",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -75,
    alignSelf: "center",
  },
  imagem: {
    width: 140,
    height: 140,

  },
});

export default Perfil;