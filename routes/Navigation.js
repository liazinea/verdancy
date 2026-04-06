import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Login from "../screens/Login";
import AcessarConta from "../screens/AcessarConta";
import Home from "../screens/Home";
import Perfil from "../screens/Perfil";
import CriarContaInfo from "../screens/CriarContaInfo";
import CriarContaImagem from "../screens/CriarContaImagem";
import EditarContaInfo from "../screens/EditarContaInfo";
import EditarContaImagem from "../screens/EditarContaImagem";

const Stack = createStackNavigator();
export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="AcessarConta" component={AcessarConta} />
        <Stack.Screen name="CriarContaInfo" component={CriarContaInfo} />
        <Stack.Screen name="CriarContaImagem" component={CriarContaImagem} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="EditarContaInfo" component={EditarContaInfo} />
        <Stack.Screen name="EditarContaImagem" component={EditarContaImagem} />
        <Stack.Screen name="Perfil" component={Perfil} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}