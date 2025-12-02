// Fontes: https://www.youtube.com/watch?v=zkNADBWGtBQ&list=PLWXwBPsA4Gx0XmaS6Zpc-kwpmRb1un7m8&index=9 // calendario
import React, { useState, useRef, useMemo } from "react";
import { StyleSheet, Dimensions, TouchableWithoutFeedback, SafeAreaView, View, Text, TouchableOpacity, FlatList, Image } from "react-native";
import moment from "moment";
import "moment/locale/pt-br";
import Swiper from "react-native-swiper";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import Ionicons from "@react-native-vector-icons/ionicons";

const { width } = Dimensions.get("window");
const icones = {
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

function Home({ navigation }) {
  const swiper = useRef(null);
  const contentSwiper = useRef(null);

  const [week, setWeek] = useState(0);
  const [value, setValue] = useState(new Date());
  const [habitos, setHabitos] = useState([]);
  const [starredDays, setStarredDays] = useState({}); // guarda quais dias têm estrela

  const toggleStar = (date) => {
    const key = moment(date).format("YYYY-MM-DD");
    setStarredDays(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const hasStar = (date) => {
    const key = moment(date).format("YYYY-MM-DD");
    return !!starredDays[key];
  };

  const irParaDiaAnterior = () => {
    handleDayChange(0);
  };

  const irParaDiaPosterior = () => {
    handleDayChange(2);
  };

  const carregarHabitos = async () => {
    try {
      const usuario_id = await AsyncStorage.getItem("id");
      if (!usuario_id) {
        console.log("Nenhum ID de usuário encontrado");
        return;
      }

      const response = await axios.get(
        `http://10.0.2.2:3002/habitos/${usuario_id}`
      );
      const sortedData = response.data.sort((a, b) => a.id - b.id);
      setHabitos(sortedData);
    } catch (error) {
      console.error("Erro ao carregar hábitos:", error);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      carregarHabitos();
    }, [])
  );

  // aparece os habitos apenas nos dias cadastrados
  const filtrarHabitosPorDia = (habitos, data) => {
    const diaSemana = moment(data).locale("pt-br").format("dddd").toLowerCase();

    return habitos.filter((h) => {
      switch (h.frequencia) {
        case "diariamente":
          return true;

        case "fimDeSemana":
          return diaSemana === "sábado" || diaSemana === "domingo";

        case "segSex":
          return !["sábado", "domingo"].includes(diaSemana);

        default:
          return true;
      }
    });
  };

  const habitosDoDia = filtrarHabitosPorDia(habitos, value);

  moment.updateLocale('pt', {
    weekdaysMin: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S']
  });

  const weeks = useMemo(() => {
    const start = moment().add(week, "weeks").startOf("week");
    return [-1, 0, 1].map((adj) => {
      return Array.from({ length: 7 }).map((_, index) => {
        const date = moment(start).add(adj, "week").add(index, "day");
        return {
          weekday: date.format("dd"),
          date: date.toDate(),
        };
      });
    });
  }, [week]);

  const days = useMemo(() => {
    return [
      moment(value).subtract(1, "day").toDate(),
      value,
      moment(value).add(1, "day").toDate(),
    ];
  }, [value]);

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const getHeaderDate = () => {
    const subDate = value.toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "long",
    });

    if (isToday(value)) {
      return {
        main: "Hoje",
        sub: subDate,
      };
    }
    return {
      main: value.toLocaleDateString("pt-BR", {
        weekday: "long",
      }),
      sub: subDate,
    };
  };

  const handleWeekChange = (ind) => {
    if (ind === 1) return;
    const index = ind - 1;
    setValue(moment(value).add(index, "week").toDate());

    setTimeout(() => {
      setWeek(week + index);
      if (swiper.current) swiper.current.scrollTo(1, false);
    }, 10);
  };

  const handleDayChange = (ind) => {
    if (ind === 1) return;
    setTimeout(() => {
      const nextValue = moment(value).add(ind - 1, "days");
      if (moment(value).week() !== nextValue.week()) {
        setWeek(moment(value).isBefore(nextValue) ? week + 1 : week - 1);
      }
      setValue(nextValue.toDate());
      if (contentSwiper.current) contentSwiper.current.scrollTo(1, false);
    }, 10);
  };

  const handleDatePress = (date) => {
    setValue(date);
  };

  const handleEditar = (id) => {
    navigation.navigate("EditarHabito", { id });
  };

  const headerDate = getHeaderDate();
  const cores = ["#FFAECA", "#C3E6F7", "#C4A6E1"];
  const [checked, setChecked] = useState({});

  const toggleCheck = (id) => {
    setChecked((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderHabito = ({ item, index }) => {
    const corFundo = cores[index % cores.length];
    const marcado = checked[item.id];

    const corDoCirculo = (corFundo) => {
      if (corFundo === "#FFAECA") return "#FF6B9E";
      if (corFundo === "#C3E6F7") return "#89CFF0";
      if (corFundo === "#C4A6E1") return "#9966CC";
      return "#FFFFFF";
    };

    const corDoCheck = (corFundo) => {
      if (corFundo === "#FFAECA") return "#FF6B9E";
      if (corFundo === "#C3E6F7") return "#89CFF0";
      if (corFundo === "#C4A6E1") return "#9966CC";
      return "#FFFFFF";
    };

    const iconeMapDB = {
      livro: "icon_livro",
      copo: "icon_copo",
      halter: "icon_halter",
      reciclagem: "icon_reciclagem",
      camera: "icon_camera",
      verdura: "icon_verdura",
      dormir: "icon_dormir",
      vassoura: "icon_vassoura",
      fruta: "icon_fruta",
      folha: "icon_folha",
    };
    return (
      <TouchableOpacity
        style={[styles.habitoCard, { backgroundColor: corFundo }]}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("EditarHabito", {
            id: item.id,
            habito: {
              ...item,
              icone: iconeMapDB[item.icone] || item.icone,
            },
          })
        }
      >
        <View style={styles.habitoContent}>
          <View style={[styles.iconCircle, { backgroundColor: corDoCirculo(corFundo) }]}>
            <Image
              source={icones[item.icone]}
              style={styles.iconInside}
            />
          </View>
          <View style={styles.habitoInfo}>
            <Text style={styles.habitoNome}>{item.titulo}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.checkContainer,
              { borderColor: corDoCheck(corFundo) },
              marcado && { backgroundColor: corDoCirculo(corFundo), borderWidth: 0 },
              !marcado && { backgroundColor: "transparent", borderWidth: 6 },
            ]}
            onPress={() => toggleCheck(item.id)}
          >
            {marcado && <Ionicons name="checkmark-sharp" size={22} color="#fff" />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <TouchableOpacity style={styles.containerIcon} onPress={irParaDiaAnterior}>
              <Ionicons name="chevron-back" size={25} color="#010911" />
            </TouchableOpacity>

            <View style={styles.headerCenter}>
              <Text style={styles.todayHeader}>{headerDate.main}</Text>
              {headerDate.sub && (
                <Text style={styles.subDateHeader}>{headerDate.sub}</Text>
              )}
            </View>
            <TouchableOpacity style={styles.containerIcon} onPress={irParaDiaPosterior}>
              <Ionicons name="chevron-forward-outline" size={25} color="#010911" />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.picker}>
          <Swiper
            index={1}
            ref={swiper}
            loop={false}
            showsPagination={false}
            onIndexChanged={handleWeekChange}
          >
            {weeks.map((dates, index) => (
              <View style={styles.itemRow} key={index}>
                {dates.map((item, dateIndex) => {
                  const isActive = value.toDateString() === item.date.toDateString();
                  const starred = hasStar(item.date);

                  return (
                    <TouchableWithoutFeedback
                      key={dateIndex}
                      onPress={() => handleDatePress(item.date)}
                    >
                      <View style={[styles.item, isActive && styles.itemActive]}>
                        <Text
                          style={[
                            styles.itemWeekday,
                            isActive && styles.itemWeekdayActive,
                          ]}
                        >
                          {item.weekday}
                        </Text>
                        <TouchableOpacity
                          style={[
                            styles.circuloDia,
                            isActive && styles.circuloActive,
                            starred && styles.circuloEstrela, 
                          ]}
                          onPress={(e) => {
                            e.stopPropagation(); 
                            toggleStar(item.date);
                          }}
                          activeOpacity={0.7}
                        >
                          {starred && (
                            <Ionicons name="star" size={13} color="#9966CC" />
                          )}
                        </TouchableOpacity>
                      </View>
                    </TouchableWithoutFeedback>
                  );
                })}
              </View>
            ))}
          </Swiper>
        </View>

        <Swiper
          index={1}
          ref={contentSwiper}
          loop={false}
          showsPagination={false}
          onIndexChanged={handleDayChange}
        >
          {days.map((day, index) => (
            <View key={index} style={styles.dayContainer}>
              {habitosDoDia.length === 0 ? (
                <View style={styles.placeholder}>
                  <View style={styles.placeholderInset}>
                    <Text style={styles.placeholderText}>
                      Ei, você ainda não tem nenhum hábito por aqui...
                    </Text>

                    <View style={styles.containerBtnText}>
                      <Text style={styles.placeholderTextBTN1}>Toque no</Text>
                      <TouchableOpacity
                        onPress={() => navigation.navigate("AdicionarHabito")}
                      >
                        <LinearGradient
                          colors={["#89CFF0", "#FF6B9E", "#9966CC"]}
                          start={{ x: 1, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.botaoAdicionar}
                        >
                          <Text style={styles.textoBotao}>+</Text>
                        </LinearGradient>
                      </TouchableOpacity>
                      <Text style={styles.placeholderTextBTN2}>para começar!</Text>
                    </View>

                  </View>
                </View>
              ) : (
                <FlatList
                  data={habitosDoDia}
                  renderItem={renderHabito}
                  keyExtractor={(item) => item.id.toString()}
                  showsVerticalScrollIndicator={false}
                />
              )}
            </View>
          ))}
        </Swiper>
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  iconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  iconInside: {
    width: 35,
    height: 35,
    resizeMode: "contain",
  },
  iconeSeta: {
    fontWeight: "bold",
  },
  todayHeader: {
    color: '#000000',
    fontWeight: '600',
    fontSize: 20,
    textTransform: 'capitalize',
    //backgroundColor: '#9a0ff1', 
  },
  itemWeekdayActive: {
    color: '#000000'
  },
  containerBtnText: {
    //   backgroundColor: '#40f10f',
    width: 250,
    flexDirection: 'row',
    alignItems: 'center',
  },
  botaoAdicionar: {
    borderRadius: 50,
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  textoBotao: {
    fontSize: 15,
    color: "#FFF9F9",
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  cardHabito: {
    padding: 16,
    borderRadius: 10,
    marginBottom: 10,
  },
  textHabito: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold'
  },
  freqHabito: {
    color: '#fff',
    fontSize: 14,
    marginTop: 4
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    //backgroundColor: '#34ff30',
    minHeight: 50,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,

  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '50%',
    //backgroundColor: '#ff307c', 
  },
  containerIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    //backgroundColor: '#303aff', 
  },
  headerCenter: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    //backgroundColor: '#f5ff30',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1d1d1d',
    marginBottom: 8,
  },
  subDateHeader: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000000',
    marginTop: 4,
    // backgroundColor: '#0ff1f1', 
  },
  picker: {
    maxHeight: 90,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    //  backgroundColor: '#f5df6f',
    // marginBottom:5,

  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: 16,
  },
  dayContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 4,
    // backgroundColor: '#f16ff5',
    // marginTop:3,
  },
  circuloDia: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 5,
    borderColor: "#C4A6E1",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
  },
  circuloActive: {
    borderColor: "#FDADC8",        
  },
  circuloEstrela: {
    // backgroundColor: "rgba(255, 215, 0, 0.25)", // fundo dourado suave
    borderColor: "#9966CC",         
  },
  item: {
    flex: 1,
    height: 65,
    marginHorizontal: 6,
    paddingVertical: 6,
    paddingHorizontal: 4,
    borderRadius: 20,
    borderColor: '#ffffff',
    flexDirection: 'column',
    alignItems: 'center',
    // backgroundColor: '#f52d91',
  },
  itemActive: {
    backgroundColor: '#DCDCDC',
    //  borderColor: '#111',
  },
  itemRow: {
    width: width,
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    height: 90,
    //backgroundColor: '#4ccfff',
  },
  itemWeekday: {
    fontSize: 13,
    //  fontWeight: '500',
    color: '#000000',
    marginBottom: 4,

  },
  itemDate: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111',
  },
  itemDateActive: {
    color: '#000000',
  },
  placeholder: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    height: 400,
    marginTop: 0,
    padding: 0,
    backgroundColor: 'transparent',
    //  backgroundColor: '#4ccfff',
  },
  placeholderInset: {
    flex: 1,
    justifyContent: 'center',
    // alignItems: 'center',
    padding: 20,
    // backgroundColor: '#f01972',
  },
  placeholderText: {
    fontSize: 20,
    color: '#6C6C6C',
    textAlign: 'start',
    //    backgroundColor: '#007aff',
    width: 250,
    fontWeight: '500'
  },
  placeholderTextBTN1: {
    fontSize: 20,
    color: '#6C6C6C',
    textAlign: 'start',
    // backgroundColor: '#00eaff',
    fontWeight: '500',
    marginRight: 5,
  },
  placeholderTextBTN2: {
    fontSize: 20,
    color: '#6C6C6C',
    textAlign: 'start',
    //   backgroundColor: '#f6ff00',
    fontWeight: '500',
    marginLeft: 5,
  },
  btnIcon: {
    marginRight: 6,
  },
  btnText: {
    fontSize: 18,
    lineHeight: 26,
    fontWeight: '600',
    color: '#fff',
  },
  habitoCard: {
    // backgroundColor: "#ff0682",
    borderRadius: 20,
    marginBottom: 12,
    height: 90,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,

  },
  containerIconC: {
    width: "13%",
    height: "100%",
    //  backgroundColor: "#ff0682",
  },
  habitoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    // padding: 15,
    // backgroundColor: "#91235a",
  },
  habitoInfo: {
    flex: 1,
    //  backgroundColor: "#289123",
  },
  habitoNome: {
    fontSize: 20,
    fontWeight: "black",
    color: "#000",
    marginBottom: 5,
    textTransform: 'capitalize',
  },
  receitaDetalhes: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  receitaTempo: {
    fontSize: 13,
    color: "#697474",
    marginLeft: 5,
  },
  acoesBotoes: {
    flexDirection: 'row',
    gap: 8,
  },
  botaoAcao: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F8F8F8",
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EBEBEB',
  },
  checkContainer: {
    width: 34,
    height: 34,
    borderRadius: 18,
    //  borderWidth: 50,
    //   borderColor: "#b32323",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Home;