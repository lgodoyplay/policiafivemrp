import { env } from '@/app/env'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

export type SupabaseClientConfig = {
  url: string
  anonKey: string
}

let supabaseClient: SupabaseClient | null = null

export function getSupabaseConfig(): SupabaseClientConfig | null {
  if (!env.VITE_SUPABASE_URL || !env.VITE_SUPABASE_ANON_KEY) {
    return null
  }

  return {
    url: env.VITE_SUPABASE_URL,
    anonKey: env.VITE_SUPABASE_ANON_KEY,
  }
}

export function getSupabaseClient() {
  if (supabaseClient) return supabaseClient

  const config = getSupabaseConfig()
  if (!config) return null

  supabaseClient = createClient(config.url, config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  })

  return supabaseClient
}
