import React, { useState, useEffect } from "react";
import {StyleSheet,Text,View,TextInput,TouchableOpacity, Image,ScrollView,Alert,} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import Ionicons from "@react-native-vector-icons/ionicons";

function EditarHabito({ navigation, route }) {
  const { id, habito } = route.params; 
  const [titulo, setTitulo] = useState(habito?.titulo || "");
  const [frequencia, setFrequencia] = useState(habito?.frequencia || "");
  const [icone, setIcone] = useState(habito?.icone || "");

  const iconesMap = {
  icon_livro: require("../../res/img/icon_livro.png"),
  icon_copo: require("../../res/img/icon_copo.png"),
  icon_halter: require("../../res/img/icon_halter.png"),
  icon_reciclagem: require("../../res/img/icon_reciclagem.png"),
  icon_camera: require("../../res/img/icon_camera.png"),
  icon_verdura: require("../../res/img/icon_verdura.png"),
  icon_dormir: require("../../res/img/icon_dormir.png"),
  icon_vassoura: require("../../res/img/icon_vassoura.png"),
  icon_fruta: require("../../res/img/icon_fruta.png"),
  icon_folha: require("../../res/img/icon_folha.png"),
};

  useEffect(() => {
    if (habito) {
      setTitulo(habito.titulo);
      setFrequencia(habito.frequencia);
    setIcone(String(habito.icone));  // 🔥 garante que o ícone vem certo
    }
  }, [habito]);

  const handleEditar = () => {
    if (!titulo || !frequencia || !icone) {
      Alert.alert("Erro", "Por favor, preencha todos os campos!");
      return;
    }

    const data = { titulo, frequencia, icone };

    axios
      .put(`http://10.0.2.2:3002/atualizarHabito/${id}`, data)
      .then(() => {
        Alert.alert("Sucesso", "Hábito atualizado com sucesso!");
        navigation.navigate("Home");
      })
      .catch((error) => {
        console.log(error);
        if (error.response && error.response.status === 404) {
          Alert.alert("Erro", "ID de hábito não encontrado na base de dados.");
        } else {
          Alert.alert(
            "Erro",
            "Ocorreu um erro ao atualizar o hábito. Por favor, tente novamente."
          );
        }
      });
  };

  const handleExcluir = () => {
    Alert.alert(
      "Confirmar Exclusão",
      "Tem certeza que deseja excluir este hábito?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Excluir",
          style: "destructive",
          onPress: () => {
            axios
              .delete(`http://10.0.2.2:3002/deletarHabito/${id}`)
              .then(() => navigation.navigate("Home"))
              .catch(() => Alert.alert("Erro", "Erro ao excluir hábito."));
          },
        },
      ]
    );
  };

  const icones = [
    "icon_livro",
    "icon_copo",
    "icon_halter",
    "icon_reciclagem",
    "icon_camera",
    "icon_verdura",
    "icon_dormir",
    "icon_vassoura",
    "icon_fruta",
    "icon_folha",
  ];

  const renderIcon = (nomeIcone) => (
  <TouchableOpacity
    key={nomeIcone}
    style={[styles.circulo, icone === nomeIcone && styles.iconeSelecionado]}
    onPress={() => setIcone(nomeIcone)}
  >
    <Image
      source={iconesMap[nomeIcone]}
      style={styles.imagem}
    />
  </TouchableOpacity>
);

  return (
    <ScrollView>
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
                        <Text style={styles.titulo}>Editar Hábito</Text>
                        </View>
          
               
                      </View>
                     
                    </LinearGradient>

          <View style={styles.containerConteudo}>
            <Text style={styles.texto}>Título do Hábito</Text>
            <TextInput style={styles.input} value={titulo} onChangeText={setTitulo} />

            <Text style={styles.texto}>Escolher Ícone</Text>
            <View style={styles.containerIcone}>
                          <View style={styles.containerMenor1}>
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_livro" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_livro")}
                            >
                              <Image source={require("../../res/img/icon_livro.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_copo" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_copo")}
                            >
                              <Image source={require("../../res/img/icon_copo.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_halter" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_halter")}
                            >
                              <Image source={require("../../res/img/icon_halter.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_reciclagem" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_reciclagem")}
                            >
                              <Image source={require("../../res/img/icon_reciclagem.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_camera" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_camera")}
                            >
                              <Image source={require("../../res/img/icon_camera.png")} style={styles.imagem} />
                            </TouchableOpacity>
                          </View>
            
                          <View style={styles.containerMenor2}>
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_verdura" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_verdura")}
                            >
                              <Image source={require("../../res/img/icon_verdura.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_dormir" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_dormir")}
                            >
                              <Image source={require("../../res/img/icon_dormir.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_vassoura" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_vassoura")}
                            >
                              <Image source={require("../../res/img/icon_vassoura.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_fruta" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_fruta")}
                            >
                              <Image source={require("../../res/img/icon_fruta.png")} style={styles.imagem} />
                            </TouchableOpacity>
            
                            <TouchableOpacity
                              style={[styles.circulo, icone === "icon_folha" && styles.iconeSelecionado]}
                              onPress={() => setIcone("icon_folha")}
                            >
                              <Image source={require("../../res/img/icon_folha.png")} style={styles.imagem} />
                            </TouchableOpacity>
                          </View>
                        </View>

            <Text style={styles.texto}>Frequência</Text>
            <View style={styles.containerFreq}>
              <View style={styles.linhaFreq1}>
                <TouchableOpacity
                  style={[styles.freq, frequencia === "Diariamente" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("Diariamente")}
                >
                  <Text
                    style={[styles.textoFreq, frequencia === "Diariamente" && styles.textoFreqSelecionado]}
                  >
                    Diariamente
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.freq, frequencia === "personalizado" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("personalizado")}
                >
                  <Text
                    style={[styles.textoFreq, frequencia === "personalizado" && styles.textoFreqSelecionado]}
                  >
                    Personalizado
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.linhaFreq2}>
                <TouchableOpacity
                  style={[styles.freq, frequencia === "fimDeSemana" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("fimDeSemana")}
                >
                  <Text
                    style={[styles.textoFreq, frequencia === "fimDeSemana" && styles.textoFreqSelecionado]}
                  >
                    Fim de Semana
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.freq, frequencia === "segSex" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("segSex")}
                >
                  <Text
                    style={[styles.textoFreq, frequencia === "segSex" && styles.textoFreqSelecionado]}
                  >
                    Seg à Sex
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.containerBotao}>
              <TouchableOpacity onPress={handleEditar} style={styles.botaoWrapper}>
                <LinearGradient
                  colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.botaoAdicionar}
                >
                  <Text style={styles.textoBotao}>Editar</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity onPress={handleExcluir} style={[styles.botaoAdicionar, styles.botaoCancelar]}>
                <Text style={styles.textoBotao}>Excluir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </ScrollView>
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
        justifyContent: "center"
    },
    titulo: {
        color: "#FFF9F9",
        fontSize: 23
    },
    texto: {
        fontSize: 17,
        color: "#1E1E1E",
        marginTop: 5
    },
    textoFreq: {
        fontSize: 15,
        color: "#1E1E1E"
    },
 
    containerConteudo: {
        flex: 1,
        padding: 25,
  paddingBottom: 150, // 🔥 Faz a tela descer mais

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
    containerIcone: {
        width: "100%",
    height: 125,
    borderRadius: 20,
    marginTop: 10,
    paddingHorizontal: 10,
    justifyContent: "center",
    backgroundColor: "#9966cc7a",
    },
    containerMenor1: {
         width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
    },
    containerMenor2: {
         width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    },
    circulo: {
        width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#AB81D4",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
    },
    iconeSelecionado: {
  backgroundColor: "#7221c4ff", 
},
    imagem: {
        width: 30,
        height: 30,
    },
    containerFreq: {
        width: "100%",
        marginTop: 10
    },
    linhaFreq1: {
        width: "100%",
        flexDirection: "row",
        marginBottom: 7
    },
    linhaFreq2: {
        width: "100%",
        flexDirection: "row",
        marginTop: 1
    },
    freq: {
        flex: 1,
        height: 48,
        backgroundColor: "#C3E6F7",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        marginHorizontal: 3
    },
    freqSelecionado: {
    backgroundColor: "#89CFF0",
    },
    botaoAdicionar: {
        borderRadius: 30,
        height: 50,
        alignItems: "center",
        justifyContent: "center",
    },
    containerBotao: {
        width: "100%",
    flexDirection: "row",          
    justifyContent: "space-between", 
    marginTop: 30,
    paddingHorizontal: 5,
    },
    botaoWrapper: {
        flex: 1,                       
        marginRight: 10,                
    },
    botaoCancelar: {
        backgroundColor: "#8E8E8E",        
        flex: 1,
    },

    textoBotao: {
        fontSize: 18,
        color: "#FFF9F9",
        fontWeight: "bold"
    },
    dropdown: {
        marginTop: 10,
        backgroundColor: "#f9f9f9",
        borderRadius: 8,
        padding: 10
    },
    label: {
        marginBottom: 5
    },
});

export default EditarHabito;