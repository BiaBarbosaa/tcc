import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import Cadastrar from "./src/screens/Cadastrar";
import Login from "./src/screens/Login";
import RedefinirSenha from "./src/screens/RedefinirSenha";
import Perfil from "./src/screens/Perfil";
import Historico from "./src/screens/Historico";
import Home from "./src/screens/Home";
import Rotas from "./src/components/Rotas"; 


const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="WelcomeScreen">
        <Stack.Screen 
          name="WelcomeScreen" 
          component={WelcomeScreen} 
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
        {/* Substitua as telas individuais pelo Tab Navigator */}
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
