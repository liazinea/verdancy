import React, { Component } from "react";
import { StyleSheet, Text, View } from "react-native";

export default class LabelTitulo extends Component {
  render() {
    const { titulo, subtitulo, alinha } = this.props;
    return (
      <View style={[styles.view, alinha === true ? styles.viewRight : null]}>
        <Text style={styles.text}>{titulo}</Text>
        <Text
          style={[
            styles.subtitulo,
            alinha === true ? styles.subRight : styles.subLeft,
          ]}
        >
          {subtitulo}
        </Text>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  view: {
    position: "relative",
    paddingBottom: 10,
  },
  viewRight: {
    alignItems: "flex-end",
  },
  text: {
    fontFamily: "Bowlby",
    color: "#fff",
    fontSize: 25,
  },
  subtitulo: {
    fontFamily: "Lavishly",
    fontSize: 50,
    color: "#5B94F5",
    position: "absolute",
    top: -18,
  },
});
