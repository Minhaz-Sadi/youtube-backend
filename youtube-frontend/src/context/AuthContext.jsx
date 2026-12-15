import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // when the app opens, ask the backend: am I already logged in?
  useEffect(() => {
    api
      .get('/users/get-current-user')
      .then((res) => setUser(res.data.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const login = async (identifier, password) => {
    const res = await api.post('/users/login', {
      email: identifier,
      username: identifier,
      password,
    })
    setUser(res.data.data.user)
  }

const logout = async () => {
  try {
    await api.post('/users/logout')
  } finally {
    setUser(null)
  }
}

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}