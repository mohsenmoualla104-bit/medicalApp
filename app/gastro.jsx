import { StyleSheet, Text, View,Image } from "react-native";
import React from "react";
import stomach from "../assets/img/stomach1.png";
import Navbar from "../componenet/navbar";
import { FontAwesome } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';

import * as Animatable from 'react-native-animatable';

import Button from "../componenet/Button";



const gastro = () => {
  return (
    <View style={{ flex: 1 }}>
      <Navbar></Navbar>
      <View style={styles.undernav}>
        <View style={styles.card}>
          <View style={styles.part1}>
            <Text style={{ fontSize: 20, color: "#162DB0", paddingTop: 10 }}>
              Gastroenterology
            </Text>
            <View style={styles.img}>
              <Image source={stomach} style={{ width: 60, height: 60 }}></Image>
            </View>
          </View>
          <View style={{ alignItems: "center" }}>
            <Text style={{ fontSize: 18, color: "#162DB0" }}>
              here are the assigned doctors
            </Text>
          </View>

          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 14, color: "#162DB0" }}>
                Dr. M-Jad Alherk
              </Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/cleintmassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  consult me
                </Button>
              </View>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                paddingBottom: 10,
              }}
            >
              <View style={styles.right}>
                <Animatable.View
                  animation="fadeIn"
                  iterationCount={1}
                  duration={3000}
                  delay={500}
                >
                  <FontAwesome name="stethoscope" size={50} color="#FFFFFF" />
                </Animatable.View>
              </View>
              <Text style={{ fontSize: 13, color: "#162DB0" }}>100 S.P</Text>
            </View>
          </View>

          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 13, color: "#162DB0" }}>
                Dr. Mohsen Moualla
              </Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/cleintmassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  consult me
                </Button>
              </View>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                paddingBottom: 10,
              }}
            >
              <View style={styles.right}>
                <Animatable.View
                  animation="fadeIn"
                  iterationCount={1}
                  duration={3000}
                  delay={500}
                >
                  <FontAwesome name="stethoscope" size={50} color="#FFFFFF" />
                </Animatable.View>
              </View>
              <Text style={{ fontSize: 13, color: "#162DB0" }}>200 S.P</Text>
            </View>
          </View>

          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 13, color: "#162DB0" }}>
                Dr. Maram Alsaied
              </Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/cleintmassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  consult me
                </Button>
              </View>
            </View>
            <View
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                paddingBottom: 10,
              }}
            >
              <View style={styles.right}>
                <Animatable.View
                  animation="fadeIn"
                  iterationCount={1}
                  duration={3000}
                  delay={500}
                >
                  <FontAwesome name="stethoscope" size={50} color="#FFFFFF" />
                </Animatable.View>
              </View>
              <Text style={{ fontSize: 13, color: "#162DB0" }}>100 S.P</Text>
            </View>
          </View>
        </View>

        {/* back botton */}
        <Animatable.View
          animation="fadeIn"
          iterationCount={1}
          duration={3000}
          delay={500}
        >
          <Button
            href="../(dashboard)/Home"
            style={{
              backgroundColor: "#FFD16D",
              width: "52",
              marginTop: -5,
              height: "52",
              borderRadius: 50,
            }}
            textstyle={{ color: "#162DB0", fontSize: 32 }}
          >
            &lt;
          </Button>
        </Animatable.View>
      </View>
    </View>
  );
};

export default gastro;

const styles = StyleSheet.create({
  undernav: {
    width: "100%",
    height: "100%",
    backgroundColor: "#162DB0",
    display: "flex",
    justifyContent: "flex-start",
    paddingTop: 50,
    alignItems: "center",
    gap: 20,
  },
  card: {
    width: "90%",
    padding: 20,
    height: "75%",
    backgroundColor: "#EBEBEB",
    borderRadius: 10,
    display: "flex",
    gap: 15,
  },
  part1: {
    width: "100%",
    display: "flex",
    justifyContent: "space-around",
    alignItems: "center",
    flexDirection: "row",
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 25,
    backgroundColor: "#FFD16D",
    justifyContent: "center",
    alignItems: "center",
  },
  part2: {
    width: "100%",
    backgroundColor: "#FFD16D",
    borderRadius: 10,
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingTop: 15,
    paddingRight: 30,
    paddingLeft: 30,
    height: 100,
  },
  left: {
    width: "50%",
    display: "flex",
    // justifyContent:"flex-start",
    alignItems: "center",
  },
  right: {
    width: 70,
    height: 70,
    borderRadius: 50,
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#162DB0",
  },
});
