/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react"
import { readStorageJson } from "../utils/storage"

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    readStorageJson("prepai_user", null)
  )

  const login = (userData) => {
    localStorage.setItem("prepai_user", JSON.stringify(userData))
    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem("prepai_user")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
