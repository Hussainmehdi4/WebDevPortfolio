import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import CTASection from '../components/CTASection'
import { projects, categories } from '../data/projects'

export default function Projects() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  return (
    <>
      <Helmet>
        <title>Website Concepts — Hussain.dev</title>
        <meta
          name="description"
          content="Explore website concept inspiration for restaurants, dental clinics, healthcare, barbershops, and real estate agencies."
        />
      </Helmet>

      <div className={`min-h-screen ${isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'}`}>
        <section className={`pt-16 pb-0 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'}`}>
          <div className="max-w-7xl mx-auto pt-12">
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

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-heading font-medium transition-all duration-200 ${
                    activeCategory === cat.id
                      ? 'bg-[#C7F36B] text-[#0B0D10]'
                      : isDark
                      ? 'bg-[#1C2128] border border-[#303640] text-[#A1AAB8] hover:border-[#C7F36B]/30 hover:text-[#C7F36B]'
                      : 'bg-white border border-[#E2E8F0] text-[#64748B] hover:border-[#597D20]/30 hover:text-[#597D20]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-7xl mx-auto">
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
              <div className="text-center py-20">
                <p className={`text-lg ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                  No concepts in this category yet.
                </p>
              </div>
            )}
          </div>
        </section>

        <CTASection
          title="Want a Website in This Style?"
          subtitle="I can design and build a custom website inspired by the visual direction you like — tailored to your brand and business."
          primaryLabel="Request a Similar Website"
          primaryHref="/#contact"
          secondaryLabel="Learn About My Process"
          secondaryHref="/#process"
        />
      </div>
    </>
  )
}
