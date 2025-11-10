import { StyleSheet, Text, View ,Image} from 'react-native'
import logo from "../assets/img/logo.png";
import React from 'react'

const Navbar = () => {
  return (
      <View style={styles.navbar}>
              <View style={styles.viewcon}>
                <Image source={logo} style={styles.img}></Image>
              </View>
              <View style={styles.viewcon}>
                <Text style={styles.text}>Dr.Lotus</Text>
              </View>
            </View>
  )
}

export default Navbar

const styles = StyleSheet.create({
  navbar: {
    with: "100%",
    // height: 62,
    height: "10%",
    backgroundColor: "#ffd16d",
    display: "flex",
    flexDirection: "row",
    paddingTop: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  img: {
    width: 60,
    height: 60,
    borderRadius: 50,
  },
  text: {
    fontSize: 20,
    color: "#162db0",
    fontWeight: "bold",
  },
  viewcon: {
    width: "30%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop : 15,
  },
});