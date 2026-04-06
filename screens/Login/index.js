import React from "react";
import {
  View,
  ImageBackground,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from "react-native";
import Logo from "../../components/Logo";
import Titulo from "../../components/Titulo";
import Botao from "../../components/Botao";
import { resetDatabase } from "../../db/database";

export default function Login({ navigation }) {
  async function handleReset() {
    Alert.alert(
      "Resetar banco",
      "Tem certeza que deseja apagar todos os dados?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Apagar",
          style: "destructive",
          onPress: async () => {
            const ok = await resetDatabase();
            if (ok) {
              Alert.alert("Feito!", "Banco de dados apagado com sucesso!");
            } else {
              Alert.alert("Erro", "Não foi possível apagar o banco.");
            }
          },
        },
      ]
    );
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={require("../../assets/images/landing-page.png")}
        resizeMode="cover"
        style={styles.image}
      >
        <View style={[styles.flex1, styles.logo]}>
          <Logo />
        </View>

        <View style={styles.flex2}>
          <Titulo titulo="Onde novas" subtitulo="ideias" tipo="h1" />
          <Titulo titulo="Criam" subtitulo="raízes" tipo="h1" />
        </View>

        <View style={styles.flex2}>
          <Botao
            titulo={"Login"}
            tipo={"login"}
            navigation={navigation}
            redireciona={"AcessarConta"}
          />
          <Botao
            titulo={"Criar conta"}
            tipo={"criarConta"}
            navigation={navigation}
            redireciona={"CriarContaInfo"}
          />

          {/* BOTÃO DE RESET DO BANCO */}
          <TouchableOpacity onPress={handleReset} style={styles.resetBtn}>
            <Text style={styles.resetText}>Resetar banco</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: "#1E2633",
  },
  flex1: { flex: 1 },
  logo: { padding: 20 },
  flex2: { flex: 2, justifyContent: "center" },

  image: {
    flex: 1,
    justifyContent: "center",
  },

  resetBtn: {
    marginTop: 30,
    padding: 10,
    borderRadius: 10,
  },
  resetText: {
    color: "#fff",
    textAlign: "center",
    opacity: 0.5,
  },
});
