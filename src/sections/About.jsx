import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import SectionHeading from '../components/SectionHeading'

const skills = [
  { name: 'HTML', color: '#E34F26' },
  { name: 'CSS', color: '#264DE4' },
  { name: 'JavaScript', color: '#F7DF1E', textColor: '#111827' },
  { name: 'React', color: '#61DAFB', textColor: '#111827' },
  { name: 'Tailwind CSS', color: '#06B6D4', textColor: '#111827' },
  { name: 'Python', color: '#3776AB' },
  { name: 'Flask', color: '#000000' },
  { name: 'MySQL', color: '#4479A1' },
  { name: 'Firebase', color: '#FFCA28', textColor: '#111827' },
  { name: 'Git / GitHub', color: '#F05032' },
]

const values = [
  { emoji: '🎨', title: 'Design-First', desc: 'I care about interfaces that look good and feel right — not just working code.' },
  { emoji: '📱', title: 'Mobile-Ready', desc: 'Every website I build works beautifully on any screen size, from mobile to desktop.' },
  { emoji: '⚡', title: 'Performance', desc: 'Fast load times and optimized code because slow websites lose customers.' },
  { emoji: '🤝', title: 'Business Focus', desc: 'I understand that websites are tools for business growth — not just digital brochures.' },
]

export default function About() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section
      id="about"
      data-particle-stage="about"
      className="section-padding bg-transparent"
      aria-labelledby="about-heading"
    >
      <div className="container-width">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
          >
            <SectionHeading
              label="About Me"
              title="Developer by Skill.<br/>Problem Solver by Mindset."
              align="left"
            />

            <div className={`space-y-4 text-base leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
              <p>
                Hi, I'm <strong className={isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}>Hussain Mehdi</strong> — a web developer focused on creating practical, visually appealing digital experiences for businesses that want to grow online.
              </p>
              <p>
                I work primarily with local businesses — restaurants, dental clinics, barbershops, medical practices, and real estate agencies — who need a professional website that actually works for their customers.
              </p>
              <p>
                My approach combines clean design, user-friendly interfaces, and reliable functionality. I build websites that are easy for your team to understand and simple for your customers to use.
              </p>
              <p>
                I'm currently available for new projects. If you have a business and need a better website, I'd love to hear what you're building.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className={`p-4 rounded-xl border ${
                    isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-white'
                  }`}
                >
                  <div className="text-2xl mb-2">{v.emoji}</div>
                  <h4 className={`font-heading font-semibold text-sm mb-1 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                    {v.title}
                  </h4>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                    {v.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Skills + Profile placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            {/* Profile image placeholder */}
            <div className={`relative w-full aspect-[4/3] rounded-2xl border mb-8 flex items-center justify-center overflow-hidden ${
              isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-[#F1F5F9]'
            }`}>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-[#C7F36B]/15 border-2 border-[#C7F36B]/30 flex items-center justify-center mx-auto mb-3">
                  <span className="text-3xl">👨‍💻</span>
                </div>
                <p className={`text-sm font-heading font-medium ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>Hussain Mehdi</p>
                <p className={`text-xs mt-0.5 ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>Web Developer</p>
                <p className={`text-xs mt-3 px-4 ${isDark ? 'text-[#4A5568]' : 'text-[#CBD5E1]'}`}>
                  Replace this with your profile photo
                </p>
              </div>

              {/* Decorative dots */}
              <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#C7F36B]" />
              <div className="absolute bottom-4 left-4 w-1.5 h-1.5 rounded-full bg-[#C7F36B]/50" />
            </div>

            {/* Skills */}
            <div id="skills" data-particle-stage="skills">
              <h3 className={`font-heading font-semibold text-sm mb-4 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                Technologies I Work With
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.3 }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium font-mono"
                    style={{
                      backgroundColor: skill.color + '22',
                      color: skill.textColor || '#F8FAFC',
                      border: `1px solid ${skill.color}44`,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
