import { supabaseAuthService } from '@/services/supabase/auth'

export const authService = {
  login: supabaseAuthService.signIn,
  logout: supabaseAuthService.signOut,
  forgotPassword: supabaseAuthService.resetPassword,
  resetPassword: supabaseAuthService.updatePassword,
  getCurrentSession: supabaseAuthService.getSession,
  getAuthenticatedUser: supabaseAuthService.getUser,
  onAuthStateChange: supabaseAuthService.onAuthStateChange,
}
