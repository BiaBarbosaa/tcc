import React, { useState } from "react";
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Alert, Platform, } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import Ionicons from "@react-native-vector-icons/ionicons";

function AdicionarHabito({ navigation }) {
  const [titulo, setTitulo] = useState("");
  const [frequencia, setFrequencia] = useState("");
  const [diasSelecionados, setDiasSelecionados] = useState([]);
  const [icone, setIcone] = useState("");

  const toggleDia = (dia) => {
    setDiasSelecionados((prev) =>
      prev.includes(dia) ? prev.filter((d) => d !== dia) : [...prev, dia]
    );
  };

  const handleCadastrarHabito = async () => {
    if (!titulo || !frequencia || !icone) {
      Alert.alert("Erro", "Todos os campos são obrigatórios!");
      return;
    }

    if (frequencia === "personalizado" && diasSelecionados.length === 0) {
      Alert.alert("Erro", "Selecione ao menos um dia do hábito personalizado!");
      return;
    }

    try {
      const usuario_id = await AsyncStorage.getItem("id");

      const formData = {
        titulo,
        frequencia,
        usuario_id,
        icone,
        dias: diasSelecionados,
      };

      console.log("Enviando formData:", formData);

      const response = await axios.post(
        "http://10.0.2.2:3002/cadastrarHabito",
        formData
      );

      console.log("Resposta API:", response.status, response.data);

      if (response.status === 201) {
        setTitulo("");
        setFrequencia("");
        setDiasSelecionados([]);
        navigation.navigate("Home");
      } else {
        Alert.alert("Erro", "Falha ao cadastrar hábito.");
      }
    } catch (error) {
      console.error(error);
      if (error.response) {
        Alert.alert("Erro", `Servidor: ${error.response.data?.msg || error.response.status}`);
      } else if (error.request) {
        Alert.alert("Erro", "Não foi possível conectar ao servidor.");
      } else {
        Alert.alert("Erro", "Erro inesperado: " + error.message);
      }
    }
  };

  const diasSemana = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAwareScrollView
          style={{ flex: 1 }}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
          extraScrollHeight={Platform.OS === "android" ? 120 : 20}
          enableOnAndroid={true}
          keyboardShouldPersistTaps="handled"
        >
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
              <Text style={styles.titulo}>Adicionar Hábito</Text>
              </View>

     
            </View>
           
          </LinearGradient>

          <View style={styles.containerConteudo}>
            <Text style={styles.texto}>Título do Hábito</Text>
            <TextInput
              style={styles.input}
              value={titulo}
              onChangeText={setTitulo}
              returnKeyType="done"
            />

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
                  style={[styles.freq, frequencia === "diariamente" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("diariamente")}
                >
                  <Text style={[styles.textoFreq, frequencia === "diariamente" && styles.textoFreqSelecionado]}>
                    Diariamente
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.freq, frequencia === "personalizado" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("personalizado")}
                >
                  <Text style={[styles.textoFreq, frequencia === "personalizado" && styles.textoFreqSelecionado]}>
                    Personalizado
                  </Text>
                </TouchableOpacity>
              </View>

              {frequencia === "personalizado" && (
                <View style={styles.wrapDias}>
                  <Text style={styles.texto}>Selecione os dias:</Text>
                  <View style={styles.diasBox}>
                  <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("domingo") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("domingo")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("domingo") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        Dom
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("segunda") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("segunda")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("segunda") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        Seg
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("terca") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("terca")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("terca") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        Ter
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("quarta") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("quarta")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("quarta") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        Qua
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("quinta") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("quinta")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("quinta") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        Qui
                      </Text>
                    </TouchableOpacity>


                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("sexta") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("sexta")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("sexta") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        SEXTA
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[
                        styles.botaoDia,
                        diasSelecionados.includes("sabado") && styles.botaoDiaSelecionado,
                      ]}
                      onPress={() => toggleDia("sabado")}
                    >
                      <Text
                        style={[
                          styles.textoDia,
                          diasSelecionados.includes("sabado") && { color: "#fff", fontWeight: "bold" },
                        ]}
                      >
                        sabado
                      </Text>
                    </TouchableOpacity>
                    
                  </View>
                </View>
              )}

              <View style={styles.linhaFreq2}>
                <TouchableOpacity
                  style={[styles.freq, frequencia === "fimDeSemana" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("fimDeSemana")}
                >
                  <Text style={[styles.textoFreq, frequencia === "fimDeSemana" && styles.textoFreqSelecionado]}>
                    Fim de Semana
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.freq, frequencia === "segSex" && styles.freqSelecionado]}
                  onPress={() => setFrequencia("segSex")}
                >
                  <Text style={[styles.textoFreq, frequencia === "segSex" && styles.textoFreqSelecionado]}>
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
    height: 140,
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    color: "#FFF9F9",
    fontSize: 23,
  },
  texto: {
    fontSize: 17,
    color: "#1E1E1E",
    marginTop: 5,
  },
  textoFreq: {
    fontSize: 15,
    color: "#1E1E1E",
  },
  textoFreqSelecionado: {
    color: "#1E1E1E",
  },
  containerConteudo: {
    flex: 1,
    padding: 20,
    paddingBottom: 30,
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
    backgroundColor: "#8f5bc4",
  },
  imagem: {
    width: 30,
    height: 30,
  },
  containerFreq: {
    width: "100%",
    marginTop: 10,
    marginBottom: 12,
  },
  linhaFreq1: {
    width: "100%",
    flexDirection: "row",
    marginBottom: 7,
  },
  linhaFreq2: {
    width: "100%",
    flexDirection: "row",
    marginTop: 10,
  },
  freq: {
    flex: 1,
    height: 48,
    backgroundColor: "#C3E6F7",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 3,
  },
  freqSelecionado: {
    backgroundColor: "#89CFF0",
  },
  wrapDias: {
    marginTop: 8,
  },
  diasBox: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 6,
    paddingBottom: 8,
    
  },
  botaoDia: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#C3E6F7",
    margin: 5,
    borderRadius: 10,
    minWidth: 90,
    alignItems: "center",
  },
  botaoDiaSelecionado: {
    backgroundColor: "#89CFF0",
  },
  textoDia: {
    color: "#1E1E1E",
    fontSize: 14,
    textAlign: "center",
  },
  botaoAdicionar: {
    borderRadius: 30,
    height: 50,
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
  },
  containerBotao: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 18,
  },
  textoBotao: {
    fontSize: 18,
    color: "#FFF9F9",
    fontWeight: "bold",
  },
});

export default AdicionarHabito;