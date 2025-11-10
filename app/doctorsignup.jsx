import { StyleSheet, Text, View, TextInput } from "react-native";

import { Picker } from "@react-native-picker/picker";

import { useState } from "react";
import { FontAwesome } from "@expo/vector-icons";
import * as Animatable from "react-native-animatable";
import React from "react";
import Button from "../componenet/Button";
import Navbar from "../componenet/navbar";

const clientsignup = () => {
  const [gender, setGender] = useState("male");
  const [option, setoption] = useState("Gastroenterology");
  return (
    <View style={styles.container}>
      <View style={styles.con}>
        <Navbar></Navbar>
        {/* form */}
        <View style={styles.conform}>
          <View style={styles.form}>
            <View style={styles.part1}>
              <Animatable.View
                animation="fadeIn"
                iterationCount={1}
                duration={3000}
                delay={500}
              >
                <FontAwesome name="stethoscope" size={45} color="#162db0" />
              </Animatable.View>
              <Text style={styles.txt}>Doctor sign in</Text>
            </View>

            <View style={styles.part2}>
              <Text style={styles.txtform}>Name:</Text>
              <TextInput
                style={styles.input}
                placeholder="enter your name"
                keyboardType="default"
                autoCapitalize="none"
              />

              <Text style={styles.txtform}>Occupation:</Text>

              <View
                style={{
                  borderRadius: 40,
                  height: 40,
                  justifyContent:"center",
                  backgroundColor: "#FFD16D",
                  marginBottom: 10,
                  
                }}
              >

                <Picker
                  selectedValue={option}
                  onValueChange={(itemValue) => setoption(itemValue)}
                  style={{
                    height: 60,
                    width: "100%",
                    backgroundColor: "transparent",
                  }}
                >
                  <Picker.Item
                    label="Gastroenterology"
                    value="Gastroenterology"
                  />
                  <Picker.Item label="Dermatology" value="Dermatology" />
                  <Picker.Item label="Pediatrics" value="Pediatrics" />
                </Picker>

              </View>

              <Text style={styles.txtform}>Gender:</Text>

              <View
                style={{
                  borderRadius: 40,
                  height: 40,
                  justifyContent: "center",
                  backgroundColor: "#FFD16D",
                  marginBottom: 10,
                }}
              >
              
                <Picker
                  selectedValue={gender}
                  onValueChange={(itemValue) => setGender(itemValue)}
                  style={{
                    height: 60,
                    width: "100%",
                    backgroundColor: "transparent",
                  }}
                >
                  <Picker.Item label="male" value="male" />
                  <Picker.Item label="female" value="female" />
                </Picker>

              </View>
              <Text style={styles.txtform}>Email:</Text>
              <TextInput
                style={styles.input}
                placeholder="email-address"
                keyboardType="email-address"
                autoCapitalize="none"
              />

              <Text style={styles.txtform}>Password:</Text>
              <TextInput
                style={styles.input}
                placeholder="password"
                keyboardType="password"
                autoCapitalize="none"
              />

              <View style={styles.viewbtn}>
                <Button
                  href="/alldoctormassege"
                  style={{ backgroundColor: "#162db0" }}
                  textstyle={{ color: "#ffff" }}
                >
                  sign up here
                </Button>
              </View>
            </View>
          </View>
          {/* back button */}
          <Animatable.View
            animation="fadeIn"
            iterationCount={1}
            duration={3000}
            delay={500}
          >
            <View style={styles.btnback}>
              <Button
                href="/doctorsignin"
                style={{
                  backgroundColor: "#FFD16D",
                  width: "52",
                  height: "52",
                  borderRadius: 50,
                }}
                textstyle={{ color: "#162DB0", fontSize: 32 }}
              >
                &lt;
              </Button>
            </View>
          </Animatable.View>
        </View>
      </View>
    </View>
  );
};

export default clientsignup;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  con: {
    width: "100%",
    height: "100%",
  },
  form: {
    width: "90%",
    height: "76%",
    backgroundColor: "#ebebeb",
    display: "flex",
    borderRadius: 10,
  },
  conform: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "flex-start",
    paddingTop: "25",
    alignItems: "center",
    backgroundColor: "#162DB0",
  },
  part2: {
    width: "100%",
    padding: "10",
  },
  input: {
    width: "100%",
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffd16d",
    marginBottom: 10,
  },
  part1: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "8",
    flexDirection: "column",
    borderRadius: 10,
  },
  txt: {
    fontSize: 20,
    color: "#162db0",
  },
  txtform: {
    fontSize: 16,
    color: "#162db0",
    paddingBottom: 5,
    paddingLeft: "10",
  },
  viewbtn: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50",
  },
  btnback: {
    width: "100%",
    height: "50",
    display:"flex",
    justifyContent:"center",
    marginTop:15,
  },
});
