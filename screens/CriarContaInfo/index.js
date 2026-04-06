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
import Logo from "../../components/Logo/index.js";
import Titulo from "../../components/Titulo/index.js";
import LabelTitulo from "../../components/LabelTitulo/index.js";
import Botao from "../../components/Botao/index.js";
import Input from "../../components/Input/index.js";
export default function CriarContaInfo({ navigation }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  function avancar() {
    if (!username || !email || !password || !confirmPassword) {
      Alert.alert("Erro", "Preencha todos os campos.");
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Erro", "Senhas não coincidem.");
      return;
    }
    navigation.navigate("CriarContaImagem", { username, email, password });
  }
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 80 : 0}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>
          <ImageBackground
            source={require("../../assets/images/criar-conta.png")}
            resizeMode="cover"
            style={styles.image}
          >
            <View style={styles.logo}>
              <Logo />
            </View>
            <View style={styles.titulo}>
              <Titulo titulo="Criar" subtitulo="conta" tipo="h1" />
            </View>
            <View style={styles.inputs}>
              <View>
                <View style={styles.labelEsquerda}>
                  <LabelTitulo titulo="Nome de" subtitulo="usuário" />
                </View>
                <Input
                  value={username}
                  onChangeText={setUsername}
                  tipo="cima"
                />
              </View>
              <View>
                <View style={styles.labelEsquerda}>
                  <LabelTitulo titulo="Inserir" subtitulo="e-mail" />
                </View>
                <Input value={email} onChangeText={setEmail} tipo="cima" />
              </View>
              <View>
                <View style={styles.labelDireita}>
                  <LabelTitulo titulo="Definir" subtitulo="senha" alinha />
                </View>
                <Input
                  senha
                  value={password}
                  onChangeText={setPassword}
                  tipo="baixo"
                />
              </View>
              <View>
                <View style={styles.labelDireita}>
                  <LabelTitulo titulo="Confirmar" subtitulo="senha" alinha />
                </View>
                <Input
                  senha
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  tipo="baixo"
                />
              </View>
            </View>
            <View style={styles.botao}>
              <Botao titulo="Avançar" tipo="criar" onPress={avancar} />
            </View>
          </ImageBackground>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 30, backgroundColor: "#1E2633" },
  image: { flex: 1, paddingBottom: 40 },
  logo: { padding: 20 },
  titulo: { marginBottom: 25 },
  inputs: { gap: 25, marginBottom: 40 },
  botao: { marginTop: 10, marginBottom: 40 },
  labelEsquerda: { paddingLeft: 10 },
  labelDireita: { paddingRight: 10 },
});
