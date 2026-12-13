import { useEffect, useState, type ReactNode } from "react"
import { ThemeContext, type Theme } from "@/lib/theme"

type ThemeProviderProps = {
  children: ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "vite-ui-theme",
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem(storageKey)
    return saved === "dark" || saved === "light" || saved === "system" ? saved : defaultTheme
  })

  useEffect(() => {
    const system = window.matchMedia("(prefers-color-scheme: dark)")
    const root = document.documentElement

    function applyTheme() {
      const dark = theme === "dark" || (theme === "system" && system.matches)
      root.classList.toggle("dark", dark)
      root.classList.toggle("light", !dark)
    }

    applyTheme()
    if (theme === "system") {
      system.addEventListener("change", applyTheme)
      return () => system.removeEventListener("change", applyTheme)
    }
  }, [theme])

  return (
    <ThemeContext.Provider value={{
      theme,
      setTheme: (next) => {
        localStorage.setItem(storageKey, next)
        setTheme(next)
      },
    }}>
      {children}
    </ThemeContext.Provider>
  )
}
