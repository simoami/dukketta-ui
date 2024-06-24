import React, { createContext, FC, ReactNode, useContext, useState } from 'react'
import Cookies from 'js-cookie'

type AuthContextProps = {
  loggedIn: boolean
  setLoggedIn: React.Dispatch<React.SetStateAction<boolean>>
}

const initialLoggedInState = Cookies.get('loggedIn') === 'true'
const AuthContext = createContext<AuthContextProps>({
  loggedIn: false,
  setLoggedIn: () => {},
})

// get loggedIn() {
//   return Cookies.get('loggedIn') === 'true'
// }

export const AuthProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [loggedIn, setLoggedIn] = useState(initialLoggedInState)

  return <AuthContext.Provider value={{ loggedIn, setLoggedIn }}>{children}</AuthContext.Provider>
}
export const useAuthContext = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuthContext must be inside a AuthContextProvider with a value')
  return ctx
}
