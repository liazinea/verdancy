import React, { Component } from "react";
import { StyleSheet, Text, View } from "react-native";

export default class Label extends Component {
    state = {
        widthTitulo: 0,
      };
    
  render() {
    const { titulo, letra, lado } = this.props;
    const { widthTitulo } = this.state;
    return (
      <View style={[styles.container, lado === "direita" ? styles.lado : null]}>
        <Text
          style={styles.titulo}
          onLayout={(e) => {
            this.setState({ widthTitulo: e.nativeEvent.layout.width });
          }}
        >
          {titulo}
        </Text>
        <Text style={[styles.letra, lado === 'direita' ? {right: 30} : { left: widthTitulo }]}>{letra}</Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
    width: "100%",
  },
  titulo: {
    fontFamily: "Bowlby",
    fontSize: 20,
    color: "#fff",
    paddingLeft: 25
  },
  letra: {
    fontFamily: "Lavishly",
    fontSize: 60,
    color: "#5B94F5",
    position: "absolute",
    bottom: -26,
  },
  lado: {
    justifyContent: 'flex-end',
    paddingRight: 50
  },
});
