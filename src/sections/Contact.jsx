import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, MessageCircle, Copy, CheckCircle } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import SectionHeading from '../components/SectionHeading'
import ContactForm from '../components/ContactForm'
import { siteConfig } from '../data/siteConfig'

export default function Contact() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback: select text
    }
  }

  const contactLinks = [
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: 'Chat directly',
      href: `https://wa.me/${siteConfig.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`,
      external: true,
      color: 'text-green-400',
      bg: 'bg-green-400/10',
      border: 'border-green-400/20',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'View my code',
      href: siteConfig.github,
      external: true,
      color: isDark ? 'text-[#F8FAFC]' : 'text-[#111827]',
      bg: isDark ? 'bg-[#303640]/60' : 'bg-[#F1F5F9]',
      border: isDark ? 'border-[#303640]' : 'border-[#E2E8F0]',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect professionally',
      href: siteConfig.linkedin,
      external: true,
      color: 'text-sky-400',
      bg: 'bg-sky-400/10',
      border: 'border-sky-400/20',
    },
  ]

  return (
    <section
      id="contact"
      data-particle-stage="contact"
      className="section-padding bg-transparent"
      aria-labelledby="contact-heading"
    >
      <div className="container-width">
        <SectionHeading
          label="Get in Touch"
          title="Let's Build Something Great."
          subtitle="Have a business that needs a modern website? Tell me what you're looking for and let's discuss how I can help."
          align="center"
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

          {/* Left sidebar: contact info */}
          <motion.div
            className="lg:col-span-2 flex flex-col gap-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
          >
            <div className={`p-6 rounded-2xl border ${isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-white'}`}>
              <h3 className={`font-heading font-semibold mb-1 ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
                Ready to start?
              </h3>
              <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                Fill in the form and I'll usually respond within 24 hours. Alternatively, reach me directly below.
              </p>

              {/* Email copy */}
              <div className={`flex items-center justify-between p-3 rounded-xl mb-4 ${isDark ? 'bg-[#15191E] border border-[#303640]' : 'bg-[#F8FAFC] border border-[#E2E8F0]'}`}>
                <div className="flex items-center gap-2 min-w-0">
                  <Mail size={14} className="text-[#C7F36B] shrink-0" />
                  <span className={`text-sm font-mono truncate ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                    {siteConfig.email}
                  </span>
                </div>
                <button
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className={`ml-2 p-1.5 rounded-lg transition-colors shrink-0 ${
                    copied
                      ? 'text-[#C7F36B]'
                      : isDark ? 'text-[#A1AAB8] hover:text-[#C7F36B]' : 'text-[#64748B] hover:text-[#597D20]'
                  }`}
                >
                  {copied ? <CheckCircle size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Contact links */}
              <div className="flex flex-col gap-2">
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className={`flex items-center gap-3 p-3 rounded-xl border transition-all duration-200 hover:scale-[1.01] ${link.bg} ${link.border}`}
                  >
                    <link.icon size={16} className={link.color} />
                    <div>
                      <div className={`text-sm font-medium ${link.color}`}>{link.label}</div>
                      <div className={`text-xs ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>{link.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Response time */}
            <div className={`p-4 rounded-2xl border ${isDark ? 'border-[#C7F36B]/20 bg-[#C7F36B]/5' : 'border-[#597D20]/20 bg-[#597D20]/5'}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#C7F36B] animate-pulse" />
                <span className={`text-xs font-heading font-semibold ${isDark ? 'text-[#C7F36B]' : 'text-[#597D20]'}`}>
                  {siteConfig.availabilityText}
                </span>
              </div>
              <p className={`text-xs ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`}>
                I typically respond within 24 hours. For urgent inquiries, reach me on WhatsApp.
              </p>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className={`lg:col-span-3 p-6 md:p-8 rounded-2xl border ${
              isDark ? 'border-[#303640] bg-[#1C2128]' : 'border-[#E2E8F0] bg-white'
            }`}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
