import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

function WelcomeScreen({ navigation }) {
    return (
        <LinearGradient
            colors={['#89CFF0', '#FF6B9E', '#9966CC']}
            start={{ x: 1, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.fundo}>

            <View style={styles.container}>
                <Text style={styles.titulo}>Bem-vindo ao ZenHabit</Text>
                <Text style={styles.texto}>O futuro se constrói hoje. Cada hábito é um investimento no seu sucesso.</Text>
                <TouchableOpacity
                    style={styles.botaoCriarConta} onPress={() => navigation.navigate("Cadastrar")}>
                    <Text style={styles.textoBotao}>Criar conta</Text>
                </TouchableOpacity>

                <View style={styles.containerLinha}>
                    <Text style={styles.texto}>Já tem uma conta?</Text>
                    <TouchableOpacity onPress={() => navigation.navigate("Login")}>
                        <Text style={styles.textoLink}> Entrar</Text>
                    </TouchableOpacity>
                </View>


            </View>

        </LinearGradient>

    );
}

const styles = StyleSheet.create({
    fundo: {
        flex: 1,
    },
    containerLinha:{
        width:"100%",
       // backgroundColor: "#ff3697",
        height:"7%",
        flexDirection:"row",
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        height: "50%",
        // backgroundColor: "#ff3697",
        alignItems: "center",
        justifyContent: "center",
        // paddingHorizontal: 20,
    },
    titulo: {
        fontSize: 34,
        // fontWeight: "bold",
       color: "#FFF9F9",
        textAlign: "center",
        marginBottom: 5,
        fontFamily: 'DancingScript-VariableFont_wght',
    },
    texto: {
        fontSize: 17,
        color: "#FFF9F9",
        textAlign: "center",
        //marginVertical: 10,
    },
    textoLink: {
        fontSize: 17,
        color: "#FFF9F9",
        textAlign: "center",
        fontWeight: "bold",
        //marginVertical: 10,
    },
    textoBotao: {
        fontSize: 18,
        color: "#282828",
        fontWeight: "bold",
    },
    botaoCriarConta: {
        backgroundColor: "#FFF9F9",
        borderRadius: 30,
        height: 55,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        width: '90%',
        overflow: 'visible',
        marginBottom: 10,
    },
});

export default WelcomeScreen;