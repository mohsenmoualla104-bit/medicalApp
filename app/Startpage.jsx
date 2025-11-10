import { StyleSheet, Text, View, Image, Pressable } from "react-native";
import logo from "../assets/img/logo.png";
import { Link } from "expo-router";
import React from "react";
import { FontAwesome } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';



const Startpage = () => {
  return (
    <View style={styles.container}>
      <View style={styles.con}>
        <View style={styles.navbar}>
          <View style={styles.viewcon}>
            <Image source={logo} style={styles.img}></Image>
          </View>
          <View style={styles.viewcon}>
            <Text style={styles.text}>Dr.Lotus</Text>
          </View>
        </View>
        {/* container under navbar */}
        <View style={styles.view}>
          {/* card paitent */}
          <View style={styles.contview}>
            <View style={styles.view1}>
            <Animatable.View animation="fadeIn" iterationCount={1} duration={3000}  delay={500}  >
            <FontAwesome name="user" size={70} color="#162db0" />
            </Animatable.View>


            </View>
            <View style={styles.view2}>
              <Text style={styles.txt}>get a</Text>
              <Text style={styles.txt}>Medical</Text>
              <Text style={styles.txt}>Consultation</Text>
              <Pressable
                style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
              >
                <Link style={styles.tex} href="/login">
                  Sign in here
                </Link>
              </Pressable>
            </View>
          </View>
          {/* card doctor */}
          <View style={styles.contview}>
            <View style={styles.view22}>
              <Text style={styles.txt}>Join us on</Text>
              <Text style={styles.txt}>our Journey</Text>
              <Pressable
                style={({ pressed }) => [styles.btn, pressed && styles.pressed]}
              >
                <Link style={styles.tex} href="/doctorsignin">
                  Sign in here
                </Link>
              </Pressable>
            </View>
            <View style={styles.view11}>
                <Animatable.View animation="fadeIn" iterationCount={1} duration={3000}  delay={500}  >
            <FontAwesome name="stethoscope" size={70} color="#162db0" />
            </Animatable.View>
            </View>
          </View>

            
            <View style={styles.end}>
                  <Animatable.View animation="fadeIn" iterationCount={1} duration={3000}  delay={500}  >
             <FontAwesome5 name="hand-holding-heart" size={40} color="#ffff" />
            </Animatable.View>
             <Text style={styles.text}>Medical care with a pure </Text>
             <Text style={styles.text}> touch</Text>
            </View>



        </View>
      </View>
    </View>
  );
};

export default Startpage;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  navbar: {
    with: "100%",
    height: 62,
    backgroundColor: "#ffd16d",
    display: "flex",
    flexDirection: "row",
    paddingTop: 10,
    justifyContent: "space-between",
    alignItems:"center",
  },
  con: {
    width: "100%",
    height: "100%",
    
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
  },
  view: {
    width: "100%",
    height: "100%",
    backgroundColor: "#162db0",
    display: "flex",
    paddingTop:40,
    
    justifyContent:"flex-start",
    alignItems: "center",
    flexDirection: "column",
    gap: "30",
  },
  contview: {
    width: "80%",
    height: "210",
    display: "flex",
    justifyContent: "space-between",
    flexDirection: "row",
    backgroundColor: "red",
    borderRadius: 20,
  },
  view1: {
    width: "40%",
    backgroundColor: "#ffd16d",
    height: "100%",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
  },
  view11: {
    width: "40%",
    backgroundColor: "#ffd16d",
    height: "100%",
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
  },
  view22: {
    width: "60%",
    backgroundColor: "#ebebeb",
    height: "100%",
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    padding: 19,
    paddingTop: 60,
  },
  view2: {
    width: "60%",
    backgroundColor: "#ebebeb",
    height: "100%",
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    padding: 19,
    paddingTop: 40,
  },
  txt: {
    fontSize: 23,
    color: "#162db0",
  },
  btn: {
    backgroundColor: "#ffd16d",
    width: 139,
    paddingTop:3,
    height: 28,
    borderRadius: 5,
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
  text:{
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffff",
    textAlign: "center",
  },
  end:{
    width:"100%",
    display:"flex",
    flexDirection:"column",
    justifyContent:"center",
    alignItems:"center",
    marginVertical:40,
  },
  
});
