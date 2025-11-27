import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@react-native-vector-icons/ionicons";
import { Image } from "react-native";

import Home from "../screens/Home";
import AdicionarHabito from "../screens/AdicionarHabito";
import Perfil from "../screens/Perfil";
import EditarHabito from "../screens/EditarHabito";

const Tab = createBottomTabNavigator();

export default function Rotas() {
return (
<Tab.Navigator
screenOptions={({ route }) => ({
headerShown: false,
tabBarShowLabel: false,

tabBarIconStyle: {
justifyContent: "center",
alignItems: "center",
},

tabBarIcon: ({ size, color }) => {
if (route.name === "AdicionarHabito") {
return (
<Image
source={require("../../res/img/botaoAdicionar.png")}
style={{ width: 40, height: 40, resizeMode: "contain" }}
/>
);
}

let icone_nome;
if (route.name === "Home") {
icone_nome = "home-outline";
} else if (route.name === "Historico") {
icone_nome = "film-outline";
} else if (route.name === "Perfil") {
icone_nome = "person-circle-outline";
}

return <Ionicons name={icone_nome} size={size} color={color} />;
},

tabBarActiveTintColor: "#000000",
tabBarInactiveTintColor: "#000000",

tabBarStyle: {
backgroundColor: "#ffffff",
},
})}
>
<Tab.Screen name="Home" component={Home} />
<Tab.Screen name="AdicionarHabito" component={AdicionarHabito} />
<Tab.Screen name="Perfil" component={Perfil} />

<Tab.Screen
name="EditarHabito"
component={EditarHabito}
options={{
tabBarButton: () => null,
tabBarVisible: false,
}}
/>
</Tab.Navigator>
);
}