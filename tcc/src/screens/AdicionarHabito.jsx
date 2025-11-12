import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, ScrollView, Alert,} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage"; 

function AdicionarHabito({ navigation }) {
  const [titulo, setTitulo] = useState("");
  const [frequencia, setFrequencia] = useState("");
  const [diasSelecionados, setDiasSelecionados] = useState([]);

  const handleCadastrarHabito = async () => {
    if (!titulo || !frequencia) {
      Alert.alert("Erro", "Todos os campos são obrigatórios!");
      return;
    }

    try {
      const usuario_id = await AsyncStorage.getItem("id"); 

      const formData = {
        titulo: titulo,
        frequencia: frequencia,
        usuario_id: usuario_id,
      };

      const response = await axios.post( "http://10.0.2.2:3002/cadastrarHabito", formData );

      if (response.status === 201) {
        setTitulo("");
        setFrequencia("");
        navigation.navigate("Home");
      }
    } catch (error) {
      if (error.response && error.response.status === 403) {
        Alert.alert("Erro", "Erro de autenticação ao cadastrar!");
      } else if (error.request) {
        Alert.alert(
          "Erro",
          "Não foi possível conectar-se ao servidor. Verifique a API."
        );
      } else {
        Alert.alert("Erro", "Erro inesperado: " + error.message);
      }
      console.error(error);
    }
  };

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
            <Text style={styles.titulo}>Adicionar Hábito</Text>
          </LinearGradient>

          <View style={styles.containerConteudo}>
            <Text style={styles.texto}>Título do Hábito</Text>
            <TextInput
              style={styles.input}
              value={titulo}
              onChangeText={setTitulo}
            />

            <Text style={styles.texto}>Escolher Ícone</Text>
            <View style={styles.containerIcone}>
              <View style={styles.containerMenor1}>
               
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_livro.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_copo.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_halter.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_reciclagem.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_camera.png")}
                      style={styles.imagem}
                    />
                  </View>
               
              </View>
              <View style={styles.containerMenor2}>
                
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_verdura.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_dormir.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_vassoura.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_fruta.png")}
                      style={styles.imagem}
                    />
                  </View>
                  <View  style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_folha.png")}
                      style={styles.imagem}
                    />
                  </View>
              </View>
            </View>

            <Text style={styles.texto}>Frequência</Text>
            <View style={styles.containerFreq}>
              <View style={styles.linhaFreq1}>
                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequencia === "diariamente" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequencia("diariamente")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequencia === "diariamente" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Diariamente
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequencia === "personalizado" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequencia("personalizado")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequencia === "personalizado" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Personalizado
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.linhaFreq2}>
                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequencia === "fimDeSemana" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequencia("fimDeSemana")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequencia === "fimDeSemana" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Fim de Semana
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequencia === "segSex" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequencia("segSex")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequencia === "segSex" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Seg à Sex
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity onPress={handleCadastrarHabito}>
              <View style={styles.containerBotao}>
                <LinearGradient
                  colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.botaoAdicionar}
                >
                  <Text style={styles.textoBotao}>Adicionar</Text>
                </LinearGradient>
              </View>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
  textoFreqSelecionado: {
    color: "#fff"
  },
  containerConteudo: {
    flex: 1,
    padding: 25
    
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
    height: "25%",
    backgroundColor: "#9966cc7a",
    borderRadius: 20,
    marginTop: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  containerMenor1: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 5
  },
  containerMenor2: {
    width: "100%",
    flexDirection: "row"
  },
  circulo: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#9966CC",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 5
  },
  imagem: {
    width: 30,
    height: 30,
    // tintColor: "#fff"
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
    backgroundColor: "#9966CC"
  },
  botaoAdicionar: {
    borderRadius: 30,
    height: 50,
    width: "80%",
    alignItems: "center",
    justifyContent: "center"
  },
  containerBotao: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30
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

  containerDias: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "center",
  marginVertical: 10,
},
diaBotao: {
  borderWidth: 1,
  borderColor: "#ccc",
  borderRadius: 20,
  paddingVertical: 8,
  paddingHorizontal: 15,
  margin: 5,
},
diaSelecionado: {
  backgroundColor: "#9966CC",
  borderColor: "#9966CC",
},
textoDia: {
  color: "#333",
},
textoDiaSelecionado: {
  color: "#fff",
  fontWeight: "bold",
},
});

export default AdicionarHabito;