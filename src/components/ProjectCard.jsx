import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function ProjectCard({ project, index }) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const updatePointerPosition = (event) => {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width
    const y = (event.clientY - bounds.top) / bounds.height
    event.currentTarget.style.setProperty('--spotlight-x', `${x * 100}%`)
    event.currentTarget.style.setProperty('--spotlight-y', `${y * 100}%`)
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 5}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 5}deg`)
  }

  const resetPointerPosition = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: 'easeOut' }}
      className={`project-card group relative flex flex-col rounded-2xl border overflow-hidden transition-all duration-300 ${
        isDark
          ? 'bg-[#1C2128] border-[#303640] hover:border-[#C7F36B]/30 hover:shadow-[0_12px_40px_rgba(199,243,107,0.06)]'
          : 'bg-white border-[#E2E8F0] hover:border-[#597D20]/30 hover:shadow-xl'
      }`}
      onPointerMove={updatePointerPosition}
      onPointerLeave={resetPointerPosition}
    >
      <div className="project-card-spotlight" aria-hidden="true" />
      <div className="project-card-tilt">
        <div
          className="relative overflow-hidden h-56 sm:h-64"
          style={{ backgroundColor: project.mockupBg }}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            loading={index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 opacity-70 transition-opacity duration-300 group-hover:opacity-40" />

          <div className="absolute top-3 left-3 z-10">
            <span className={`text-[10px] font-heading font-semibold px-2 py-1 rounded-full border backdrop-blur-sm ${
              isDark
                ? 'bg-[#0B0D10]/80 border-[#303640] text-[#A1AAB8]'
                : 'bg-white/90 border-[#E2E8F0] text-[#64748B]'
            }`}>
              {project.inspirationBadge}
            </span>
          </div>

          <div className="absolute top-3 right-3 z-10">
            <span
              className="text-[10px] font-heading font-semibold px-2 py-1 rounded-full backdrop-blur-sm"
              style={{
                backgroundColor: project.accentColor + '22',
                color: project.accentColor,
                border: `1px solid ${project.accentColor}44`,
              }}
            >
              {project.categoryLabel}
            </span>
          </div>
        </div>

        <div className="flex flex-col flex-1 p-5">
          <p className="text-[11px] font-heading font-semibold uppercase tracking-wide mb-1.5" style={{ color: project.accentColor }}>
            {project.categoryLabel}
          </p>

          <h3 className={`font-heading font-bold text-lg mb-1.5 transition-colors ${
            isDark ? 'text-[#F8FAFC] group-hover:text-[#C7F36B]' : 'text-[#111827] group-hover:text-[#597D20]'
          }`}>
            {project.title}
          </h3>

          <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
            {project.description}
          </p>

          <div className="flex items-center gap-3 mt-auto">
            <Link
              to={`/projects/${project.slug}`}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-heading font-semibold transition-all duration-200 ${
                isDark
                  ? 'bg-[#303640]/60 text-[#F8FAFC] hover:bg-[#C7F36B]/15 hover:text-[#C7F36B] border border-[#303640] hover:border-[#C7F36B]/30'
                  : 'bg-[#F1F5F9] text-[#111827] hover:bg-[#597D20]/10 hover:text-[#597D20] border border-[#E2E8F0]'
              }`}
            >
              View Concept
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
