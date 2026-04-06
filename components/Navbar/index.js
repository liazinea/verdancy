import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
} from "react-native";
import Logo from "../Logo";
import { useNavigation } from "@react-navigation/native";

export default function Navbar({ route }) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Logo pequeno={true}/>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    height: 80,
    backgroundColor: "#1E2633",
    paddingTop: 20,
    paddingLeft: 20,
  },
});
