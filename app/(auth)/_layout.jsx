import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Slot, Stack } from 'expo-router'
import { useUser } from '../../hooks/useUser'
import GuestOnly from '../../auth/GuestOnly'

const Authlayout = () => {

  const { user } = useUser()
  console.log(user)
  
  return (
<GuestOnly>
    
      {/* <Stack>
          <Stack.Screen name='login' />
      </Stack> */}
      <Slot />

</GuestOnly>
)
}

export default Authlayout

const styles = StyleSheet.create({
    continue : {
    flex:1,
    alignItems:'center',
    justifyContent:"center"
  }
})