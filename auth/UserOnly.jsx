// import { useRouter } from "expo-router"
// import { useUser } from "../hooks/useUser"
// import { useEffect } from "react"

// const UserOnly = ({children}) => {
//     const { user, authChecked } = useUser()
//     const router = useRouter()

//     useEffect(() => {
//         if(authChecked && user === null){
//             router.replace('/login')
//         }
//     }, [user , authChecked])

//     if(!authChecked || !user){
//         return(
//             <Text>Loading</Text>
//         )
//     }

//     return children
// }

// export default UserOnly;




import React, { useEffect } from "react";
import { useUser } from "../hooks/useUser";
import { useRouter, Slot } from "expo-router";

export default function UserOnly({ children }) {
  const { user, authChecked } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!authChecked) return; 
    if (!user) {
      router.replace("/(auth)/login"); 
    }
  }, [authChecked, user]);

  if (!authChecked) return null; 
  if (!user) return null; 

  return children || <Slot />;
}