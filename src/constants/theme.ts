export const THEME_STORAGE_KEY = 'sip-theme'

export const THEMES = {
  light: 'light',
  dark: 'dark',
} as const

export type ThemeMode = (typeof THEMES)[keyof typeof THEMES]
