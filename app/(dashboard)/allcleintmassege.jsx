import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Navbar from '../../componenet/navbar'
import Button from "../../componenet/Button";
import { FontAwesome } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';

import * as Animatable from 'react-native-animatable';

const alldoctormassege = () => {
  return (
    <View style={{ flex: 1 }}>
      <Navbar></Navbar>
      <View style={styles.undernav}>
        <View style={styles.card}>
          <View style={styles.part1}>
            <Text style={{ fontSize: 28, color: "#162DB0" }}>
              Welcome to {"\n"} Dr.Lotus
            </Text>
            <Text style={{ fontSize: 18, color: "#162DB0" }}>
              Your messages:
            </Text>
          </View>
          {/* card massege */}
          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 18, color: "#162DB0" }}>Message 1</Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/doctormassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  Reply
                </Button>
              </View>
            </View>
            <View style={styles.right}>
              <Animatable.View
                animation="fadeIn"
                iterationCount={1}
                duration={3000}
                delay={500}
              >
                <FontAwesome name="user" size={50} color="#FFFFFF" />
              </Animatable.View>
            </View>
          </View>

          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 18, color: "#162DB0" }}>Message 2</Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/doctormassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  Reply
                </Button>
              </View>
            </View>
            <View style={styles.right}>
              <Animatable.View
                animation="fadeIn"
                iterationCount={1}
                duration={3000}
                delay={500}
              >
                <FontAwesome name="user" size={50} color="#FFFFFF" />
              </Animatable.View>
            </View>
          </View>
          <View style={styles.part2}>
            <View style={styles.left}>
              <Text style={{ fontSize: 18, color: "#162DB0" }}>Message 3</Text>
              <View style={{ marginTop: -20 }}>
                <Button
                  href="/doctormassege"
                  style={{ backgroundColor: "#162db0", width: 110 }}
                  textstyle={{ color: "#ffff" }}
                >
                  Reply
                </Button>
              </View>
            </View>
            <View style={styles.right}>
              <Animatable.View
                animation="fadeIn"
                iterationCount={1}
                duration={3000}
                delay={500}
              >
                <FontAwesome name="user" size={50} color="#FFFFFF" />
              </Animatable.View>
            </View>
          </View>
        </View>

        <Animatable.View
          animation="fadeIn"
          iterationCount={1}
          duration={3000}
          delay={500}
        >
          <Button
            href="/doctorsignin"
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
}

export default alldoctormassege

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
    gap: 20,
  },
  part1: {
    width: "100%",
    paddingTop: 10,
    display: "flex",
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
    borderRadius:50,
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    backgroundColor: "#162DB0",
  },
});