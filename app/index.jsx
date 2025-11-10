import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { useUser } from '../hooks/useUser'
import Startpage from './Startpage'



const index = () => {
  const { logout } = useUser()
  return (
    <View style={styles.container}>
      {/* <Text>Dr lotus</Text>
      <Link style={styles.link} href='/login'>login</Link>
      <Link style={styles.link} href='/register'>regester</Link>
      <Link style={styles.link} href='/Home'>Home</Link>
      <Text onPress={logout} style={{padding:10,backgroundColor:'#ff0000ff',color:'#fff',margin:10,}}>Logout</Text> */}

        <Startpage />

    </View>
  )
}

export default index

const styles = StyleSheet.create({
  container : {
    flex:1,
    alignItems:'center',
    justifyContent:"center"
  },
  link : {
    padding:10,
    margin:10,
    borderColor : "red",
    borderWidth : 2,
    borderStyle : "solid",
  },
})