import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Inicio from "./src/screens/Inicio";
import Cadastrar from "./src/screens/Cadastrar";
import Login from "./src/screens/Login";
import RedefinirSenha from "./src/screens/RedefinirSenha";
import Perfil from "./src/screens/Perfil";
import Historico from "./src/screens/Historico";
import Rotas from "./src/components/Rotas"; 
import Home from "./src/screens/Home";


const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen 
          name="Inicio" 
          component={Inicio} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Cadastrar" 
          component={Cadastrar} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Login" 
          component={Login} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="RedefinirSenha" 
          component={RedefinirSenha} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="Home" 
          component={Rotas} 
          options={{ headerShown: false }} 
        />
         <Stack.Screen 
          name="Perfil" 
          component={Perfil} 
          options={{ headerShown: false }} 
        />
         <Stack.Screen 
          name="Historico" 
          component={Historico} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;