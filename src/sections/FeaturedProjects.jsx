import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects, categories, industryCards } from '../data/projects'

export default function FeaturedProjects() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <section
      id="work"
      data-particle-stage="projects"
      className="section-padding bg-transparent"
      aria-labelledby="projects-heading"
    >
      <div className="container-width">
        <SectionHeading
          label="Inspiration"
          title="Website Concepts & Inspiration"
          subtitle="Explore the visual styles and website experiences I can create for different industries. These reference concepts illustrate potential design directions for future client projects."
          align="center"
        />

        <p className={`max-w-3xl mx-auto text-center text-xs sm:text-sm leading-relaxed -mt-6 mb-10 ${
          isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'
        }`}>
          These visuals are design references used to illustrate possible website styles. They are not presented as completed client projects or original designs.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-sm font-heading font-medium transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-[#C7F36B] text-[#0B0D10]'
                  : isDark
                  ? 'bg-[#1C2128] border border-[#303640] text-[#A1AAB8] hover:border-[#C7F36B]/30 hover:text-[#C7F36B]'
                  : 'bg-[#F1F5F9] border border-[#E2E8F0] text-[#64748B] hover:border-[#597D20]/30 hover:text-[#597D20]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className={`text-lg ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
              No concepts in this category yet.
            </p>
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            to="/projects"
            className={`inline-flex items-center gap-2 font-heading font-semibold text-sm transition-colors ${
              isDark ? 'text-[#A1AAB8] hover:text-[#C7F36B]' : 'text-[#64748B] hover:text-[#597D20]'
            }`}
          >
            View All Concepts
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mt-24">
          <SectionHeading
            label="For Your Industry"
            title='See What I Can Build<br/>for Your Business.'
            subtitle="Browse by industry to find a visual direction that matches your business type."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {industryCards.map((card, i) => (
              <motion.button
                key={card.id}
                onClick={() => {
                  setActiveCategory(card.id)
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className={`p-5 rounded-2xl border text-left transition-all duration-200 bg-gradient-to-br ${card.color} ${card.border} hover:scale-[1.02] hover:shadow-lg`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
                aria-label={`View ${card.label} concepts`}
              >
                <div className="text-3xl mb-3">{card.icon}</div>
                <h3 className={`font-heading font-semibold text-sm mb-1 ${card.accent}`}>
                  {card.label}
                </h3>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                  {card.description}
                </p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
