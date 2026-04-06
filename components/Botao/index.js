import React, { Component } from "react";
import { StyleSheet, TouchableOpacity, Text, View } from "react-native";

export default class Botao extends Component {
  state = {
    ativo: false,
  };

  handlePress = () => {
    this.setState({ ativo: !this.state.ativo });
  };

  render() {
    const { titulo, tipo, navigation, redireciona } = this.props;
    const { ativo } = this.state;

    const alinhamentoView =
      tipo === "criar"
        ? styles.viewCenter
        : tipo !== "login" && tipo !== "entrar"
        ? styles.viewRight
        : null;

    return (
      <View style={[styles.view, alinhamentoView]}>
        <TouchableOpacity
          style={[styles[tipo], ativo && styles.selecionado]}
          onPress={() => {
            if (this.props.disabled) return;
            if (this.props.onPress) {
              this.props.onPress();
            }

            if (redireciona) navigation.navigate(redireciona);


            this.handlePress();
          }}
        >
          <Text
            style={[
              styles.text,
              tipo !== "login" && tipo !== "entrar" ? styles.textRight : null,
              ativo && styles.textSelecionado,
            ]}
          >
            {titulo}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  view: {
    flexDirection: "row",
    alignItems: "center",
    marginBlock: 5,
    width: "100%",
  },

  text: {
    fontFamily: "Bowlby",
    fontSize: 22,
    textAlign: "center",
  },

  viewRight: {
    justifyContent: "flex-end",
  },

  viewCenter: {
    justifyContent: "center",
  },

  textRight: {
    color: "#fff",
  },

  login: {
    backgroundColor: "#5B94F5",
    color: "#1E2633",
    paddingBlock: 10,
    minWidth: "70%",
    borderBottomRightRadius: 60,
    justifyContent: "center",
  },

  criar: {
    backgroundColor: "#6D8FCA",
    paddingBlock: 10,
    minWidth: "70%",
    borderTopLeftRadius: 60,
    borderBottomRightRadius: 60,
    justifyContent: "center",
  },

  entrar: {
    backgroundColor: "#5B94F5",
    paddingBlock: 10,
    minWidth: "70%",
    borderTopRightRadius: 60,
    justifyContent: "center",
  },

  criarConta: {
    color: "#fff",
    backgroundColor: "#39404B",
    paddingBlock: 10,
    minWidth: "70%",
    borderBottomLeftRadius: 60,
    justifyContent: "center",
  },

  selecionado: {
    backgroundColor: "#1E2633",
  },

  textSelecionado: {
    color: "#5B94F5",
  },
});
