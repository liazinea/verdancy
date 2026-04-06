import * as ImagePicker from "expo-image-picker";
import { getDatabase } from "../../db/database";
import {
  StyleSheet,
  ScrollView,
  Image,
  ImageBackground,
  View,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import Botao from "../../components/Botao";
import React, { useEffect, useState } from "react";
import Label from "../../components/Label";
import Input from "../../components/Input";
import { gerarHash } from "../../utils/hash";
import Logo from "../../components/Logo";
import Titulo from "../../components/Titulo";

export default function CriarContaImagem({ route, navigation }) {
  const { username, email, password, usuario } = route.params;

  const [db, setDb] = useState(null);
  const [iconUri, setIconUri] = useState(usuario?.icon_uri || null);
  const [headerUri, setHeaderUri] = useState(usuario?.header_uri || null);
  const [bio, setBio] = useState(usuario?.bio || "");

  useEffect(() => {
    getDatabase()
      .then(setDb)
      .catch((err) => console.error("Erro ao inicializar DB:", err));
  }, []);

  async function pickImage(setState) {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Atenção", "Você precisa permitir o acesso às imagens.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setState(result.assets[0].uri);
    }
  }

  async function salvar() {
    if (!db) {
      Alert.alert(
        "Atenção",
        "Banco ainda não inicializado. Aguarde alguns segundos."
      );
      return;
    }
  
    try {
      const senhaHash = password ? await gerarHash(password) : usuario?.password;
      if (!senhaHash) {
        Alert.alert("Erro", "Senha inválida.");
        return;
      }
  
      const icon = iconUri || "";
      const header = headerUri || "";
  
      if (usuario && usuario.id) {
        await db.runAsync(
          `UPDATE users SET username=?, email=?, password=?, icon_uri=?, header_uri=?, bio=? WHERE id=?`,
          [username, email, senhaHash, icon, header, bio, usuario.id]
        );
  
        const atualizado = await db.getFirstAsync(
          "SELECT * FROM users WHERE id=?",
          [usuario.id]
        );
  
        navigation.reset({
          index: 0,
          routes: [{ name: "AcessarConta" }],
        });
        
      } else {
        await db.runAsync(
          `INSERT INTO users (username, email, password, icon_uri, header_uri, bio) VALUES (?, ?, ?, ?, ?, ?)`,
          [username, email, senhaHash, icon, header, bio]
        );
  
        const novoUser = await db.getFirstAsync("SELECT * FROM users WHERE email=?", [email]);
  
        navigation.reset({
          index: 0,
          routes: [{ name: "Perfil", params: { usuario: novoUser } }],
        });
      }
    } catch (err) {
      console.error("Erro ao salvar:", err);
      Alert.alert("Erro", "Falha ao salvar: " + (err.message || err));
    }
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

            <View style={styles.centraliza}>
              <View style={styles.inputWrapper}>
                <Label titulo="Biografi" letra="a" />
                <Input
                  value={bio}
                  onChangeText={setBio}
                  borda="cima"
                  style={styles.input}
                  tipo="biografia"
                />
              </View>
            </View>

            <View>
              <Botao
                titulo="Foto de perfil"
                tipo="criar"
                onPress={() => pickImage(setIconUri)}
              />
              <View style={styles.centraliza}>
                {iconUri ? (
                  <Image source={{ uri: iconUri }} style={styles.preview} />
                ) : (
                  <View style={styles.preview} />
                )}
              </View>

              <Botao
                titulo="Foto de capa"
                tipo="criar"
                onPress={() => pickImage(setHeaderUri)}
              />
              <View style={styles.centraliza}>
                {headerUri ? (
                  <Image
                    source={{ uri: headerUri }}
                    style={styles.previewHeader}
                  />
                ) : (
                  <View style={styles.previewHeader} />
                )}
              </View>

              <Botao
                titulo={usuario ? "Salvar alterações" : "Criar conta"}
                tipo="criar"
                disabled={!db}
                onPress={salvar}
              />
            </View>
          </ImageBackground>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 30, backgroundColor: "#1E2633" },
  preview: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginVertical: 10,
    backgroundColor: "#ffffff20",
  },
  previewHeader: {
    width: "80%",
    height: 120,
    borderRadius: 10,
    marginVertical: 10,
    backgroundColor: "#ffffff20",
  },
  image: { flex: 1, paddingBottom: 40 },
  inputs: { gap: 25, marginBottom: 40 },
  logo: { padding: 20 },
  titulo: { marginBottom: 25 },
  centraliza: { alignItems: "center" },
  imagemGrande: { width: "100%", height: 220, marginBottom: 20 },
  icon: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -50 }],
    width: 100,
    height: 100,
    top: 20,
    borderRadius: 75,
  },
  inputWrapper: {
    width: "80%",
    maxWidth: 480,
    alignItems: "center",
    marginVertical: 8,
  },
  input: { width: "100%" },
});
