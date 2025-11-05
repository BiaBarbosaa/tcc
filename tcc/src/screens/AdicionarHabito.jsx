import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Picker } from "@react-native-picker/picker";

function AdicionarHabito({ navigation }) {
  const [tituloHabito, setTituloHabito] = useState("");
  const [frequenciaSelecionada, setFrequenciaSelecionada] = useState("");
  const [diasSelecionados, setDiasSelecionados] = useState([]);

 

  const salvarHabito = async () => {
    try {
      const data = await AsyncStorage.getItem("@habitos");
      const habitosExistentes = data ? JSON.parse(data) : [];

      const novoHabito = {
        id: Date.now(),
        titulo: tituloHabito,
        frequencia: frequenciaSelecionada,
        diasPersonalizados: diasSelecionados,
      };

      const novaLista = [...habitosExistentes, novoHabito];
      await AsyncStorage.setItem("@habitos", JSON.stringify(novaLista));

      setTituloHabito("");
      setFrequenciaSelecionada("");
      setDiasSelecionados([]);
      navigation.navigate("Home");
    } catch (error) {
      console.log("Erro ao salvar hábito:", error);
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
              value={tituloHabito}
              onChangeText={setTituloHabito}
            />

            <Text style={styles.texto}>Escolher Ícone</Text>
            <View style={styles.containerIcone}>
              <View style={styles.containerMenor1}>
                {[...Array(5)].map((_, i) => (
                  <View key={i} style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_livro.png")}
                      style={styles.imagem}
                    />
                  </View>
                ))}
              </View>
              <View style={styles.containerMenor2}>
                {[...Array(5)].map((_, i) => (
                  <View key={i} style={styles.circulo}>
                    <Image
                      source={require("../../res/img/icon_livro.png")}
                      style={styles.imagem}
                    />
                  </View>
                ))}
              </View>
            </View>

            <Text style={styles.texto}>Frequência</Text>
            <View style={styles.containerFreq}>
              <View style={styles.linhaFreq1}>
                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequenciaSelecionada === "diariamente" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequenciaSelecionada("diariamente")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequenciaSelecionada === "diariamente" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Diariamente
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequenciaSelecionada === "personalizado" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequenciaSelecionada("personalizado")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequenciaSelecionada === "personalizado" && styles.textoFreqSelecionado,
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
                    frequenciaSelecionada === "fimDeSemana" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequenciaSelecionada("fimDeSemana")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequenciaSelecionada === "fimDeSemana" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Fim de Semana
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.freq,
                    frequenciaSelecionada === "segSex" && styles.freqSelecionado,
                  ]}
                  onPress={() => setFrequenciaSelecionada("segSex")}
                >
                  <Text
                    style={[
                      styles.textoFreq,
                      frequenciaSelecionada === "segSex" && styles.textoFreqSelecionado,
                    ]}
                  >
                    Seg à Sex
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity onPress={salvarHabito}>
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
  cabecalho: { width: "100%", height: "25%", alignItems: "center", justifyContent: "center" },
  titulo: { color: "#FFF9F9", fontSize: 23 },
  texto: { fontSize: 17, color: "#1E1E1E", marginTop: 5 },
  textoFreq: { fontSize: 15, color: "#1E1E1E" },
  textoFreqSelecionado: { color: "#fff" },
  containerConteudo: { flex: 1, padding: 25 },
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
  containerIcone: { width: "100%", height: "25%", backgroundColor: "#9966cc7a", borderRadius: 20, marginTop: 10, alignItems: "center", justifyContent: "center" },
  containerMenor1: { width: "100%", flexDirection: "row", marginBottom: 5 },
  containerMenor2: { width: "100%", flexDirection: "row" },
  circulo: { width: 50, height: 50, borderRadius: 25, backgroundColor: "#9966CC", alignItems: "center", justifyContent: "center", marginHorizontal: 5 },
  imagem: { width: 30, height: 30, tintColor: "#fff" },
  containerFreq: { width: "100%", marginTop: 10 },
  linhaFreq1: { width: "100%", flexDirection: "row", marginBottom: 7 },
  linhaFreq2: { width: "100%", flexDirection: "row", marginTop: 8 },
  freq: { flex: 1, height: 48, backgroundColor: "#C3E6F7", borderRadius: 10, alignItems: "center", justifyContent: "center", marginHorizontal: 5 },
  freqSelecionado: { backgroundColor: "#9966CC" },
  botaoAdicionar: { borderRadius: 30, height: 50, width: "80%", alignItems: "center", justifyContent: "center" },
  containerBotao: { width: "100%", alignItems: "center", justifyContent: "center", marginTop: 30 },
  textoBotao: { fontSize: 18, color: "#FFF9F9", fontWeight: "bold" },
  dropdown: { marginTop: 10, backgroundColor: "#f9f9f9", borderRadius: 8, padding: 10 },
  label: { marginBottom: 5 },
});

export default AdicionarHabito;
