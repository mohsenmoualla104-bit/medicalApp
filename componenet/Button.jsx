import { StyleSheet, Text, View, Pressable } from "react-native";
import { Link } from "expo-router";
import React from "react";

const Button = ({style , textstyle , href , children}) => {
  return (
    <View>
      <Pressable
        style={({ pressed }) => [styles.btn,style , pressed && styles.pressed]}
      >
        <Link style={[styles.tex,textstyle]} href={href}>
          {children?children:'sign in here'}
        </Link>
      </Pressable>
    </View>
  );
};

export default Button;

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#ffd16d",
    width: 139,
    paddingTop: 3,
    height: 28,
    borderRadius: 20,
    marginVertical: 30,
  },
  pressed: {
    opacity: 0.8,
  },
  tex: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#162db0",
    textAlign: "center",
  },
});
