import React, { Component } from "react";
import { StyleSheet, Text, View } from "react-native";

export default class Logor extends Component {
  render() {
    const { pequeno } = this.props;
    return (
      <View style={styles.container}>
        <Text style={pequeno === true ? styles.textPequeno : styles.text}>
          Verdanc
        </Text>
        <Text style={pequeno === true ? styles.letterPequeno : styles.letter}>
          {"ㅤy"}
        </Text>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    position: "relative",
  },
  text: {
    fontFamily: "Bowlby",
    fontSize: 20,
    color: "#fff",
  },
  textPequeno: {
    fontFamily: "Bowlby",
    fontSize: 15,
    color: "#fff",
  },
  letter: {
    fontFamily: "Lavishly",
    fontSize: 80,
    color: "#5B94F5",
    position: "absolute",
    left: 25,
    bottom: -40,
  },
  letterPequeno: {
    fontFamily: "Lavishly",
    fontSize: 55,
    color: "#5B94F5",
    position: "absolute",
    left: 24,
    bottom: -27,
  },
});
