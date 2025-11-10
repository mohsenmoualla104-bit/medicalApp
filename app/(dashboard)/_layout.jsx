import React from 'react'
import { Slot, Stack, Tabs } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'
import { FontAwesome } from '@expo/vector-icons';

import UserOnly from '../../auth/UserOnly'


const DashBord = () => {

  return (
    
    <UserOnly>
      
      
          <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#FFD16D",
          paddingTop: 2,
          height: 90,
          // marginBottom : 20,
        },
        tabBarActiveTintColor: "#ebebeb",
        tabBarInactiveTintColor: "#162DB0",
      }}
    >
      <Tabs.Screen
        name="accountcleint"
        options={{
          title: "account",
          tabBarLabelStyle: { fontSize: 15 },
          tabBarIcon: ( {focus }) => (
            <FontAwesome
              name="user"
              size={25}
              color={focus ? "#ebebeb" : "#162DB0"}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="Home"
        options={{
          title: "Home",
          tabBarLabelStyle: { fontSize: 15 },
          tabBarIcon: ({focus}) => (
            <FontAwesome
              name="home"
              size={25}
              color={focus ? "#ebebeb" : "#162DB0"}
            />
          ),
        }}
      />
      <Tabs.Screen name="allcleintmassege"  options={{title:"message" , tabBarLabelStyle: { fontSize: 15 },
        tabBarIcon:({focus})=>(
          <FontAwesome name="envelope" size={30}  color={focus ? "#ebebeb" : "#162DB0"} />
        )}}/> 
    </Tabs>

    </UserOnly>
  )
}

export default DashBord

const styles = StyleSheet.create({
 
})