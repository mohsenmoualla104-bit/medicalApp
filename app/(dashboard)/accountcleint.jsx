import Navbar from "../../componenet/navbar";
import { StyleSheet, Text, View, Image } from "react-native";
import React from "react";
import Button from "../../componenet/Button";
import User from "../../assets/img/Vector (3).png";
import Doctor from "../../assets/img/Vector (2).png";
import { Link } from "expo-router";
import EnergyCode from '../../assets/img/energycode.png'
import * as Animatable from "react-native-animatable";

const accountcleint = () => {
  return (
    <View style={{ flex: 1 }}>
      <Navbar></Navbar>
      <View style={styles.mainbody}>
        <View style={styles.account}>
          <View style={styles.imgdiv}>
            <Image style={styles.imgspecs} source={User}></Image>
          </View>

          <Text
            style={{
              fontSize: 30,
              textAlign: "center",
              fontWeight: "bold",
              color: "#162DB0",
            }}
          >
            Client
          </Text>

          <View style={styles.viewbtn}>
            <Button
              href="/clientsignup"
              style={{ backgroundColor: "#162db0" }}
              textstyle={{ color: "#ffff" }}
            >
              sign out here
            </Button>
          </View>

          <Text style={{ textAlign: "center", color: "#162DB0", fontSize: 22 }}>
            beta version{"\n"}2025 ©
          </Text>
          <Text style={{ textAlign: "center", color: "#162DB0", fontSize: 30 }}>
            Designed by
          </Text>
          <Link style={{ marginVertical: 40 }} href={"../designedby"}>
            <View>
              <Image
                style={{ width: 70, height: 70 }}
                source={EnergyCode}
              ></Image>
            </View>
          </Link>
        </View>
        
        <Animatable.View
          animation="fadeIn"
          iterationCount={1}
          duration={3000}
          delay={500}
        >
          <Button
            href="/Startpage"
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
        </Animatable.View>
      </View>
    </View>
  );
};

export default accountcleint;

const styles = StyleSheet.create({
  mainbody: {
    height: "100%",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#162DB0",
    display: "flex",
  },
  account: {
    alignContent: "center",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#EBEBEB",
    height: "70%",
    width: "80%",
    borderRadius: 20,
    marginVertical:"18%",
    paddingTop: 20,
  },
  imgspecs: {
    width: 30,
    height: 37,
  },
  imgdiv: {
    width: 60,
    height: 60,
    backgroundColor: "#FFD16D",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 30,
  },
  button: {
    width: 175,
    height: 50,
    backgroundColor: "#162DB0",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
  },
});
