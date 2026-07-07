import { useEffect, useMemo, useState, type PropsWithChildren } from 'react'

import { AuthContext, type AuthContextValue } from '@/providers/auth-context'
import { authService } from '@/services/auth/authService'
import type { AuthSession, UserProfile } from '@/types/auth'

export function AuthProvider({ children }: PropsWithChildren) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<AuthSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isMounted = true

    const initialize = async () => {
      const [currentSession, currentUser] = await Promise.all([
        authService.getCurrentSession(),
        authService.getAuthenticatedUser(),
      ])

      if (!isMounted) return

      setSession(currentSession)
      setUser(currentUser)
      setIsLoading(false)
    }

    void initialize()

    const { data } = authService.onAuthStateChange(({ user: nextUser, session: nextSession }) => {
      setUser(nextUser)
      setSession(nextSession)
      setIsLoading(false)
    })

    return () => {
      isMounted = false
      data.subscription.unsubscribe()
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      session,
      isLoading,
      isAuthenticated: Boolean(user && session),
      login: async (email, password) => {
        const response = await authService.login(email, password)
        if (response.success) {
          setUser(response.user)
          setSession(response.session)
        }
        return { success: response.success, error: response.error }
      },
      logout: async () => {
        await authService.logout()
        setUser(null)
        setSession(null)
      },
      sendPasswordRecovery: authService.forgotPassword,
      updatePassword: authService.resetPassword,
    }),
    [isLoading, session, user],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
