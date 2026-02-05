import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import './ThemeToggle.css'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={theme === 'dark' ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
    >
      <span className="theme-toggle-icon">
        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
      </span>
    </button>
  )
}

export default ThemeToggle
