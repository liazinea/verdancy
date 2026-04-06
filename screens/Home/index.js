import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  Image,
  StyleSheet,
  Pressable,
  Text,
  Modal,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { getDatabase } from "../../db/database";
import LabelTitulo from "../../components/LabelTitulo";
import Navbar from "../../components/Navbar";

export default function Home({ route }) {
  const usuario = route?.params?.usuario;
  const [db, setDb] = useState(null);
  const [imagens, setImagens] = useState([]);

  const [imagemSelecionada, setImagemSelecionada] = useState(null);

  useEffect(() => {
    async function init() {
      const database = await getDatabase();
      setDb(database);
      buscarImagens(database);
    }
    init();
  }, []);

  // Buscar imagens do usuário
  async function buscarImagens(database) {
    if (!database || !usuario) return;

    const result = await database.getAllAsync(
      "SELECT * FROM user_images WHERE user_id = ? ORDER BY id DESC",
      [usuario.id]
    );

    setImagens(result);
  }

  // Escolher imagem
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

  // Salvar imagem
  async function salvarImagem(base64) {
    if (!db) return;

    await db.runAsync(
      "INSERT INTO user_images (user_id, image_uri) VALUES (?, ?)",
      [usuario.id, base64]
    );

    buscarImagens(db);
  }

  // Excluir imagem
  async function excluirImagem(id) {
    if (!db) return;

    await db.runAsync("DELETE FROM user_images WHERE id = ?", [id]);

    setImagemSelecionada(null);
    buscarImagens(db);
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#1E2633" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Navbar />

        <View style={styles.titulo}>
          <LabelTitulo titulo={"Explorar"} subtitulo={"   galeria   "} />
        </View>

        {/* LISTA DE IMAGENS - UMA EMBAIXO DA OUTRA */}
        {imagens.map((img) => (
          <Pressable key={img.id} onPress={() => setImagemSelecionada(img)}>
            <Image
              source={{ uri: img.image_uri }}
              style={styles.imagemGrande}
            />
          </Pressable>
        ))}
      </ScrollView>

      {/* BOTÃO ADICIONAR */}
      <Pressable style={styles.botaoFlutuante} onPress={escolherImagem}>
        <Text style={styles.iconeMais}>+</Text>
      </Pressable>

      {/* MODAL DE IMAGEM */}
      <Modal visible={!!imagemSelecionada} transparent animationType="fade">
        <View style={styles.modalBg}>
          <View style={styles.modalArea}>
            {imagemSelecionada && (
              <Image
                source={{ uri: imagemSelecionada.image_uri }}
                style={styles.modalImagem}
              />
            )}

            <Pressable
              style={styles.botaoExcluir}
              onPress={() => excluirImagem(imagemSelecionada.id)}
            >
              <Text style={{ color: "#fff", fontSize: 18 }}>Excluir</Text>
            </Pressable>

            <Pressable
              style={styles.botaoFechar}
              onPress={() => setImagemSelecionada(null)}
            >
              <Text style={{ color: "#fff", fontSize: 16 }}>Fechar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 120,
  },

  titulo: { marginBottom: 40, alignItems: "center" },

  imagemGrande: {
    width: "100%",
    height: 280,
    borderRadius: 14,
    marginBottom: 20,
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
  },

  iconeMais: {
    fontSize: 38,
    color: "#fff",
    marginTop: -3,
  },

  modalBg: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalArea: {
    width: "100%",
    backgroundColor: "#2A313D",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
  },

  modalImagem: {
    width: "100%",
    height: 400,
    borderRadius: 14,
    marginBottom: 20,
  },

  botaoExcluir: {
    backgroundColor: "#FF5555",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
    marginBottom: 15,
  },

  botaoFechar: {
    backgroundColor: "#6D8FCA",
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
});
