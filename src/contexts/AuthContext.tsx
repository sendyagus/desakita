import { createContext, useContext, useEffect, useState } from 'react'
import { api, ApiUser, getToken, setToken } from '../lib/api'

interface AuthContextType {
  user: ApiUser | null
  loading: boolean
  signUp: (email: string, password: string, fullName: string) => Promise<ApiUser>
  signIn: (email: string, password: string) => Promise<ApiUser>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<ApiUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = getToken()
    if (!token) {
      setLoading(false)
      return
    }

    api
      .me()
      .then(({ user }) => setUser(user))
      .catch(() => {
        setToken(null)
        setUser(null)
      })
      .finally(() => setLoading(false))
  }, [])

  const signUp = async (email: string, password: string, fullName: string) => {
    const { user, token } = await api.register(fullName, email, password)
    setToken(token)
    setUser(user)
    return user
  }

  const signIn = async (email: string, password: string) => {
    const { user, token } = await api.login(email, password)
    setToken(token)
    setUser(user)
    return user
  }

  const signOut = async () => {
    try {
      if (getToken()) {
        await api.logout()
      }
    } finally {
      setToken(null)
      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, signUp, signIn, signOut }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
