import { useState } from "react"
import LoginContext from "./UserContext"

   
 export const UseContext = ({children}) => {
    const [user,setUser] = useState(null);
  return (
        <LoginContext.Provider value={{user,setUser}}>
            {children}
        </LoginContext.Provider>
  )
}
