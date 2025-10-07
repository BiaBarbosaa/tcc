import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/Ionicons";
import Home from "../screens/Home";
import AdicionarHabito from "../screens/AdicionarHabito";
import Perfil from "../screens/Perfil";
import Historico from "../screens/Historico";

const Tab = createBottomTabNavigator();

export default function Rotas() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ size, color }) => {
          let icone_nome;
          if (route.name === "Home") {
            icone_nome = "home";
          } else if (route.name === "AdicionarHabito") {
            icone_nome = "add-circle";
          } else if (route.name === "Perfil") {
            icone_nome = "person"; 
          } else if (route.name === "Historico") {
            icone_nome = "time"; 
          }
          
          return <Icon name={icone_nome} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#000000",
        tabBarInactiveTintColor: "#000000",
        tabBarStyle: {
          backgroundColor: "#ffffff",
        },
      })}
    >
      <Tab.Screen 
        name="Home" 
        component={Home}
        options={{ tabBarLabel: "Início" }}
      />
      <Tab.Screen 
         name="AdicionarHabito" 
        component={AdicionarHabito}
        options={{ tabBarLabel: "Adicionar" }}
      />
      <Tab.Screen 
        name="Perfil" 
        component={Perfil} 
        options={{ tabBarLabel: "Perfil" }}
      />
      <Tab.Screen 
        name="Historico" 
        component={Historico} 
        options={{ tabBarLabel: "Histórico" }}
      />
    </Tab.Navigator>
  );
}
