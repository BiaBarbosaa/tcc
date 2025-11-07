// Fontes: https://www.youtube.com/watch?v=zkNADBWGtBQ&list=PLWXwBPsA4Gx0XmaS6Zpc-kwpmRb1un7m8&index=9 // calendario
import React, { useState, useRef, useMemo, useEffect } from "react";
import { StyleSheet, Dimensions, TouchableWithoutFeedback, SafeAreaView, View, Text, TouchableOpacity, FlatList } from 'react-native';
import moment from 'moment';
import Swiper from 'react-native-swiper';
import axios from 'axios';
import AsyncStorage from "@react-native-async-storage/async-storage";


const { width } = Dimensions.get('window');

function Home({ navigation }) {

    //parte dos dias
    // Swipers da semana e um dos dias
    const swiper = useRef(null);
    const contentSwiper = useRef(null);

    // estados principais
    const [week, setWeek] = useState(0); // controla qual semana está sendo exibida
    const [value, setValue] = useState(new Date()); // data atual selecionada
    const [habitos, setHabitos] = useState([]); // lista de hábitos (vazia por enquanto, virá do backend)

    // cores usadas alternadamente nos hábitos
    // const cores = ['#FF6B9E', '#9966CC', '#89CFF0'];



    // cria uma estrutura de 3 semanas para permitir deslizar entre elas
    const weeks = useMemo(() => {
        const start = moment().add(week, 'weeks').startOf('week');

        return [-1, 0, 1].map(adj => {
            return Array.from({ length: 7 }).map((_, index) => {
                const date = moment(start).add(adj, 'week').add(index, 'day');
                return {
                    weekday: date.format('ddd'),
                    date: date.toDate(),
                };
            });
        });
    }, [week]);

    const days = useMemo(() => {
        return [
            moment(value).subtract(1, 'day').toDate(),
            value,
            moment(value).add(1, 'day').toDate(),
        ];
    }, [value]);

    // função que verifica se a data é o dia de hoje
    const isToday = (date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    // dps formata a data exibida no cabeçalho superior
    const getHeaderDate = () => {
        // mostra o dia e mês 
        const subDate = value.toLocaleDateString('pt-BR', {
            day: 'numeric',
            month: 'long'
        });

        // se for hoje, mostra "Hoje"
        if (isToday(value)) {
            return {
                main: 'Hoje',
                sub: subDate
            };
        }
        return {
            main: value.toLocaleDateString('pt-BR', {
                weekday: 'long',
            }),
            sub: subDate
        };
    };

    const handleWeekChange = (ind) => {
        if (ind === 1) return;

        const index = ind - 1;
        setValue(moment(value).add(index, 'week').toDate());

        setTimeout(() => {
            setWeek(week + index);
            if (swiper.current) {
                swiper.current.scrollTo(1, false);
            }
        }, 10);
    };

    const handleDayChange = (ind) => {
        if (ind === 1) return;

        setTimeout(() => {
            const nextValue = moment(value).add(ind - 1, 'days');
            if (moment(value).week() !== nextValue.week()) {
                setWeek(
                    moment(value).isBefore(nextValue) ? week + 1 : week - 1,
                );
            }
            setValue(nextValue.toDate());

            if (contentSwiper.current) {
                contentSwiper.current.scrollTo(1, false);
            }
        }, 10);
    };

    const handleDatePress = (date) => {
        setValue(date);
    };

    const headerDate = getHeaderDate();

    const carregarHabitos = async () => {
        try {
            const usuario_id = await AsyncStorage.getItem("id"); 
            if (!usuario_id) {
                console.log("Nenhum ID de usuário encontrado");
                return;
            }

            const response = await axios.get(`http://10.0.2.2:3002/habitos/${usuario_id}`); 
            const sortedData = response.data.sort((a, b) => a.id - b.id);
            setHabitos(sortedData);
        } catch (error) {
            console.error("Erro ao carregar hábitos:", error);
        }
    };

    useEffect(() => {
        carregarHabitos();
    }, []);
    const handleEditar = (id) => {
        navigation.navigate('EditarHabito', { id });
      };

    const renderHabito = ({ item }) => (
        <TouchableOpacity
            style={styles.receitaCard}
            activeOpacity={0.7}
            onPress={() => handleEditar(item.id)}

        >
            <View style={styles.receitaContent}>
                <View style={styles.receitaInfo}>
                    <Text style={styles.receitaNome}>
                        {item.titulo}
                    </Text>
                    <View style={styles.receitaDetalhes}>
                        <Text style={styles.receitaTempo}>Tempo de preparo: {item.frequencia}</Text>
                    </View>
                </View>

                <View style={styles.acoesBotoes}>
                    <TouchableOpacity
                        style={styles.botaoAcao}
                        onPress={() => handleEditar(item.id)}
                    >
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.botaoAcao}
                        onPress={() => handleExcluir(item.id, item.nome)}
                    >
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );



    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={[styles.dateHeader, styles.todayHeader]}>
                        {headerDate.main}
                    </Text>
                    {headerDate.sub && (
                        <Text style={styles.subDateHeader}>
                            {headerDate.sub}
                        </Text>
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
                                    const isActive = value.toDateString() === item.date.toDateString();
                                    return (
                                        <TouchableWithoutFeedback key={dateIndex} onPress={() => handleDatePress(item.date)}>
                                            <View style={[styles.item, isActive && styles.itemActive]}>
                                                <Text style={[styles.itemWeekday, isActive && styles.itemWeekdayActive]}>
                                                    {item.weekday}
                                                </Text>
                                                <Text style={[styles.itemDate, isActive && styles.itemDateActive]}>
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
                            {habitos.length === 0 ? (
                                <View style={styles.placeholder}>
                                    <View style={styles.placeholderInset}>
                                        <Text style={styles.placeholderText}>
                                            Nenhum hábito cadastrado ainda. Adicione um novo!
                                        </Text>
                                        <TouchableOpacity
                                            style={styles.btnAdd}
                                            onPress={() => navigation.navigate("AdicionarHabito")}
                                        >
                                            <Text style={styles.btnText}>+ Novo Hábito</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ) : (
                                <FlatList
                                    data={habitos}
                                    renderItem={renderHabito}
                                    keyExtractor={item => item.id.toString()}
                                    showsVerticalScrollIndicator={false}
                                />
                                // <FlatList
                                //     data={habitos}
                                //     keyExtractor={(item) => item.id.toString()}
                                //     renderItem={({ item, index }) => (
                                //         <View style={[styles.cardHabito, { backgroundColor: cores[index % cores.length] }]}>
                                //             <Text style={styles.textHabito}>{item.titulo}</Text>
                                //             <Text style={styles.freqHabito}>{item.frequencia}</Text>
                                //         </View>
                                //     )}
                                // />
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
        color: '#1E1E1E',
        textTransform: 'capitalize'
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
    placeholderText: {
        fontSize: 16,
        color: '#de1b1b',
        textAlign: 'center',
        marginBottom: 10
    },
    btnAdd: {
        backgroundColor: '#007aff',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 8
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
    todayHeader: {
        color: '#1E1E1E',
        fontWeight: 'bold',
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
    itemWeekdayActive: {
        color: '#fff',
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
        borderWidth: 4,
        borderColor: '#38f200',
        borderStyle: 'dashed',
        borderRadius: 9,
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    placeholderText: {
        fontSize: 16,
        color: '#de1b1b',
        textAlign: 'center',
    },
    /** Button */
    btn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 8,
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderWidth: 1,
        backgroundColor: '#007aff',
        borderColor: '#007aff',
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
    receitaCard: {
        backgroundColor: "#ff0682",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#EBEBEB',
        marginBottom: 12,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      },
      receitaContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
      },
      receitaInfo: {
        flex: 1,
      },
      receitaNome: {
        fontSize: 20,
        fontWeight: "semi-bold",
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
});

export default Home;