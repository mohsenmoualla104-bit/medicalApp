import { StyleSheet, Text, View ,Image} from 'react-native'
import React from 'react'
import Button from "../componenet/Button";
import uiux from '../assets/img/Vector (5).png'
import frontend from '../assets/img/Vector (7).png'
import backend from '../assets/img/Vector (6).png'
import Navbar from "../componenet/navbar";
import EnergyCode from '../assets/img/energycode.png'
import { Link } from 'expo-router';
import * as Animatable from "react-native-animatable";
const designedby = () => {
  return (
    <View style={{ flex: 1 }}>
      <Navbar></Navbar>
      <View style={styles.mainbody}>
        <View style={styles.account}>
          <View>
            <Image
              style={{ width: 120, height: 120 }}
              source={EnergyCode}
            ></Image>
          </View>
          <Text
            style={{
              fontSize: 25,
              textAlign: "center",
              fontWeight: "bold",
              color: "#162DB0",
              marginBottom: 8,
            }}
          >
            Our Team
          </Text>

          <View style={{ gap: 15 }}>
            <View style={styles.contactus}>
              <View>
                <Text
                  style={{
                    fontSize: 15,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  UI/UX Designer
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Maram Alsaied
                </Text>
              </View>
              <View style={styles.imgdiv}>
                <Image style={styles.imgspecs} source={uiux}></Image>
              </View>
            </View>
            <View style={styles.contactus}>
              <View>
                <Text
                  style={{
                    fontSize: 15,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Front-End Developer
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Leen Salman
                </Text>
              </View>
              <View style={styles.imgdiv}>
                <Image style={[styles.imgspecs]} source={frontend}></Image>
              </View>
            </View>

            <View style={styles.contactus}>
              <View>
                <Text
                  style={{
                    fontSize: 14,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Front-End Developer{"\n"}Product Owner
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  M-Jad Alherk
                </Text>
              </View>
              <View style={styles.imgdiv}>
                <Image style={[styles.imgspecs]} source={frontend}></Image>
              </View>
            </View>
            <View style={styles.contactus}>
              <View>
                <Text
                  style={{
                    fontSize: 15,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Back-End Developer
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Mohsen Moualla
                </Text>
              </View>
              <View style={styles.imgdiv}>
                <Image style={[styles.imgspecs]} source={backend}></Image>
              </View>
            </View>
            <View style={styles.contactus}>
              <View>
                <Text
                  style={{
                    fontSize: 15,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Back-End Developer
                </Text>
                <Text
                  style={{
                    fontSize: 20,
                    textAlign: "center",
                    color: "#162DB0",
                  }}
                >
                  Yazan Mahmoud
                </Text>
              </View>
              <View style={styles.imgdiv}>
                <Image style={[styles.imgspecs]} source={backend}></Image>
              </View>
            </View>
          </View>
        </View>
        <Animatable.View
          animation="fadeIn"
          iterationCount={1}
          duration={3000}
          delay={500}
        >

          {/* <Button
            href="./dashboard/accountcleint"
            style={{
              backgroundColor: "#FFD16D",
              width: "52",
              height: "52",
              borderRadius: 50,
              marginTop:-15,
            }}
            textstyle={{ color: "#162DB0", fontSize: 32 }}
          >
            &lt;
          </Button> */}

          <Link style={{backgroundColor: "#FFD16D",
              width: "52",
              height: "52",
              borderRadius: 50,
              marginTop:-10,
              color: "#162DB0",
              fontSize: 36,
              textAlign : 'center'
            }}
            href='/accountcleint'>&lt;</Link>
        </Animatable.View>
      </View>
    </View>
  );
}

export default designedby

const styles = StyleSheet.create({
  mainbody: {
    height: "100%",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#162DB0",
    display: "flex",
  },
  contactus: {
    alignContent: "center",
    alignItems: "center",
    textAlign: "center",
    justifyContent: "center",
    backgroundColor: "#FFD16D",
    height: 60,
    width: "100%",
    borderRadius: 20,
    flexDirection: "row",
    gap:18,
  },
  account: {
    alignContent: "center",
    alignItems: "center",
    textAlign: "center",
    backgroundColor: "#EBEBEB",
    height: "70%",
    width: "90%",
    borderRadius: 20,
    marginVertical: "8%",
    paddingTop: 20,
  },
  imgspecs: {
    width: 40,
    height: 40,
  },
  imgdiv: {
    width: 50,
    height: 50,
    marginRight:10,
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