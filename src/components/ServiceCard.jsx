import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'

export default function ServiceCard({ service, index }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const Icon = service.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className={`group relative p-6 rounded-2xl border transition-all duration-300 cursor-default ${
        isDark
          ? 'bg-[#1C2128] border-[#303640] hover:border-[#C7F36B]/30 hover:shadow-[0_8px_30px_rgba(199,243,107,0.07)]'
          : 'bg-white border-[#E2E8F0] hover:border-[#597D20]/30 hover:shadow-md'
      }`}
    >
      {/* Icon */}
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center mb-5 ${service.bgColor}`}>
        <Icon size={20} className={service.color} strokeWidth={1.75} />
      </div>

      {/* Title */}
      <h3 className={`font-heading font-semibold text-base mb-2 transition-colors ${
        isDark
          ? 'text-[#F8FAFC] group-hover:text-[#C7F36B]'
          : 'text-[#111827] group-hover:text-[#597D20]'
      }`}>
        {service.title}
      </h3>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
        {service.description}
      </p>

      {/* Hover accent line */}
      <div className={`absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C7F36B]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </motion.div>
  )
}
