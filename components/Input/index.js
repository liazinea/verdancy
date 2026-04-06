import React, { Component } from "react";
import { StyleSheet, TextInput, View } from "react-native";

export default class Input extends Component {
  state = {
    focado: false,
    valor: "",
  };

  componentDidMount() {
    if (this.props.valor) {
      this.setState({ valor: this.props.valor });
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.valor !== this.props.valor) {
      this.setState({ valor: this.props.valor || "" });
    }
  }

  handleChange = (text) => {
    this.setState({ valor: text });

    if (this.props.onChangeText) {
      this.props.onChangeText(text);
    }
  };

  render() {
    const { tipo, senha, desabilitado } = this.props;
    const { focado, valor } = this.state;

    const fundoAtivo = focado || valor.length > 0;

    const isBio = tipo === "biografia";

    return (
      <View
        style={[
          styles.container,
          tipo === "baixo"
            ? styles.direita
            : tipo === "cima"
            ? styles.esquerda
            : null,
        ]}
      >
        <TextInput
          style={[
            styles.input,
            tipo === "cima"
              ? styles.bordaCima
              : tipo === "baixo"
              ? styles.bordaBaixo
              : styles.biografia,

            isBio && styles.textArea,

            fundoAtivo && styles.fundoAtivo,
            desabilitado && styles.inputDesabilitado,
          ]}
          value={valor}
          onFocus={() => !desabilitado && this.setState({ focado: true })}
          onBlur={() => !desabilitado && this.setState({ focado: false })}
          onChangeText={this.handleChange}
          secureTextEntry={senha === true && !isBio}
          editable={!desabilitado}
          placeholder={desabilitado ? "" : this.props.placeholder}
          placeholderTextColor="#1E2633"
          // 🔥 torna o input um TEXTAREA real
          multiline={isBio}
          textAlignVertical={isBio ? "top" : "center"}
          numberOfLines={isBio ? 5 : 1}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },

  direita: {
    justifyContent: "flex-end",
  },
  esquerda: {
    justifyContent: "flex-start",
  },

  input: {
    backgroundColor: "#D9D9D9",
    color: "#1E2633",
    paddingLeft: 30,
    paddingRight: 30,
    fontFamily: "Bowlby",
    fontSize: 15,
  },

  fundoAtivo: {
    backgroundColor: "#5B94F5",
  },

  bordaCima: {
    width: "60%",
    borderTopRightRadius: 60,
  },

  bordaBaixo: {
    width: "60%",
    borderBottomLeftRadius: 60,
  },

  inputDesabilitado: {
    backgroundColor: "#1E1E1E",
  },
  biografia: {
    borderTopRightRadius: 50,
    borderBottomLeftRadius: 50,
    width: "100%",
  },

  // 🔥 estilo extra para textarea
  textArea: {
    height: 120,
    paddingTop: 20, // texto começa lá em cima
    paddingBottom: 20,
    lineHeight: 22,
  },
});
