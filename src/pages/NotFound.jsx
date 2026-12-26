import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { Home, ArrowLeft } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function NotFound() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <>
      <Helmet>
        <title>404 — Page Not Found | Hussain.dev</title>
      </Helmet>

      <div className={`min-h-screen flex items-center justify-center px-4 ${isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'}`}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 404 number */}
          <div
            className="font-heading font-bold leading-none mb-6 text-[#C7F36B]/20 select-none"
            style={{ fontSize: 'clamp(6rem, 20vw, 12rem)' }}
            aria-hidden="true"
          >
            404
          </div>

          <h1 className={`font-heading font-bold text-2xl mb-3 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
            Page Not Found
          </h1>
          <p className={`text-sm mb-8 max-w-sm mx-auto ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold text-sm rounded-xl hover:bg-[#d8f885] transition-all"
            >
              <Home size={15} />
              Go Home
            </Link>
            <Link
              to="/projects"
              className={`inline-flex items-center gap-2 px-6 py-3 font-heading font-semibold text-sm rounded-xl border transition-all ${
                isDark
                  ? 'border-[#303640] text-[#F8FAFC] hover:border-[#C7F36B]/40'
                  : 'border-[#E2E8F0] text-[#111827] hover:border-[#597D20]/40'
              }`}
            >
              View Projects
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
