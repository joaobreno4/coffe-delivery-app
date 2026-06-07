import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'

/* ─── Constants ─────────────────────────────────────────────────────────── */

const STORAGE_KEY = '@coffee-delivery:theme-1.0.0'

/* ─── Types ─────────────────────────────────────────────────────────────── */

type ThemeMode = 'light' | 'dark'

export interface ThemeModeContextType {
  theme: ThemeMode
  toggleTheme: () => void
}

/* ─── Context ───────────────────────────────────────────────────────────── */

export const ThemeModeContext = createContext<ThemeModeContextType>(
  {} as ThemeModeContextType,
)

/* ─── Initializer — lê preferência do localStorage ─────────────────────── */

function initializeTheme(): ThemeMode {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // localStorage indisponível (ex: SSR ou modo privado restrito)
  }
  return 'light'
}

/* ─── Provider ──────────────────────────────────────────────────────────── */

interface ThemeModeProviderProps {
  children: ReactNode
}

export function ThemeModeProvider({ children }: ThemeModeProviderProps) {
  const [theme, setTheme] = useState<ThemeMode>(initializeTheme)

  /* Persiste a preferência sempre que o tema mudar */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  return (
    <ThemeModeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeModeContext.Provider>
  )
}

/* ─── Custom Hook ───────────────────────────────────────────────────────── */

export function useThemeMode(): ThemeModeContextType {
  return useContext(ThemeModeContext)
}
