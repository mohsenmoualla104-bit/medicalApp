import { Image, Keyboard, StyleSheet, Text, TextInput, Touchable, View } from 'react-native'
import React, { useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native'
import { useUser } from '../../hooks/useUser'


import { FontAwesome } from "@expo/vector-icons";
// import * as Animatable from "react-native-animatable";
import Button from '../../componenet/Button';
import HorizontalLine from "../../componenet/horizantelline";

import logo from "../../assets/img/logo.png";

const login = () => {

    const [ email,setEmail] = useState('')
    const [ password,setPassword] = useState('')
    const [error , setError] = useState(null)

    const { user, login, logout } = useUser()

    // const { login } = useUser()

    // const { logout } = useUser()

    const handleSubmit = async () =>{
      setError(null)
      console.log('current user is: ', user)
        try {
            await login(email ,password)
        } catch (error){
            setError(error.message)
        }
    }
    
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

    <View style={styles.container}>
      <View style={styles.con}>
        {/* navvv bar */}
        <View style={styles.navbar}>
          <View style={styles.viewcon}>
            <Image source={logo} style={styles.img}></Image>
          </View>
          <View style={styles.viewcon}>
            <Text style={styles.text}>Dr.Lotus</Text>
          </View>
        </View>
        {/* form */}
        <View style={styles.conform}>
          <View style={styles.form}>
            <View style={styles.part1}>
              {/* <Animatable.View
                animation="fadeIn"
                iterationCount={1}
                duration={3000}
                delay={500}
              > */}
                <FontAwesome name="user" size={50} color="#162db0" />
              {/* </Animatable.View> */}
              <Text style={styles.txt}>Client sign in</Text>
            </View>

            <View style={styles.part2}>
              <Text style={styles.txtform}>Email:</Text>
              <TextInput
                style={styles.input}
                placeholder="email-address"
                keyboardType="email-address"
                autoCapitalize="none"
                onChangeText={setEmail}
                value={email}
              />

              <Text style={styles.txtform}>Password:</Text>
              <TextInput
                style={styles.input}
                placeholder="password"
                keyboardType="password"
                autoCapitalize="none"
                onChangeText={setPassword}
                value={password}
              />
              <View style={[styles.viewbtn , styles.btn]}>
                {/* <Button onPress={handleSubmit} href=""></Button> */}
                <Text style={styles.tex} onPress={handleSubmit}>Sign in</Text>
              </View>
              <HorizontalLine color="#162db0" thickness={1.5} />
              <Text
                style={{
                  textAlign: "center",
                  color: "#162db0",
                  marginBottom: 10,
                }}
              >
                don’t have an account?
              </Text>
              <View style={styles.viewbtn}>
                <Button
                  href="/register"
                  style={{ backgroundColor: "#162db0" }}
                  textstyle={{ color: "#ffff" }}
                >
                  sign up here
                </Button>
              </View>
            </View>
          </View>
          {/* back button */}
          {/* <Animatable.View
            animation="fadeIn"
            iterationCount={1}
            duration={3000}
            delay={500}
          > */}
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
          {/* </Animatable.View> */}
        </View>
      </View>
    </View>

    </TouchableWithoutFeedback>
  )
}

export default login

const styles = StyleSheet.create({
    container: {
    flex: 1,
  },
  con: {
    width: "100%",
    height: "100%",
  },
  navbar: {
    with: "100%",
    height: 62,
    backgroundColor: "#ffd16d",
    display: "flex",
    flexDirection: "row",
    paddingTop: 10,
    justifyContent: "space-between",
    alignItems: "center",
  },
  viewcon: {
    width: "30%",
    display: "flex",
    justifyContent: "center",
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
  form: {
    width: "86%",
    height: "72%",
    backgroundColor: "#ebebeb",
    display: "flex",
    borderRadius: 10,
  },
  part1: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: "25",
    flexDirection: "column",
    borderRadius: 10,
  },
  txt: {
    fontSize: 24,
    color: "#162db0",
  },
  conform: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "flex-start",
    paddingTop: "50",
    alignItems: "center",
    backgroundColor: "#162DB0",
  },
  part2: {
    width: "100%",
    padding: "20",
  },
  input: {
    width: "100%",
    borderRadius: 20,
    backgroundColor: "#ffd16d",
    marginBottom: 20,
  },
  txtform: {
    fontSize: 18,
    color: "#162db0",
    paddingBottom: 10,
    paddingLeft: "10",
  },

  
  viewbtn: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50",
  },

  btn: {
    backgroundColor: "#ffd16d",
    width: 139,
    paddingTop: 3,
    height: 28,
    borderRadius: 20,
    marginVertical: 30,
    margin : "auto"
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
})