import { createContext } from 'react'

import type { AuthSession, UserProfile } from '@/types/auth'

export type AuthContextValue = {
  user: UserProfile | null
  session: AuthSession | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error: string | null }>
  logout: () => Promise<void>
  sendPasswordRecovery: (email: string) => Promise<{ success: boolean; error: string | null }>
  updatePassword: (password: string) => Promise<{ success: boolean; error: string | null }>
}

export const AuthContext = createContext<AuthContextValue | null>(null)
