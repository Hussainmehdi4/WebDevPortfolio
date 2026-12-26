import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Circle, Sparkles } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { siteConfig } from '../data/siteConfig'

// Browser mockup decorative visual
function HeroVisual() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.div
      className="relative w-full max-w-lg mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.4 }}
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-[#C7F36B]/10 blur-3xl rounded-3xl scale-110" />

      {/* Main browser window */}
      <div className={`relative rounded-2xl border shadow-2xl overflow-hidden ${
        isDark ? 'bg-[#1C2128] border-[#303640]' : 'bg-white border-[#E2E8F0]'
      }`}>
        {/* Browser chrome */}
        <div className={`flex items-center gap-2 px-4 py-3 border-b ${isDark ? 'border-[#303640] bg-[#15191E]' : 'border-[#E2E8F0] bg-[#F8FAFC]'}`}>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#C7F36B]/70" />
          </div>
          <div className={`flex-1 mx-3 h-4 rounded-full text-[9px] flex items-center px-2 font-mono ${
            isDark ? 'bg-[#0B0D10] text-[#4A5568]' : 'bg-white border border-[#E2E8F0] text-[#CBD5E1]'
          }`}>
            yourbusiness.com
          </div>
        </div>

        {/* Restaurant card mockup */}
        <div className="p-4 space-y-3">
          <div className="w-full h-32 rounded-xl bg-gradient-to-br from-orange-900/40 to-orange-600/20 flex items-center justify-center relative overflow-hidden">
            <span className="text-5xl">🍽️</span>
            <div className="absolute bottom-3 left-3 right-3">
              <div className="h-2 bg-white/20 rounded-full w-3/4" />
              <div className="h-1.5 bg-white/10 rounded-full w-1/2 mt-1" />
            </div>
          </div>

          <div className="flex gap-2">
            {['Menu', 'Reserve', 'Order'].map((tab, i) => (
              <div key={tab} className={`flex-1 h-7 rounded-lg flex items-center justify-center text-[10px] font-medium ${
                i === 0
                  ? 'bg-[#C7F36B]/20 text-[#C7F36B] border border-[#C7F36B]/30'
                  : isDark ? 'bg-[#0B0D10] text-[#4A5568] border border-[#303640]' : 'bg-[#F1F5F9] text-[#CBD5E1] border border-[#E2E8F0]'
              }`}>
                {tab}
              </div>
            ))}
          </div>

          <div className="space-y-2">
            {['Appetizers', 'Main Course', 'Desserts'].map((item) => (
              <div key={item} className={`flex items-center justify-between p-2.5 rounded-lg ${isDark ? 'bg-[#15191E]' : 'bg-[#F8FAFC]'}`}>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-orange-500/20" />
                  <div className={`h-2 w-20 rounded-full ${isDark ? 'bg-[#303640]' : 'bg-[#E2E8F0]'}`} />
                </div>
                <div className="h-2 w-10 rounded-full bg-orange-500/40" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating cards */}
      <motion.div
        className={`absolute -top-4 -right-4 px-3 py-2 rounded-xl border shadow-lg text-xs font-medium flex items-center gap-2 ${
          isDark ? 'bg-[#1C2128] border-[#303640] text-[#F8FAFC]' : 'bg-white border-[#E2E8F0] text-[#111827]'
        }`}
        animate={{ y: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-[#C7F36B]">✦</span>
        Mobile-First Design
      </motion.div>

      <motion.div
        className={`absolute -bottom-4 -left-4 px-3 py-2 rounded-xl border shadow-lg text-xs font-medium flex items-center gap-2 ${
          isDark ? 'bg-[#1C2128] border-[#303640] text-[#F8FAFC]' : 'bg-white border-[#E2E8F0] text-[#111827]'
        }`}
        animate={{ y: [2, -2, 2] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="text-green-400">●</span>
        Fast & Optimized
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      data-particle-stage="hero"
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-transparent"
      aria-label="Hero section"
    >
      {/* Background radial glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-[#C7F36B]/5 blur-[100px]" />
        <div className="absolute top-3/4 left-1/4 w-[300px] h-[300px] rounded-full bg-[#C7F36B]/3 blur-[80px]" />
      </div>

      {/* Grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(${isDark ? 'rgba(248,250,252,1)' : 'rgba(0,0,0,1)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(248,250,252,1)' : 'rgba(0,0,0,1)'} 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Copy */}
          <div>
            {/* Availability badge */}
            {siteConfig.available && (
              <motion.div
                className="inline-flex items-center gap-2 mb-8"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <span className={`inline-flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-full border ${
                  isDark
                    ? 'border-[#C7F36B]/30 bg-[#C7F36B]/10 text-[#C7F36B]'
                    : 'border-[#597D20]/30 bg-[#597D20]/10 text-[#597D20]'
                }`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C7F36B] animate-pulse" />
                  {siteConfig.availabilityText}
                </span>
              </motion.div>
            )}

            {/* Headline */}
            <motion.h1
              className={`font-heading font-bold leading-tight mb-6 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}
              style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', letterSpacing: '-0.03em' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Your Business{' '}
              <span className="relative">
                <span className="text-[#C7F36B]">Deserves</span>
              </span>
              <br />a Better Website.
            </motion.h1>

            {/* Supporting text */}
            <motion.p
              className={`text-base md:text-lg leading-relaxed mb-8 max-w-lg ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              I create modern, responsive websites that help{' '}
              <strong className={isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}>restaurants, clinics, and growing businesses</strong>{' '}
              build trust, attract customers, and simplify bookings.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold text-sm rounded-xl hover:bg-[#d8f885] active:scale-95 transition-all duration-200 shadow-lg shadow-[#C7F36B]/20"
              >
                Explore My Work
                <ArrowRight size={16} />
              </Link>
              <button
                onClick={() => handleScrollToSection('contact')}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 font-heading font-semibold text-sm rounded-xl border transition-all duration-200 active:scale-95 ${
                  isDark
                    ? 'border-[#303640] text-[#F8FAFC] hover:border-[#C7F36B]/50 hover:text-[#C7F36B]'
                    : 'border-[#E2E8F0] text-[#111827] hover:border-[#597D20]/40 hover:text-[#597D20]'
                }`}
              >
                Start a Project
              </button>
            </motion.div>

            {/* Industry pills */}
            <motion.div
              className="flex flex-wrap gap-2 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span className={`text-xs ${isDark ? 'text-[#4A5568]' : 'text-[#CBD5E1]'}`}>I specialize in:</span>
              {['Restaurants', 'Dental Clinics', 'Medical Clinics', 'Salons', 'Real Estate'].map((industry) => (
                <span
                  key={industry}
                  className={`text-xs px-2.5 py-1 rounded-full border ${
                    isDark
                      ? 'border-[#303640] text-[#A1AAB8]'
                      : 'border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  {industry}
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right: Visual */}
          <div className="hidden lg:flex justify-center">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
