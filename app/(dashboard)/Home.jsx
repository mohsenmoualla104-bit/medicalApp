import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

import { useUser } from '../../hooks/useUser'

import Navbar from '../../componenet/navbar'
import Stomach from '../../assets/img/stomach1.png'
import Hand from '../../assets/img/Vector.png'
import Children from '../../assets/img/Vector (1).png'
import Button from "../../componenet/Button";
import { Link } from 'expo-router'

const Home = () => {
    // const { logout , user } = useUser()

    const { logout } = useUser()

  return (
    <View style={{ flex: 1 }}>
        <Navbar></Navbar>
      <View style={styles.con}>
       <View style={styles.introduction}>
              <Text style={{fontSize: 20 , textAlign:"center" , marginBottom: 15 ,fontWeight: "bold" , color: "#162DB0"}}>Welcome to {'\n'}Dr. Lotus</Text>
              <Text style={{fontSize: 13 , textAlign:"center" , color: "#162DB0"}}>Dr.Lotus is a comprehensive online{'\n'}medical consultation service that{'\n'} aims to connect you with the best{'\n'} certified doctors in various{'\n'} specialties to receive medical{'\n'} guidance and support from the{'\n'} comfort of your own home.</Text>
              </View>
              <View >
              <View style={styles.occupationdiv}>
                  <Text style={{fontSize: 20 , textAlign:"center" ,fontWeight: "bold" ,color: "#EBEBEB"}}>Gastroenterology</Text>
                  <Link href={"/gastro"}>
                  <View style={styles.imgdiv}>
                      <Image source={Stomach} style={styles.imgspecs}></Image>
                  </View>
                  </Link>
              </View>
              <View style={styles.occupationdiv}>
                  <Text style={{fontSize: 20 , textAlign:"center" ,fontWeight: "bold" ,color: "#EBEBEB"}}>Dermatology</Text>
                  <Link href={'/dermato'}>
                  <View style={styles.imgdiv}>
                      <Image source={Hand} style={{ width: 30, height: 30}}></Image>
                  </View>
                  </Link>
              </View>
              <View style={styles.occupationdiv}>
                  <Text style={{fontSize: 20 , textAlign:"center" ,fontWeight: "bold" ,color: "#EBEBEB" }}>Pediatrics</Text>
                  
                  <Link href={'/pediatrics'}>
                  <View style={styles.imgdiv}>
                      <Image source={Children} style={{width: 30 , height: 30}}></Image>
                      </View>
                  </Link>
              </View>
              </View>

              <View style={styles.btnback}>
              {/* <Button
                href="Startpage"
                onPress={logout}
                style={{
                  backgroundColor: "#FFD16D",
                  width: "52",
                  height: "52",
                  borderRadius: 50,
                }}
                textstyle={{ color: "#162DB0", fontSize: 32 }}
              >
                &lt;
              </Button> */}
               {/* <Text onPress={logout} style={{backgroundColor: "#FFD16D",
                  width: "52",
                  height: "52",
                  borderRadius: 50,
                  color: "#162DB0",
                  fontSize: 36,
                  textAlign : 'center',
                  }}>&lt;</Text> */}
              </View>
      </View>
    </View>
  )
}

export default Home

const styles = StyleSheet.create({
   con: {
    width: "100%",
    height: "100%",
    display: "flex",
    backgroundColor: "#162DB0",
    justifyContent:"flex-start",
    paddingTop:60,
    gap:50,
    alignItems:"center",
  },
  introduction:{
    alignContent:"center",alignItems:"center" ,justifyContent:"center", textAlign:"center",
    backgroundColor:"#EBEBEB" , height: 200 , width:"80%", borderRadius:20
  },
  imgspecs:{
    width: 30 , height: 30,
  },
  imgdiv:{
    width: 60, height: 60, backgroundColor:"#FFD16D",justifyContent:"center",alignItems:"center", borderRadius:30 , alignContent:"center"
  },
  occupationdiv:{
   width: "80%", height: 80 ,justifyContent: "flex-end", flexDirection:"row" , alignItems:"center" , gap: 20
  },
  btnback: {
    width: "100%",
    height: "50",
    display:"flex",
    alignItems:"center",
    justifyContent:"center",
    marginTop:15,
  },
})