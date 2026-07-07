import type { Session, User } from '@supabase/supabase-js'

import { getSupabaseClient } from '@/services/supabase/client'
import type { AuthResponse, AuthSession, UserProfile } from '@/types/auth'

function mapSession(session: Session | null): AuthSession | null {
  if (!session) return null

  return {
    accessToken: session.access_token,
    refreshToken: session.refresh_token,
    expiresAt: session.expires_at ?? null,
  }
}

function mapUser(user: User | null): UserProfile | null {
  if (!user) return null

  return {
    id: user.id,
    email: user.email ?? '',
    nome: (user.user_metadata?.name as string | undefined) ?? undefined,
    foto: (user.user_metadata?.avatar_url as string | undefined) ?? undefined,
    cargo: undefined,
    departamento: undefined,
    permissions: [],
  }
}

function mapError(error: unknown) {
  if (error instanceof Error) return error.message
  return 'Erro inesperado no servico de autenticacao.'
}

function getClientOrThrow() {
  const client = getSupabaseClient()
  if (!client) {
    throw new Error('Supabase nao configurado. Defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.')
  }
  return client
}

export const supabaseAuthService = {
  async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const client = getClientOrThrow()
      const { data, error } = await client.auth.signInWithPassword({ email, password })
      if (error) {
        return { success: false, user: null, session: null, error: error.message }
      }

      return {
        success: true,
        user: mapUser(data.user),
        session: mapSession(data.session),
        error: null,
      }
    } catch (error) {
      return { success: false, user: null, session: null, error: mapError(error) }
    }
  },

  async signOut(): Promise<{ success: boolean; error: string | null }> {
    try {
      const client = getClientOrThrow()
      const { error } = await client.auth.signOut()
      return { success: !error, error: error?.message ?? null }
    } catch (error) {
      return { success: false, error: mapError(error) }
    }
  },

  async resetPassword(email: string): Promise<{ success: boolean; error: string | null }> {
    try {
      const client = getClientOrThrow()
      const redirectTo = typeof window !== 'undefined' ? `${window.location.origin}/nova-senha` : undefined
      const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo })
      return { success: !error, error: error?.message ?? null }
    } catch (error) {
      return { success: false, error: mapError(error) }
    }
  },

  async updatePassword(password: string): Promise<{ success: boolean; error: string | null }> {
    try {
      const client = getClientOrThrow()
      const { error } = await client.auth.updateUser({ password })
      return { success: !error, error: error?.message ?? null }
    } catch (error) {
      return { success: false, error: mapError(error) }
    }
  },

  async getSession() {
    const client = getSupabaseClient()
    if (!client) return null

    const { data } = await client.auth.getSession()
    return mapSession(data.session)
  },

  async getUser() {
    const client = getSupabaseClient()
    if (!client) return null

    const { data } = await client.auth.getUser()
    return mapUser(data.user)
  },

  onAuthStateChange(callback: (payload: { user: UserProfile | null; session: AuthSession | null }) => void) {
    const client = getSupabaseClient()
    if (!client) {
      return { data: { subscription: { unsubscribe: () => undefined } } }
    }

    return client.auth.onAuthStateChange((_event, session) => {
      callback({ user: mapUser(session?.user ?? null), session: mapSession(session ?? null) })
    })
  },
}
