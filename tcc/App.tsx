import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import Cadastrar from "./src/screens/Cadastrar";
import Login from "./src/screens/Login";
import RedefinirSenha from "./src/screens/RedefinirSenha";
import Home from "./src/screens/Home";
import AdicionarHabito from "./src/screens/AdicionarHabito";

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
        <Stack.Screen 
          name="Home" 
          component={Home} 
          options={{ headerShown: false }} 
        />
        <Stack.Screen 
          name="AdicionarHabito" 
          component={AdicionarHabito} 
          options={{ headerShown: false }} 
        />
      </Stack.Navigator>
      
    </NavigationContainer>
  );
}




export default App;
