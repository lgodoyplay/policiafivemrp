import {
  type PropsWithChildren,
  useCallback,
  useEffect,
  useMemo,
} from 'react'

import { THEMES, THEME_STORAGE_KEY, type ThemeMode } from '@/constants/theme'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { ThemeContext } from '@/providers/theme-context'

function resolveInitialTheme(): ThemeMode {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  return prefersDark ? THEMES.dark : THEMES.light
}

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setTheme] = useLocalStorage<ThemeMode>(
    THEME_STORAGE_KEY,
    resolveInitialTheme(),
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(theme === THEMES.dark ? THEMES.light : THEMES.dark)
  }, [setTheme, theme])

  const value = useMemo(
    () => ({
      theme,
      toggleTheme,
      setTheme,
    }),
    [setTheme, theme, toggleTheme],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
