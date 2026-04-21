import { useTranslation } from 'react-i18next'
import { MdLightMode, MdDarkMode } from 'react-icons/md'
import './ThemeToggle.css'

export default function ThemeToggle({ theme, toggle }) {
  const { t } = useTranslation()
  const isDark = theme === 'dark'

  return (
    <button
      onClick={toggle}
      className="theme-toggle"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? <MdLightMode /> : <MdDarkMode />}
    </button>
  )
}