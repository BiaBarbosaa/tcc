import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { TouchableOpacity, View, Image, StyleSheet, Image } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import Home from "../screens/Home";
import Historico from "../screens/Historico";
import AdicionarHabito from "../screens/AdicionarHabito";
import Perfil from "../screens/Perfil";
import EditarHabito from "../screens/EditarHabito";

const Tab = createBottomTabNavigator();

export default function Rotas() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: "#6C63FF",
        tabBarInactiveTintColor: "#999",
        tabBarStyle: {
          position: "absolute",
          height: 70,
          paddingBottom: 10,
          paddingTop: 10,
          backgroundColor: "#fff",
          borderTopWidth: 1,
          borderTopColor: "#f0f0f0",
          // Isso cria o "buraco" pro botão flutuante
          paddingHorizontal: 20,
        },
      }}
    >
      {/* Home */}
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={28}
              color={focused ? "#6C63FF" : "#999"}
            />
          ),
        }}
      />

      {/* Histórico */}
      <Tab.Screen
        name="Historico"
        component={Historico}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "time" : "time-outline"}
              size={28}
              color={focused ? "#6C63FF" : "#999"}
            />
          ),
        }}
      />

      {/* Botão Central Flutuante */}
      <Tab.Screen
        name="AdicionarHabito"
        component={AdicionarHabito}
        options={{
          tabBarButton: () => (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.floatingButton}
              onPress={() => {
                // já vai navegar automaticamente porque é uma screen válida
              }}
            >
              <View style={styles.floatingButtonInner}>
                <Image
                  source={require("../../res/img/botaoAdicionar.png")}
                  style={{ width: 34, height: 34 }}
                  resizeMode="contain"
                />
              </View>
            </TouchableOpacity>
          ),
        }}
      />

      {/* Perfil */}
      <Tab.Screen
        name="Perfil"
        component={Perfil}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name={focused ? "person-circle" : "person-circle-outline"}
              size={32}
              color={focused ? "#6C63FF" : "#999"}
            />
          ),
        }}
      />

      {/* Tela escondida de edição */}
      <Tab.Screen
        name="EditarHabito"
        component={EditarHabito}
        options={{ tabBarButton: () => null }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    width: 70,
    height: 70,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -80, // sobe o botão acima da barra
  },
  floatingButtonInner: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#6C63FF",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 10,
  },
});