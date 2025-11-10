// import { useRouter } from "expo-router"
// import { useEffect, useState } from "react"
// import { useUser } from "../hooks/useUser"

// const GuestOnly = ({children}) =>{
//     const { user, authChecked } = useUser()
//         const router = useRouter()
    
//         useEffect(() => {
//             if(authChecked  && user !== null){
//                 router.replace('/Home')
//             }
//         },[user , authChecked])
    
//         if(!authChecked || user){
//             return(
//                 <Text>Loading</Text>
//             )
//         }
    
//         return children
//     }

//     export default GuestOnly





import React, { useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { useRouter, Slot } from "expo-router";

export default function GuestOnly({ children }) {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!authChecked) return;
    if (user) {
      router.replace("/(dashboard)/Home"); //
    }
  }, [authChecked, user]);

  if (!authChecked) return null; // 
  if (user) return null; // 

  return children || <Slot />;
}