import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import Logo from "../../components/Logo";
import Titulo from "../../components/Titulo";
import Botao from "../../components/Botao";
import Label from "../../components/Label";
import Input from "../../components/Input";
import { getDatabase } from "../../db/database";
import { gerarHash } from "../../utils/hash";

export default function AcessarConta({ navigation }) {
  const [db, setDb] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    getDatabase()
      .then(setDb)
      .catch((err) => console.log("Erro DB:", err));
  }, []);

  async function login() {
    const user = await db.getFirstAsync(
      "SELECT * FROM users WHERE username = ?",
      [username]
    );
    
    if (!user) {
      Alert.alert("Erro", "Usuário não encontrado!");
      return;
    }
    
    const senhaHash = await gerarHash(password);
    
    if (user.password !== senhaHash) {
      Alert.alert("Erro", "Senha incorreta!");
      return;
    }
    
    // Agora envia TUDO
    navigation.navigate("Perfil", { usuario: user });
    
    
    // navigation.navigate("Home", {
    //   usuario: {
    //     id: novoUser.id,
    //     username: novoUser.username,
    //     email: novoUser.email,
    //   },
    // });
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.container}>
          <ImageBackground
            source={require("../../assets/images/tela-de-login.png")}
            resizeMode="cover"
            style={styles.image}
          >
            <View style={[styles.flex1, styles.logo]}>
              <Logo />
            </View>

            <View style={styles.flex1}>
              <Titulo titulo="Acessar sua" subtitulo="conta" tipo="h1" />
            </View>

            <View style={[styles.flex1, styles.espacoInput]}>
              <View>
                <Label titulo="Usernam" letra="e" />
                <Input
                  tipo="cima"
                  value={username}
                  onChangeText={setUsername}
                />
              </View>

              <View>
                <Label titulo="Senh" letra="a" lado="direita" />
                <Input senha tipo='baixo' value={password} onChangeText={setPassword} />
              </View>
            </View>

            <View style={[styles.flex2, styles.centraliza]}>
              <Botao titulo="Entrar" tipo="entrar" onPress={login} />

              <Botao
                titulo="Criar conta"
                tipo="criarConta"
                navigation={navigation}
                redireciona="CriarContaInfo"
              />
            </View>
          </ImageBackground>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: "#1E2633",
  },
  logo: {
    paddingTop: 20,
    paddingLeft: 20,
  },
  flex1: { flex: 1 },
  flex2: { flex: 2 },
  centraliza: { justifyContent: "center" },
  image: { flex: 1 },
  espacoInput: {
    flexDirection: "column",
    justifyContent: "flex-start",
  },
});
