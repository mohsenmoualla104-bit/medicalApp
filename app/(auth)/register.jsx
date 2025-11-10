import { Keyboard, StyleSheet, Text, TextInput, Touchable, View } from 'react-native'
// import React, { useState } from 'react'
import { TouchableWithoutFeedback } from 'react-native'
import { useUser } from '../../hooks/useUser'

// import { StyleSheet, Text, View, TextInput } from "react-native";

// import { Picker } from "@react-native-picker/picker";

// import { useState } from "react";
import { FontAwesome } from "@expo/vector-icons";

// import * as Animatable from "react-native-animatable";

import React, { useState } from "react";
import Button from "../../componenet/Button";
import Navbar from "../../componenet/navbar";
import { Link } from 'expo-router';

const Register = () => {

    // const [name,setName] = useState("")
    // const [age,setAge] = useState()

    const [gender, setGender] = useState("male");

    const [ email,setEmail] = useState('')
    const [ password,setPassword] = useState('')

    const [error , setError] = useState(null)

    const { user, register, logout } = useUser()

    // const { user } = useUser()

    // const { logout } = useUser()

    
    const handleSubmit = async () =>{
        setError(null)
        console.log('current user in register is: ', user)
        try {
            await register(email ,password)
            // console.log('current user is: ', user)
        } catch (error){
            setError(error.message)
            // console.log(error.message)
        }
    }


    return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>

        <View style={styles.container}>
      <View style={styles.con}>
        <Navbar></Navbar>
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
                <FontAwesome name="user" size={45} color="#162db0" />
              {/* </Animatable.View> */}
              <Text style={styles.txt}>Client sign up</Text>
            </View>

            <View style={styles.part2}>
              <Text style={styles.txtform}>Name:</Text>
              <TextInput
                style={styles.input}
                placeholder="enter your name"
                keyboardType="default"
                autoCapitalize="none"
              />

              <Text style={styles.txtform}>Age:</Text>
              <TextInput
                style={styles.input}
                placeholder="enter your age"
                keyboardType="numeric"
                autoCapitalize="none"
              />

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

                {/* <Picker
                  selectedValue={gender}
                  onValueChange={(itemValue) => setGender(itemValue)}
                  style={{
                    height: 50,
                    width: "100%",
                    backgroundColor: "transparent",
                  }}
                >
                  <Picker.Item label="male" value="male" />
                  <Picker.Item label="female" value="female" />
                </Picker> */}

              </View>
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

              <View style={styles.viewbtn}>
                {/* <Button
                  href="/dashboard/welcompage"
                  style={{ backgroundColor: "#162db0" }}
                  textstyle={{ color: "#ffff" }}
                >
                  sign up here
                </Button> */}

                    <View style={[styles.viewbtn , styles.btn]}>
                        <Text style={styles.tex} onPress={handleSubmit}>Sign up</Text>
                    </View>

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
          
            <View style={styles.btnback}>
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
              <Link href="/Startpage">
                &lt;
              </Link>
            </View>
          {/* </Animatable.View> */}
        </View>
      </View>
    </View>

    </TouchableWithoutFeedback>
    )
}

export default Register

const styles = StyleSheet.create({
    container: {
    flex: 1,
  },
  con: {
    width: "100%",
    height: "100%",
  },
  form: {
    width: "86%",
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


  viewbtn: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "50",
  },

  btn: {
    backgroundColor: "#162db0",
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
    color: "white",
    textAlign: "center",
  },
})