import { Image, StyleSheet, Text, View } from 'react-native'
import React , {useEffect} from 'react'

import logo from '../assets/img/logo.png'


const Splash = () => {
  return (
    <View style={styles.container} >
    {/* <Text style={{color:'red',fontSize : 32}}>Beta Verision</Text> */}
     <View style={styles.con}>
        <Image source={logo} style={styles.img}></Image>
      <Text style={styles.text}>Medical care with a pure touch</Text>
    </View>
    </View>
  )
}

export default Splash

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
})