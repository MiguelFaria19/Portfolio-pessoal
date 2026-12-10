import { useEffect, useState } from 'react'

type Theme = 'dark' | 'light'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')
    return savedTheme === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const isDark = theme === 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={`Ativar modo ${isDark ? 'claro' : 'escuro'}`}
      title={`Ativar modo ${isDark ? 'claro' : 'escuro'}`}
    >
      <span className="theme-icon" aria-hidden="true">{isDark ? '☀' : '☾'}</span>
      <span className="theme-label">{isDark ? 'Claro' : 'Escuro'}</span>
    </button>
  )
}
