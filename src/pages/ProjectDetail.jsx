import { useParams, Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Palette,
} from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import CTASection from '../components/CTASection'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const navigate = useNavigate()

  const project = projects.find(p => p.slug === slug)
  if (!project) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'}`}>
        <div className="text-center">
          <h1 className={`font-heading font-bold text-2xl mb-4 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
            Concept not found
          </h1>
          <Link to="/projects" className="text-[#C7F36B] hover:underline">
            View all concepts
          </Link>
        </div>
      </div>
    )
  }

  const projectIndex = projects.findIndex(p => p.slug === slug)
  const prevProject = projects[projectIndex - 1]
  const nextProject = projects[projectIndex + 1]

  return (
    <>
      <Helmet>
        <title>{project.title} — Design Inspiration | Hussain.dev</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <div className={`min-h-screen ${isDark ? 'bg-[#0B0D10]' : 'bg-[#F8FAFC]'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <button
            onClick={() => navigate(-1)}
            className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
              isDark ? 'text-[#A1AAB8] hover:text-[#C7F36B]' : 'text-[#64748B] hover:text-[#597D20]'
            }`}
          >
            <ArrowLeft size={16} />
            Back to Concepts
          </button>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            className={`w-full rounded-2xl overflow-hidden border ${
              isDark ? 'bg-[#15191E]' : 'bg-white'
            }`}
            style={{ borderColor: project.accentColor + '33' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="px-4 pt-4 pb-2 flex flex-wrap items-center gap-2">
              <span className={`text-[10px] font-heading font-semibold px-2 py-1 rounded-full border ${
                isDark
                  ? 'bg-[#0B0D10]/80 border-[#303640] text-[#A1AAB8]'
                  : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
              }`}>
                {project.inspirationBadge}
              </span>
              <span className={`text-[10px] px-2 py-1 rounded-full border ${
                isDark ? 'border-[#303640] text-[#A1AAB8]' : 'border-[#E2E8F0] text-[#64748B]'
              }`}>
                Design reference — not a live client website
              </span>
            </div>
            <img
              src={project.image}
              alt={project.imageAlt}
              loading="eager"
              decoding="async"
              className="w-full max-h-[80vh] object-contain bg-transparent"
            />
          </motion.div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 }}
              >
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span
                    className="text-xs font-heading font-semibold px-2.5 py-1 rounded-full border"
                    style={{
                      color: project.accentColor,
                      backgroundColor: project.accentColor + '18',
                      borderColor: project.accentColor + '44',
                    }}
                  >
                    {project.categoryLabel}
                  </span>
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${
                    isDark ? 'border-[#303640] text-[#A1AAB8]' : 'border-[#E2E8F0] text-[#64748B]'
                  }`}>
                    {project.badge}
                  </span>
                </div>

                <h1
                  className={`font-heading font-bold mb-3 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
                >
                  {project.title}
                </h1>
                <p className={`text-base leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                  {project.description}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 }}
              >
                <h2 className={`font-heading font-bold text-xl mb-3 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                  Design Style
                </h2>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                  {project.designStyle}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.35 }}
              >
                <h2 className={`font-heading font-bold text-xl mb-4 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                  Suggested Website Features
                </h2>
                <ul className="space-y-2.5">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle
                        size={16}
                        className="mt-0.5 shrink-0"
                        style={{ color: project.accentColor }}
                      />
                      <span className={`text-sm ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            <motion.aside
              className="space-y-5"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <div className={`p-5 rounded-2xl border ${isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-white'}`}>
                <h3 className={`font-heading font-semibold text-sm mb-3 flex items-center gap-2 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                  <Palette size={14} className="text-[#C7F36B]" />
                  Concept Details
                </h3>
                <dl className="space-y-3 text-sm">
                  <div>
                    <dt className={isDark ? 'text-[#4A5568]' : 'text-[#94A3B8]'}>Industry</dt>
                    <dd className={isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}>{project.categoryLabel}</dd>
                  </div>
                  <div>
                    <dt className={isDark ? 'text-[#4A5568]' : 'text-[#94A3B8]'}>Design style</dt>
                    <dd className={isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}>{project.designStyle}</dd>
                  </div>
                </dl>
              </div>

              <div className={`p-5 rounded-2xl border ${isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-white'}`}>
                <h3 className={`font-heading font-semibold text-sm mb-3 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                  Direction Themes
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs px-2.5 py-1 rounded-full border ${
                        isDark
                          ? 'border-[#303640] text-[#A1AAB8]'
                          : 'border-[#E2E8F0] text-[#64748B]'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className={`p-4 rounded-2xl border text-sm leading-relaxed ${
                isDark ? 'border-[#303640] bg-[#1C2128] text-[#A1AAB8]' : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]'
              }`}>
                This image is a design reference used to illustrate a possible visual direction. It is not a completed client project, original artwork claim, or a live demo of a site I built.
              </div>

              <Link
                to="/#contact"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold text-sm rounded-xl hover:bg-[#d8f885] transition-all duration-200"
              >
                Request a Similar Website
                <ArrowRight size={14} />
              </Link>
            </motion.aside>
          </div>
        </section>

        {(prevProject || nextProject) && (
          <div className={`border-t ${isDark ? 'border-[#303640]' : 'border-[#E2E8F0]'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
              <div className="flex justify-between gap-4">
                {prevProject ? (
                  <Link
                    to={`/projects/${prevProject.slug}`}
                    className={`flex items-center gap-3 group ${isDark ? 'text-[#A1AAB8] hover:text-[#F8FAFC]' : 'text-[#64748B] hover:text-[#111827]'}`}
                  >
                    <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    <div>
                      <div className="text-xs mb-0.5">Previous</div>
                      <div className="font-heading font-semibold text-sm">{prevProject.title}</div>
                    </div>
                  </Link>
                ) : <div />}

                {nextProject ? (
                  <Link
                    to={`/projects/${nextProject.slug}`}
                    className={`flex items-center gap-3 text-right group ${isDark ? 'text-[#A1AAB8] hover:text-[#F8FAFC]' : 'text-[#64748B] hover:text-[#111827]'}`}
                  >
                    <div>
                      <div className="text-xs mb-0.5">Next</div>
                      <div className="font-heading font-semibold text-sm">{nextProject.title}</div>
                    </div>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : <div />}
              </div>
            </div>
          </div>
        )}

        <CTASection
          title={`Need a ${project.categoryLabel} Website?`}
          subtitle={`I can build a custom website for your ${project.categoryLabel.toLowerCase()} inspired by this visual direction — tailored to your brand, services, and customers.`}
          primaryLabel="Request a Similar Website"
          primaryHref="/#contact"
          secondaryLabel="View All Concepts"
          secondaryHref="/projects"
        />
      </div>
    </>
  )
}
