// Fontes: https://www.youtube.com/watch?v=zkNADBWGtBQ&list=PLWXwBPsA4Gx0XmaS6Zpc-kwpmRb1un7m8&index=9 // calendario
import React, { useState, useRef, useMemo } from "react";
import {
  StyleSheet,
  Dimensions,
  TouchableWithoutFeedback,
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";
import moment from "moment";
import "moment/locale/pt-br";
import Swiper from "react-native-swiper";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Ionicons";

const { width } = Dimensions.get("window");

function Home({ navigation }) {
  const swiper = useRef(null);
  const contentSwiper = useRef(null);

  const [week, setWeek] = useState(0);
  const [value, setValue] = useState(new Date());
  const [habitos, setHabitos] = useState([]);

  // 🔹 Carrega hábitos do banco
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

  // 🔹 Filtra hábitos conforme o dia da semana
const filtrarHabitosPorDia = (habitos, data) => {
  const diaSemana = moment(data).locale("pt-br").format("dddd").toLowerCase(); // ex: 'segunda-feira'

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

  // 🔹 Estrutura de semanas
  const weeks = useMemo(() => {
    const start = moment().add(week, "weeks").startOf("week");
    return [-1, 0, 1].map((adj) => {
      return Array.from({ length: 7 }).map((_, index) => {
        const date = moment(start).add(adj, "week").add(index, "day");
        return {
          weekday: date.format("ddd"),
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

    return (
      <TouchableOpacity
        style={[styles.habitoCard, { backgroundColor: corFundo }]}
        activeOpacity={0.7}
        onPress={() => handleEditar(item.id)}
      >
        <View style={styles.habitoContent}>
          <View style={styles.habitoInfo}>
            <Text style={styles.habitoNome}>{item.titulo}</Text>
          </View>

          <TouchableOpacity
            style={[
              styles.checkContainer,
              marcado && { backgroundColor: "#4CAF50", borderColor: "#4CAF50" },
            ]}
            onPress={() => toggleCheck(item.id)}
          >
            {marcado && <Icon name="checkmark" size={22} color="#fff" />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={[styles.dateHeader, styles.todayHeader]}>
            {headerDate.main}
          </Text>
          {headerDate.sub && (
            <Text style={styles.subDateHeader}>{headerDate.sub}</Text>
          )}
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
                  const isActive =
                    value.toDateString() === item.date.toDateString();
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
                        <Text
                          style={[
                            styles.itemDate,
                            isActive && styles.itemDateActive,
                          ]}
                        >
                          {item.date.getDate()}
                        </Text>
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
                      <Text style={styles.placeholderTextBTN}>Toque no</Text>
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
                      <Text style={styles.placeholderTextBTN}>para começar!</Text>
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
    safeArea: { flex: 1, backgroundColor: '#fff' },
    container: { flex: 1 },
    header: {
        paddingHorizontal: 16,
        // backgroundColor: '#34ff30',
        minHeight: 50,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
    },
    dateHeader: {
        fontSize: 20,
        fontWeight: '600',
        color: '#e51313',
        textTransform: 'capitalize',
    },
    todayHeader: {
        color: '#1E1E1E',
        fontWeight: 'bold'
    },
    subDateHeader: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1E1E1E',
        marginTop: 4,
        textTransform: 'capitalize'
    },
    picker: {
        maxHeight: 74,
        paddingVertical: 12,
        //  backgroundColor: '#f5df6f'
    },
    itemRow: {
        width, flexDirection: 'row',
        ustifyContent: 'space-between',
        paddingHorizontal: 12
    },
    item: {
        flex: 1,
        height: 50,
        marginHorizontal: 4,
        paddingVertical: 6,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#e3e3e3',
        alignItems: 'center',
        backgroundColor: '#4ccfff',
    },
    itemActive: {
        backgroundColor: '#111',
        borderColor: '#111'
    },
    itemWeekday: {
        fontSize: 13,
        color: '#737373',
        marginBottom: 4
    },
    itemWeekdayActive: {
        color: '#fff'
    },
    itemDate: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111'
    },
    itemDateActive: {
        color: '#fff'
    },
    dayContainer: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 24
    },
    placeholder: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    },
    placeholderInset: {
        borderWidth: 2,
        //  borderColor: '#38f200',
        borderStyle: 'dashed',
        borderRadius: 9,
        padding: 20,
        alignItems: 'center'
    },
   
    // containerBotao: {
    //     width: "100%",
    //     alignItems: "center",
    //     justifyContent: "center",
    //     marginTop: 30,
    //     backgroundColor: '#0ff126',

    // },
    containerBtnText: {
       //  backgroundColor: '#f10f75',
        width: 250,
        flexDirection: 'row',
        alignItems:'center',

    },
    botaoAdicionar: {
        borderRadius: 50,
        height: 20,
        width: 20,
        alignItems: "center",
        justifyContent: "center",
        alignSelf:"center",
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
        // paddingVertical: 24,
    },
    header: {
        paddingHorizontal: 16,
        //  marginBottom: 20,
        // backgroundColor: '#34ff30',
        minHeight: 50,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: '700',
        color: '#1d1d1d',
        marginBottom: 8,
    },
    dateHeader: {
        fontSize: 20,
        fontWeight: '600',
        color: '#fb34a5',
        textTransform: 'capitalize',
    },
    
    subDateHeader: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1E1E1E',
        marginTop: 4,
        textTransform: 'capitalize',
    },
    picker: {
        maxHeight: 74,
        paddingVertical: 12,
        flexDirection: 'row',
        alignItems: 'center',
        //  backgroundColor: '#f5df6f',

    },
    footer: {
        marginTop: 'auto',
        paddingHorizontal: 16,
    },
    dayContainer: {
        flex: 1,
        paddingHorizontal: 16,
        paddingVertical: 24,
    },
    item: {
        flex: 1,
        height: 50,
        marginHorizontal: 4,
        paddingVertical: 6,
        paddingHorizontal: 4,
        borderWidth: 1,
        borderRadius: 8,
        borderColor: '#e3e3e3',
        flexDirection: 'column',
        alignItems: 'center',
        //   backgroundColor: '#4ccfff',
    },
    itemActive: {
        backgroundColor: '#111',
        borderColor: '#111',
    },
    itemRow: {
        width: width,
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        paddingHorizontal: 12,
    },
    itemWeekday: {
        fontSize: 13,
        fontWeight: '500',
        color: '#737373',
        marginBottom: 4,
    },
    
    itemDate: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111',
    },
    itemDateActive: {
        color: '#fff',
    },
    /** Placeholder */
    placeholder: {
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 0,
        height: 400,
        marginTop: 0,
        padding: 0,
        backgroundColor: 'transparent',
    },
    placeholderInset: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    placeholderText: {
        fontSize: 20,
        color: '#6C6C6C',
        textAlign: 'start',
        // backgroundColor: '#007aff',
        width: 250,
        fontWeight: '500'
    },
    placeholderTextBTN: {
      fontSize: 20,
      color: '#6C6C6C',
      textAlign: 'start',
     // backgroundColor: '#007aff',
      fontWeight: '500'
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
    ///////
    habitoCard: {
        backgroundColor: "#ff0682",
        borderRadius: 20,
        marginBottom: 12,
        height: 90,

    },
    habitoContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
    },
    habitoInfo: {
        flex: 1,
    },
    habitoNome: {
        fontSize: 20,
        fontWeight: "black",
        color: "#000",
        marginBottom: 5,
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
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#aaa",
    alignItems: "center",
    justifyContent: "center",
  },



    
});

export default Home;