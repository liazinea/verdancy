import React, { Component } from "react";
import { StyleSheet, Text, View } from "react-native";

export default class Titulo extends Component {
  render() {
    const { titulo, subtitulo } = this.props;
    return (
      <View style={styles.view}>
        <Text style={styles.text}>{titulo}</Text>
        <Text style={styles.subtitulo}>{subtitulo}</Text>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  view: {
    alignItems: "center",
    position: "relative",
    paddingBottom: 20,
  },
  text: {
    fontFamily: "Bowlby",
    color: "#fff",
    fontSize: 35,
  },
  subtitulo: {
    fontFamily: "Lavishly",
    fontSize: 128,
    color: "#5B94F5",
    position: "absolute",
    top: -70,
  },
});
