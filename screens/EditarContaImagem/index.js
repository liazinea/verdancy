import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ImageBackground,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from "react-native";
import Logo from "../../components/Logo";
import Titulo from "../../components/Titulo";
import Label from "../../components/Label";
import Input from "../../components/Input";
import Botao from "../../components/Botao";
import { getDatabase } from "../../db/database";
import { gerarHash } from "../../utils/hash";
import * as ImagePicker from "expo-image-picker";

export default function EditarContaImagem({ route, navigation }) {
  const { usuario, username, email, password } = route.params;

  const [db, setDb] = useState(null);
  const [bio, setBio] = useState(usuario.bio || "");
  const [iconUri, setIconUri] = useState(usuario.icon_uri || "");
  const [headerUri, setHeaderUri] = useState(usuario.header_uri || "");

  useEffect(() => {
    getDatabase()
      .then(setDb)
      .catch((err) => console.error("Erro ao inicializar DB:", err));
  }, []);

  // Função para escolher imagem da galeria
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
    if (!result.canceled) setState(result.assets[0].uri);
  }

  // Função para salvar alterações
  async function salvarAlteracoes() {
    if (!db) {
      Alert.alert(
        "Atenção",
        "Banco ainda não inicializado. Aguarde alguns segundos."
      );
      return;
    }

    try {
      const senhaHash = password
        ? await gerarHash(password)
        : usuario.password || "";

      const icon = iconUri || "";
      const header = headerUri || "";

      await db.runAsync(
        `UPDATE users SET username=?, email=?, password=?, icon_uri=?, header_uri=?, bio=? WHERE id=?`,
        [username, email, senhaHash, icon, header, bio, usuario.id]
      );

      const atualizado = await db.getFirstAsync(
        "SELECT * FROM users WHERE id=?",
        [usuario.id]
      );

      Alert.alert("Sucesso", "Conta atualizada!");
      navigation.reset({
        index: 0,
        routes: [{ name: "AcessarConta" }],
      });
      
    } catch (err) {
      console.error("Erro ao salvar alterações:", err);
      Alert.alert(
        "Erro",
        "Falha ao atualizar conta: " + (err.message || err)
      );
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
              <Titulo titulo="Editar" subtitulo="conta" tipo="h1" />
            </View>

            <View style={styles.centraliza}>
              <View style={styles.inputWrapper}>
                <Label titulo="Biografia" />
                <Input
                  value={bio}
                  onChangeText={setBio}
                  tipo="biografia"
                  style={styles.input}
                />
              </View>
            </View>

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
              titulo="Salvar"
              tipo="criar"
              disabled={!db}
              onPress={salvarAlteracoes}
            />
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
  centraliza: { alignItems: "center" },
  inputWrapper: {
    width: "80%",
    maxWidth: 480,
    marginVertical: 8,
    alignItems: "center",
  },
  input: { width: "100%" },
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
});
