import { motion } from 'framer-motion'
import { useTheme } from '../hooks/useTheme'
import SectionHeading from '../components/SectionHeading'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We discuss your business, goals, target audience, and website requirements. I ask the right questions to understand exactly what you need.',
    icon: '🔍',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'I create a clear visual direction and user-friendly page layouts tailored to your brand and your customers\'s expectations.',
    icon: '🎨',
  },
  {
    number: '03',
    title: 'Development',
    description:
      'I build a responsive, functional website, test it across devices and browsers, and ensure everything works reliably.',
    icon: '⚙️',
  },
  {
    number: '04',
    title: 'Launch & Support',
    description:
      'I help you launch the website and provide agreed post-launch support — so your site stays current and working after going live.',
    icon: '🚀',
  },
]

export default function Process() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <section
      id="process"
      className="section-padding bg-transparent"
      aria-labelledby="process-heading"
    >
      <div className="container-width">
        <SectionHeading
          label="How I Work"
          title="From Idea to Launch."
          subtitle="A straightforward four-step process designed to be clear and stress-free — even if you've never worked with a web developer before."
          align="center"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop only) */}
          <div className={`absolute top-10 left-[12.5%] right-[12.5%] h-px hidden lg:block ${
            isDark ? 'bg-gradient-to-r from-transparent via-[#303640] to-transparent' : 'bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent'
          }`} />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              className={`relative flex flex-col items-center text-center p-6 rounded-2xl border ${
                isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-[#F8FAFC]'
              }`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
            >
              {/* Step number */}
              <div className="relative mb-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl border ${
                  isDark ? 'border-[#303640] bg-[#15191E]' : 'border-[#E2E8F0] bg-white'
                }`}>
                  {step.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#C7F36B] flex items-center justify-center">
                  <span className="text-[10px] font-heading font-bold text-[#0B0D10]">{step.number}</span>
                </div>
              </div>

              <h3 className={`font-heading font-bold text-base mb-2 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                {step.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
