import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import { siteConfig } from '../data/siteConfig'
import { useTheme } from '../hooks/useTheme'
import { useScrollProgress } from '../hooks/useScrollProgress'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const location = useLocation()
  const progress = useScrollProgress()

  // Detect scroll to apply blur background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('')
      return undefined
    }

    const sections = ['hero', 'services', 'work', 'about', 'contact']
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, {
      rootMargin: '-25% 0px -60% 0px',
      threshold: [0, 0.25, 0.5, 0.75, 1],
    })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [location.pathname])

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const isActiveLink = (href) => {
    if (href === '/') return location.pathname === '/' && activeSection === 'hero'
    if (href === '/projects') {
      return location.pathname.startsWith('/projects') ||
        (location.pathname === '/' && activeSection === 'work')
    }
    if (href.startsWith('/#')) {
      return location.pathname === '/' && activeSection === href.replace('/#', '')
    }
    return location.pathname.startsWith(href)
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[var(--accent)] z-[100]"
        style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Page scroll progress"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'navbar-scrolled' : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <Link
              to="/"
              className="flex items-center gap-2 group"
              aria-label="Hussain.dev — Home"
            >
              <div className="w-8 h-8 rounded-lg bg-[#C7F36B] flex items-center justify-center">
                <span className="font-heading font-bold text-[#0B0D10] text-sm">H</span>
              </div>
              <span className={`font-heading font-semibold text-lg transition-colors ${
                isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'
              }`}>
                Hussain<span className="text-[#C7F36B]">.dev</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-1" role="list">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  {link.href.startsWith('/#') ? (
                    <Link
                      to={link.href}
                      className={`relative px-4 py-2 text-sm font-medium font-body rounded-lg transition-colors duration-200 ${
                        isActiveLink(link.href)
                          ? isDark ? 'text-[#C7F36B]' : 'text-[#597D20]'
                          : isDark
                          ? 'text-[#A1AAB8] hover:text-[#F8FAFC]'
                          : 'text-[#64748B] hover:text-[#111827]'
                      }`}
                    >
                      {link.label}
                      {isActiveLink(link.href) && (
                        <motion.span
                          className="absolute bottom-0 left-4 right-4 h-px bg-[#C7F36B]"
                          layoutId="nav-underline"
                        />
                      )}
                    </Link>
                  ) : (
                    <Link
                      to={link.href}
                      className={`relative px-4 py-2 text-sm font-medium font-body rounded-lg transition-colors duration-200 inline-block ${
                        isActiveLink(link.href)
                          ? isDark ? 'text-[#C7F36B]' : 'text-[#597D20]'
                          : isDark
                          ? 'text-[#A1AAB8] hover:text-[#F8FAFC]'
                          : 'text-[#64748B] hover:text-[#111827]'
                      }`}
                    >
                      {link.label}
                      {isActiveLink(link.href) && (
                        <motion.span
                          className="absolute bottom-0 left-4 right-4 h-px bg-[#C7F36B]"
                          layoutId="nav-underline"
                        />
                      )}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              {/* Let's Talk CTA */}
              <Link
                to="/#contact"
                className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 bg-[#C7F36B] text-[#0B0D10] font-heading font-semibold text-sm rounded-xl hover:bg-[#d8f885] active:scale-95 transition-all duration-200"
              >
                <Zap size={14} />
                Let's Talk
              </Link>

              {/* Mobile menu button */}
              <motion.button
                onClick={() => setIsOpen(!isOpen)}
                className={`md:hidden w-10 h-10 flex items-center justify-center rounded-xl border transition-colors ${
                  isDark
                    ? 'border-[#303640] bg-[#1C2128] text-[#F8FAFC]'
                    : 'border-[#E2E8F0] bg-white text-[#111827]'
                }`}
                aria-label={isOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isOpen}
                aria-controls="mobile-menu"
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isOpen ? 'close' : 'open'}
                    initial={{ rotate: -30, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 30, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {isOpen ? <X size={18} /> : <Menu size={18} />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-label="Mobile navigation menu"
              className={`md:hidden fixed inset-0 top-16 z-40 ${
                isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'
              }`}
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween', duration: 0.25 }}
            >
              <nav className="flex flex-col h-full px-6 pt-8 pb-safe">
                <ul className="flex flex-col gap-2" role="list">
                  {siteConfig.navLinks.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1 }}
                    >
                      {link.href.startsWith('/#') ? (
                        <Link
                          to={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`block w-full text-left px-4 py-4 text-xl font-heading font-semibold rounded-xl transition-colors ${
                            isActiveLink(link.href)
                              ? isDark ? 'bg-[#1C2128] text-[#C7F36B]' : 'bg-[#F1F5F9] text-[#597D20]'
                              : isDark
                                ? 'text-[#F8FAFC] hover:bg-[#1C2128] hover:text-[#C7F36B]'
                                : 'text-[#111827] hover:bg-[#F1F5F9] hover:text-[#597D20]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      ) : (
                        <Link
                          to={link.href}
                          onClick={() => setIsOpen(false)}
                          className={`block px-4 py-4 text-xl font-heading font-semibold rounded-xl transition-colors ${
                            isActiveLink(link.href)
                              ? isDark ? 'bg-[#1C2128] text-[#C7F36B]' : 'bg-[#F1F5F9] text-[#597D20]'
                              : isDark
                                ? 'text-[#F8FAFC] hover:bg-[#1C2128] hover:text-[#C7F36B]'
                                : 'text-[#111827] hover:bg-[#F1F5F9] hover:text-[#597D20]'
                          }`}
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-auto pb-8">
                  <Link
                    to="/#contact"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-4 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold text-lg rounded-2xl"
                  >
                    <Zap size={18} />
                    Let's Talk
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Spacer for fixed navbar */}
      <div className="h-16" aria-hidden="true" />
    </>
  )
}
