import { StyleSheet, Text, View , Image } from 'react-native'
import React from 'react'
import Navbar from '../componenet/navbar'
import User from '../assets/img/Vector (2).png'
import { Link } from 'expo-router'
import Button from "../componenet/Button";
import { FontAwesome } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import * as Animatable from 'react-native-animatable';
const cleintmassege = () => {
  return (
    <View style={{flex:1}}>
    <Navbar></Navbar>
    <View style={styles.mainbody}>
            <View style={styles.message}>
            <View style={styles.occupationdiv}>
                <Text style={{fontSize: 22 , textAlign:"center" ,fontWeight: "bold" ,color: "#162DB0"}}>Dr. M-Jad Alherk</Text>
                <View style={styles.imgdiv}>
                    <Image style={styles.imgspecs} source={User}></Image>
                </View>
            </View>
            <Text style={{fontSize: 20, textAlign:"left" , color:"#162DB0" , marginVertical: 10}}>What's your problem?</Text>
            <View style={styles.messagefield}></View>
            {/* <Link style={{ marginTop: 30 }} href={'/'}>
            <View style={styles.button}>
             <Text style={{color:"#ebebeb" , fontSize: 15,}}>submit here</Text></View></Link> */}
              
              {/* I remove the href from button below */}
              {/* href="/doctorsignup" */}
              <View style={styles.viewbtn}>
                <Button
                  href=''
                  style={{ backgroundColor: "#162db0" }}
                  textstyle={{ color: "#ffff" }}
                >
                  Send
                </Button>
              </View>
            </View> 
            <View style={styles.btnback}>
               <Animatable.View animation="fadeIn" iterationCount={1} duration={3000}  delay={500}  >
              <Button
                href="gastro"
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
          
        </View>
  )
}

export default cleintmassege

const styles = StyleSheet.create({
  mainbody:{
      height:"100%", alignItems:"center", gap: 5, backgroundColor: "#162DB0", display:"flex",
  },
  message:{
    alignContent:"center",alignItems:"center" ,justifyContent:"center", textAlign:"center",
    backgroundColor:"#EBEBEB" ,  width:"80%" ,height:"68%", borderRadius:10, marginVertical: "10%"
  },
  imgspecs:{
    width: 40 , height: 40,
  },
  imgdiv:{
    width: 80, height: 80, backgroundColor:"#FFD16D", justifyContent:"center",alignItems:"center", borderRadius:50
  },
  occupationdiv:{
    width: 100, height: 80 , justifyContent: "center", flexDirection:"row" , alignItems:"center" , gap: 20 ,marginTop:20,
  },
  messagefield:{
    alignContent:"center",alignItems:"center" ,justifyContent:"center", textAlign:"center",
    backgroundColor:"#FFD16D" , height: "50%" , width: "80%", borderRadius:20
  },
  button:{
    width: 175, height: 50, backgroundColor:"#162DB0", justifyContent:"center", alignItems:"center" , borderRadius:20,
  },
  btnback: {
    width: "100%",
    height: "50",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    marginTop:-10,
    // backgroundColor:"red",
  },
  
})