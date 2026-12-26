import { useTheme } from '../hooks/useTheme'
import { Sun, Moon } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ThemeToggle({ className = '' }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className={`relative w-10 h-10 flex items-center justify-center rounded-xl border transition-colors duration-200 ${
        isDark
          ? 'border-[#303640] bg-[#1C2128] hover:border-[#C7F36B]/40 text-[#A1AAB8] hover:text-[#C7F36B]'
          : 'border-[#E2E8F0] bg-white hover:border-[#597D20]/40 text-[#64748B] hover:text-[#597D20]'
      } ${className}`}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.05 }}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -30, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        exit={{ rotate: 30, opacity: 0, scale: 0.7 }}
        transition={{ duration: 0.2 }}
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </motion.div>
    </motion.button>
  )
}
