import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail, ArrowUp, ExternalLink } from 'lucide-react'
import { siteConfig } from '../data/siteConfig'
import { useTheme } from '../hooks/useTheme'

const footerLinks = {
  Navigation: [
    { label: 'Home', to: '/' },
    { label: 'Work', to: '/projects' },
    { label: 'About', to: '/#about' },
    { label: 'Contact', to: '/#contact' },
  ],
  Services: [
    { label: 'Business Websites', to: '/#services' },
    { label: 'Restaurant Sites', to: '/#services' },
    { label: 'Clinic Websites', to: '/#services' },
    { label: 'Website Redesign', to: '/#services' },
  ],
}

export default function Footer() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const year = new Date().getFullYear()

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      className={`border-t ${
        isDark
          ? 'border-[#303640] bg-[#0B0D10]'
          : 'border-[#E2E8F0] bg-[#F8FAFC]'
      }`}
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-[#C7F36B] flex items-center justify-center">
                <span className="font-heading font-bold text-[#0B0D10] text-sm">H</span>
              </div>
              <span className={`font-heading font-semibold text-lg ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                Hussain<span className="text-[#C7F36B]">.dev</span>
              </span>
            </Link>
            <p className={`text-sm leading-relaxed max-w-sm ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
              {siteConfig.tagline} Helping restaurants, clinics, and growing businesses build their digital presence.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${
                  isDark
                    ? 'border-[#303640] text-[#A1AAB8] hover:border-[#C7F36B]/40 hover:text-[#C7F36B]'
                    : 'border-[#E2E8F0] text-[#64748B] hover:border-[#597D20]/40 hover:text-[#597D20]'
                }`}
              >
                <Github size={15} />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${
                  isDark
                    ? 'border-[#303640] text-[#A1AAB8] hover:border-[#C7F36B]/40 hover:text-[#C7F36B]'
                    : 'border-[#E2E8F0] text-[#64748B] hover:border-[#597D20]/40 hover:text-[#597D20]'
                }`}
              >
                <Linkedin size={15} />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Send email"
                className={`w-9 h-9 flex items-center justify-center rounded-lg border transition-colors ${
                  isDark
                    ? 'border-[#303640] text-[#A1AAB8] hover:border-[#C7F36B]/40 hover:text-[#C7F36B]'
                    : 'border-[#E2E8F0] text-[#64748B] hover:border-[#597D20]/40 hover:text-[#597D20]'
                }`}
              >
                <Mail size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h3 className={`font-heading font-semibold text-sm mb-4 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                {group}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className={`text-sm transition-colors ${
                        isDark
                          ? 'text-[#A1AAB8] hover:text-[#C7F36B]'
                          : 'text-[#64748B] hover:text-[#597D20]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className={`mt-14 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isDark ? 'border-[#303640]' : 'border-[#E2E8F0]'
        }`}>
          <p className={`text-xs ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
            © {year} {siteConfig.name}. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className={`flex items-center gap-1.5 text-xs transition-colors ${
              isDark
                ? 'text-[#A1AAB8] hover:text-[#C7F36B]'
                : 'text-[#64748B] hover:text-[#597D20]'
            }`}
          >
            Back to top
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
