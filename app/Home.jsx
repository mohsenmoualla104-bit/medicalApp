import { StyleSheet, Text, View, Image, Pressable} from 'react-native'
import {Link} from 'expo-router'
import React from 'react'
import logo from '../assets/img/logo.png'


const Home = () => {
  return (
    <View style={styles.container} >
      <View style={styles.con}>
        <Image source={logo} style={styles.img}></Image>
      <Text style={styles.text}>Medical care with apure touch</Text>
      <Pressable style={({pressed})=>[styles.btn , pressed && styles.pressed]}>
      <Link style={styles.text} href="/Startpage">Start</Link>
      </Pressable>
    </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#162db0",
  },
  con: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    // backgroundColor:"red",
    width: "80%",
    height: "70%",
    gap: 40,
    borderRadius: 10,
  },
  img: {
    width: 280,
    height: 280,
    borderRadius: 100,
  },
  text: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#ffff",
    textAlign: "center",
  },
  btn: {
    backgroundColor: "#ffd16d",
    width: 260,
    height: 50,
    padding: 10,
    borderRadius: 5,
    borderRadius: 20,
  },
  pressed: {
    opacity: 0.8,
  },
});