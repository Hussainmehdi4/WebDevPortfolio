import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function CTASection({
  title = 'Ready to Build Something Great?',
  subtitle = "Have a business idea or need a new website? Let's talk about what I can build for you.",
  primaryLabel = "Start a Project",
  primaryHref = '/#contact',
  secondaryLabel = 'View My Work',
  secondaryHref = '/projects',
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section className={`section-padding border-t ${isDark ? 'border-[#303640]' : 'border-[#E2E8F0]'}`}>
      <div className="container-width">
        <div className={`relative rounded-3xl p-10 md:p-16 overflow-hidden ${
          isDark
            ? 'bg-gradient-to-br from-[#1C2128] via-[#1C2128] to-[#15191E] border border-[#303640]'
            : 'bg-gradient-to-br from-white to-[#F1F5F9] border border-[#E2E8F0]'
        }`}>

          {/* Background accent glow */}
          <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-[#C7F36B]/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full bg-[#C7F36B]/3 blur-3xl pointer-events-none" />

          <div className="relative text-center max-w-2xl mx-auto">
            <h2 className={`font-heading font-bold mb-4 leading-tight ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}
              style={{ fontSize: 'clamp(1.6rem, 3vw, 2.5rem)' }}>
              {title}
            </h2>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
              {subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={primaryHref}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold rounded-xl hover:bg-[#d8f885] active:scale-95 transition-all duration-200"
              >
                {primaryLabel}
                <ArrowRight size={16} />
              </Link>
              <Link
                to={secondaryHref}
                className={`inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-heading font-semibold border transition-all duration-200 ${
                  isDark
                    ? 'border-[#303640] text-[#F8FAFC] hover:border-[#C7F36B]/50 hover:text-[#C7F36B]'
                    : 'border-[#E2E8F0] text-[#111827] hover:border-[#597D20]/40 hover:text-[#597D20]'
                }`}
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
