import { Moon, Sun } from "lucide-react"

import { useTheme } from "@/components/theme-provider"

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
    >
      <Sun
        size={16}
        className="absolute scale-100 opacity-100 transition-all duration-300 dark:scale-0 dark:opacity-0"
      />
      <Moon
        size={16}
        className="absolute scale-0 opacity-0 transition-all duration-300 dark:scale-100 dark:opacity-100"
      />
    </button>
  )
}
