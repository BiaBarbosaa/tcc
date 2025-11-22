import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, ScrollView, Alert, } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";


function AdicionarHabito({ navigation }) {
  const [titulo, setTitulo] = useState("");
  const [frequencia, setFrequencia] = useState("");
  const [diasSelecionados, setDiasSelecionados] = useState([]);
  const [icone, setIcone] = useState("");

  const handleCadastrarHabito = async () => {
    if (!titulo || !frequencia || !icone) {
      Alert.alert("Erro", "Todos os campos são obrigatórios!");
      return;
    }

    try {
      const usuario_id = await AsyncStorage.getItem("id");

      const formData = {
        titulo: titulo,
        frequencia: frequencia,
        usuario_id: usuario_id,
        icone: icone
      };

      const response = await axios.post("http://10.0.2.2:3002/cadastrarHabito", formData);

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
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 40 }}
          extraScrollHeight={20}
          keyboardShouldPersistTaps="handled"
        >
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
                <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_livro" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_livro")}
                >
                  <Image source={require("../../res/img/icon_livro.png")} style={styles.imagem} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_copo" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_copo")}
                >
                  <Image source={require("../../res/img/icon_copo.png")} style={styles.imagem} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_halter" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_halter")}
                >
                  <Image source={require("../../res/img/icon_halter.png")} style={styles.imagem} />
                </TouchableOpacity>
               <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_reciclagem" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_reciclagem")}
                >
                  <Image source={require("../../res/img/icon_reciclagem.png")} style={styles.imagem} />
                </TouchableOpacity>
                 <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_camera" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_camera")}
                >
                  <Image source={require("../../res/img/icon_camera.png")} style={styles.imagem} />
                </TouchableOpacity>
              </View>
              <View style={styles.containerMenor2}>
                 <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_verdura" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_verdura")}
                >
                  <Image source={require("../../res/img/icon_verdura.png")} style={styles.imagem} />
                </TouchableOpacity>
                 <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_dormir" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_dormir")}
                >
                  <Image source={require("../../res/img/icon_dormir.png")} style={styles.imagem} />
                </TouchableOpacity>
                 <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_vassoura" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_vassoura")}
                >
                  <Image source={require("../../res/img/icon_vassoura.png")} style={styles.imagem} />
                </TouchableOpacity>
                 <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_fruta" && { backgroundColor: "#FF6B9E" }
                  ]}
                  onPress={() => setIcone("icon_fruta")}
                >
                  <Image source={require("../../res/img/icon_fruta.png")} style={styles.imagem} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.circulo,
                    icone === "icon_folha" && { backgroundColor: "#FF6B9E" }
                  ]}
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
        </KeyboardAwareScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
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
    color: "#1E1E1E"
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
    paddingHorizontal: 10,
    justifyContent: "center",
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
    //backgroundColor: "#9966CC",

  },
  circulo: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#9966CC",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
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
    backgroundColor: "#89CFF0"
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
    marginTop: 20,
    //backgroundColor: "#ea2f2f",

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

export default AdicionarHabito;