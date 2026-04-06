import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Image,
  StyleSheet,
  Pressable,
  Text,
  TouchableOpacity,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useIsFocused } from "@react-navigation/native"; // ← AQUI
import { getDatabase } from "../../db/database";
import LabelTitulo from "../../components/LabelTitulo";
import Navbar from "../../components/Navbar";
import { useActionSheet } from "@expo/react-native-action-sheet";
import Botao from "../../components/Botao";

export default function Perfil({ route, navigation }) {
  const usuario = route?.params?.usuario;
  const isFocused = useIsFocused(); // ← AQUI
  const [db, setDb] = useState(null);
  const [imagens, setImagens] = useState([]);
  const { showActionSheetWithOptions } = useActionSheet();
  const [modalVisivel, setModalVisivel] = useState(false);

  useEffect(() => {
    async function init() {
      const database = await getDatabase();
      setDb(database);
      buscarImagens(database);
    }

    if (isFocused) {
      init();
    }
  }, [isFocused]);

  async function buscarImagens(database) {
    if (!database || !usuario) return;

    const result = await database.getAllAsync(
      "SELECT * FROM user_images WHERE user_id = ? ORDER BY id DESC",
      [usuario.id]
    );

    setImagens(result);
  }

  async function escolherImagem() {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      alert("Você precisa permitir o acesso às imagens.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      const base64 = "data:image/jpeg;base64," + result.assets[0].base64;
      salvarImagem(base64);
    }
  }

  function abrirMenu() {
    setModalVisivel(true);
  }

  function handleAdicionarImagem() {
    setModalVisivel(false);
    escolherImagem();
  }

  function handleEditarPerfil() {
    setModalVisivel(false);
    navigation.navigate("EditarContaInfo", { usuario });
  }

  async function salvarImagem(base64) {
    if (!db) return;

    await db.runAsync(
      "INSERT INTO user_images (user_id, image_uri) VALUES (?, ?)",
      [usuario.id, base64]
    );

    buscarImagens(db);
  }

  return (
    <View style={styles.container}>
      <Navbar />
      <ScrollView>
        <View style={styles.imagens}>
          <Image
            source={{ uri: usuario.header_uri }}
            style={styles.imagemGrande}
          />
          <Image source={{ uri: usuario.icon_uri }} style={styles.icon} />
          <View style={styles.username}>
            <Text style={styles.texto}>{usuario.username}</Text>
          </View>
        </View>

        {/* BIO */}
        <View style={styles.containerBiografia}>
          <LabelTitulo titulo="Sobre" subtitulo="mim" />
          <View style={styles.biografia}>
            <Text style={styles.biografiaTexto}>{usuario.bio}</Text>
          </View>
        </View>

        {/* GALERIA */}
        <View style={styles.galeria}>
          <LabelTitulo titulo="Minhas" subtitulo="artes" />

          <View style={{ width: "90%" }}>
            {imagens.length === 0 && (
              <View style={styles.semArtesContainer}>
                <Text style={styles.semArtesTexto}>
                  Ainda não existem artes, clique no botão + para adicionar.
                </Text>
              </View>
            )}

            {imagens[0] && (
              <Image
                source={{ uri: imagens[0].image_uri }}
                style={styles.imgFull}
              />
            )}

            <View style={styles.row}>
              {imagens[1] && (
                <Image
                  source={{ uri: imagens[1].image_uri }}
                  style={styles.imgHalf}
                />
              )}

              {imagens[2] && (
                <Image
                  source={{ uri: imagens[2].image_uri }}
                  style={styles.imgHalf}
                />
              )}
            </View>
          </View>
        </View>

        <View style={styles.botao}>
          {imagens.length > 3 && (
            <Botao
              titulo="Ver mais"
              tipo="criar"
              onPress={() => navigation.navigate("Home", { usuario })}
            />
          )}
        </View>
      </ScrollView>

      <Pressable style={styles.botaoFlutuante} onPress={abrirMenu}>
        <Text style={{ color: "#fff", fontSize: 25 }}>+</Text>
      </Pressable>
      {modalVisivel && (
        <View style={styles.modalFundo}>
          <View style={styles.modalCaixa}>
            <TouchableOpacity
              style={styles.modalItem}
              onPress={handleAdicionarImagem}
            >
              <Text style={styles.modalTexto}>Adicionar Imagem</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.modalItem}
              onPress={handleEditarPerfil}
            >
              <Text style={styles.modalTexto}>Editar Informações</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.modalItem,
                { borderTopWidth: 1, borderColor: "#333" },
              ]}
              onPress={() => setModalVisivel(false)}
            >
              <Text style={[styles.modalTexto, { color: "#FF6B6B" }]}>
                Cancelar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: "#1E2633",
  },

  imagens: {
    position: "relative",
  },

  texto: {
    backgroundColor: "#1E1E1E",
    color: "#5B94F5",
    fontSize: 15,
    fontFamily: "Bowlby",
    paddingInline: 35,
    paddingBlock: 10,
    borderTopLeftRadius: 50,
    borderBottomRightRadius: 50,
  },

  imagemGrande: {
    width: "100%",
    height: 220,
    marginBottom: 20,
  },

  icon: {
    position: "absolute",
    left: "50%",
    transform: [{ translateX: -50 }],
    width: 100,
    height: 100,
    top: 20,
    borderRadius: 75,
  },

  username: {
    position: "absolute",
    top: 140,
    left: 0,
    right: 0,
    alignItems: "center",
  },

  containerBiografia: {
    width: "90%",
    marginHorizontal: "auto",
  },

  biografia: {
    marginTop: 20,
    backgroundColor: "#1B212B",
    borderTopRightRadius: 60,
    borderBottomLeftRadius: 60,
  },

  biografiaTexto: {
    paddingLeft: 30,
    paddingRight: 30,
    paddingBottom: 15,
    paddingTop: 8,
    fontFamily: "Darker",
    fontSize: 20,
    color: "#fff",
  },

  galeria: {
    alignItems: "center",
    marginTop: 30,
  },

  botaoFlutuante: {
    position: "absolute",
    bottom: 25,
    right: 25,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#6D8FCA",
    justifyContent: "center",
    alignItems: "center",
    elevation: 7,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  imgFull: {
    marginTop: 20,
    width: "100%",
    height: 200,
    marginBottom: 10,
  },

  imgHalf: {
    width: "48%",
    height: 150,
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 10,
  },
  botao: {
    marginBottom: 60,
    marginTop: 20,
  },
  semArtesContainer: {
    width: "100%",
    padding: 20,
    backgroundColor: "#1B212B",
    borderRadius: 20,
    marginTop: 20,
  },

  semArtesTexto: {
    color: "#fff",
    fontFamily: "Darker",
    fontSize: 16,
    textAlign: "center",
  },
  modalFundo: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalCaixa: {
    width: "80%",
    backgroundColor: "#1B212B",
    borderRadius: 25,
    paddingVertical: 10,
    overflow: "hidden",
    elevation: 10,
  },

  modalItem: {
    paddingVertical: 18,
    paddingHorizontal: 20,
  },

  modalTexto: {
    color: "#fff",
    fontFamily: "Darker",
    fontSize: 18,
  },
});
