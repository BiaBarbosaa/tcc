import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, TouchableOpacity, Image, StyleSheet } from "react-native";
import Ionicons from "@react-native-vector-icons/ionicons";

import Home from "../screens/Home";
import AdicionarHabito from "../screens/AdicionarHabito";
import Perfil from "../screens/Perfil";
import EditarHabito from "../screens/EditarHabito";

const Tab = createBottomTabNavigator();

function CustomTabBar({ state, navigation }) {
  const routesOrder = ["Home", "AdicionarHabito", "Perfil"];

  return (
    <View style={styles.barraTab}>
  <View style={styles.grupoCentral}>
    {routesOrder.map((routeName, idx) => {
      const isFocused = state.routes[state.index].name === routeName;

      const onPress = () => {
        if (!isFocused) navigation.navigate(routeName);
      };

      if (routeName === "AdicionarHabito") {
        return (
          <TouchableOpacity
            key={routeName}
            onPress={onPress}
            activeOpacity={0.8}
            style={styles.botaoMeio}
          >
            <Image
              source={require("../../res/img/botaoAdicionar.png")}
              style={styles.imagemBotaoMeio}
            />
          </TouchableOpacity>
        );
      }

      let iconName = routeName === "Home" ? "home-outline" : "person-circle-outline";

      return (
        <TouchableOpacity
          key={routeName}
          onPress={onPress}
          activeOpacity={0.8}
          style={styles.botaoLateral}
        >
          <Ionicons name={iconName} size={25} color={isFocused ? "#000" : "#000"} />
        </TouchableOpacity>
      );
    })}
  </View>
</View>
  );
}

export default function Rotas() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="AdicionarHabito" component={AdicionarHabito} />
      <Tab.Screen name="Perfil" component={Perfil} />
      <Tab.Screen
        name="EditarHabito"
        component={EditarHabito}
        options={{ tabBarButton: () => null }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  barraTab: {
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#d9d9d9",
    paddingVertical: 8,
    height: 70,
  },
  grupoCentral: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  botaoLateral: {
    width: 90,
    alignItems: "center",
    justifyContent: "center",
  },
  botaoMeio: {
    width: 80,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 6,
  },

  imagemBotaoMeio: {
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
});