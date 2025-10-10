import React, { useState, useRef, useMemo } from "react";
import { StyleSheet, Dimensions, TouchableWithoutFeedback, SafeAreaView, View, Text, TouchableOpacity,} from 'react-native';
import moment from 'moment';
import Swiper from 'react-native-swiper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const { width } = Dimensions.get('window');

function Home({ navigation }) {
    const swiper = useRef(null);
    const contentSwiper = useRef(null);
    const [week, setWeek] = useState(0);
    const [value, setValue] = useState(new Date());

    /**
     * Create an array of weekdays for previous, current, and next weeks.
     */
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

    /**
     * Create an array of days for yesterday, today, and tomorrow.
     */
    const days = useMemo(() => {
        return [
            moment(value).subtract(1, 'day').toDate(),
            value,
            moment(value).add(1, 'day').toDate(),
        ];
    }, [value]);

    // Função para verificar se é hoje
    const isToday = (date) => {
        const today = new Date();
        return date.toDateString() === today.toDateString();
    };

    // Função para formatar a data do header
    const getHeaderDate = () => {
        if (isToday(value)) {
            return {
                main: 'Hoje',
                sub: value.toLocaleDateString('pt-BR', {
                    day: 'numeric',
                    month: 'long'
                })
            };
        }
        
        return {
            main: value.toLocaleDateString('pt-BR', {
                weekday: 'short',
                day: 'numeric',
                month: 'long'
            }),
            sub: null
        };
    };

    const handleWeekChange = (ind) => {
        if (ind === 1) {
            return;
        }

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
        if (ind === 1) {
            return;
        }

        setTimeout(() => {
            const nextValue = moment(value).add(ind - 1, 'days');

            // Adjust week picker if needed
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

    const handleButtonPress = () => {
        console.log('Botão pressionado');
        // Adicione aqui a navegação ou ação desejada
        // navigation.navigate('DetalhesHistorico');
    };

    const headerDate = getHeaderDate();

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={[styles.dateHeader, isToday(value) && styles.todayHeader]}>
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
                        onIndexChanged={handleWeekChange}>
                        {weeks.map((dates, index) => (
                            <View style={styles.itemRow} key={index}>
                                {dates.map((item, dateIndex) => {
                                    const isActive =
                                        value.toDateString() === item.date.toDateString();
                                    return (
                                        <TouchableWithoutFeedback
                                            key={dateIndex}
                                            onPress={() => handleDatePress(item.date)}>
                                            <View
                                                style={[
                                                    styles.item,
                                                    isActive && styles.itemActive,
                                                ]}>
                                                <Text
                                                    style={[
                                                        styles.itemWeekday,
                                                        isActive && styles.itemWeekdayActive,
                                                    ]}>
                                                    {item.weekday}
                                                </Text>
                                                <Text
                                                    style={[
                                                        styles.itemDate,
                                                        isActive && styles.itemDateActive,
                                                    ]}>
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
                    onIndexChanged={handleDayChange}>
                    {days.map((day, index) => {
                        return (
                            <View key={index} style={styles.dayContainer}>
                                <View style={styles.placeholder}>
                                    <View style={styles.placeholderInset}>
                                        <Text style={styles.placeholderText}>
                                            Dados do histórico para {day.toLocaleDateString('pt-BR')}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        );
                    })}
                </Swiper>

                <View style={styles.footer}>
                    <TouchableOpacity onPress={handleButtonPress}>
                        <View style={styles.btn}>
                            <MaterialCommunityIcons
                                color="#fff"
                                name="history"
                                size={22}
                                style={styles.btnIcon} />
                            <Text style={styles.btnText}>Ver Detalhes</Text>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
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
        backgroundColor: '#34ff30',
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
        backgroundColor: '#f5df6f',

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
    /** Item */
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
        backgroundColor: '#4ccfff',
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
});

export default Home;
