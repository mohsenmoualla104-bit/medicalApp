import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

import { UserContext , UserProvider } from '../contexts/userContext'
import { Slot, Stack } from 'expo-router'

import Splash from './splach'



// UserProvider

const Rootlayout = () => {

  const [showSplash , setSplah] = useState(true)

    useEffect(()=>{
    const time = setTimeout(()=>{
      setSplah(false)
    },4000)
    return () => clearTimeout(time)
  })

  if(showSplash){
    return <Splash />
  }


  return (
    <UserProvider>
      {/* <Stack initialRouteName='index'> */}
        <Slot initialRouteName='Startpage' />
        {/* <Stack.Screen name='(auth)' options={{headerShown : false}} /> */}
        {/* <Stack.Screen name='(dashboard)' options={{headerShown : false}} /> */}
        {/* <Stack.Screen name='index' /> */}
      {/* </Stack> */}
    </UserProvider>
  )
}

export default Rootlayout

const styles = StyleSheet.create({})