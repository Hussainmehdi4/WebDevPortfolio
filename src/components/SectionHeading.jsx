import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

/**
 * Reusable section heading component.
 * @param {string} label - Small eyebrow label above the heading
 * @param {string} title - Main heading text (supports HTML via dangerouslySetInnerHTML)
 * @param {string} subtitle - Optional supporting paragraph
 * @param {string} align - 'left' | 'center'
 */
export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <motion.div
      className={`flex flex-col gap-3 mb-12 md:mb-16 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-heading font-semibold tracking-widest uppercase text-[#C7F36B]">
          <span className="w-5 h-px bg-[#C7F36B]" />
          {label}
          <span className="w-5 h-px bg-[#C7F36B]" />
        </span>
      )}

      <h2
        className={`font-heading font-bold leading-tight tracking-tight ${
          isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'
        }`}
        style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
        dangerouslySetInnerHTML={typeof title === 'string' ? { __html: title } : undefined}
      >
        {typeof title !== 'string' ? title : undefined}
      </h2>

      {subtitle && (
        <p
          className={`max-w-2xl leading-relaxed ${
            isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'
          }`}
          style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.1rem)' }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
