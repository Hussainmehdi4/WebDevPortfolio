import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'
import { siteConfig } from '../data/siteConfig'
import {
  businessTypes,
  budgetOptions,
  contactSchema,
  serviceOptions,
} from '../data/contactSchema'

export default function ContactForm() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { website: '' },
  })

  const onSubmit = async (data) => {
    setStatus('loading')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      let result
      try {
        result = await response.json()
      } catch {
        throw new Error('The message service is temporarily unavailable. Please try again or email me directly.')
      }
      if (!response.ok) {
        throw new Error(
          typeof result?.error === 'string'
            ? result.error
            : 'We could not send your message. Please try again.',
        )
      }
      setStatus('success')
      reset()
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : 'We could not send your message. Please try again or email me directly.',
      )
      setStatus('error')
    }
  }

  const inputClass = (hasError) => `
    w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200
    ${isDark
      ? `bg-[#15191E] border ${hasError ? 'border-red-500/60' : 'border-[#303640]'} text-[#F8FAFC] placeholder-[#4A5568] focus:border-[#C7F36B]/60 focus:bg-[#1C2128]`
      : `bg-white border ${hasError ? 'border-red-400' : 'border-[#E2E8F0]'} text-[#111827] placeholder-[#CBD5E1] focus:border-[#597D20]/60 focus:bg-white`
    }
  `

  const labelClass = `block text-sm font-medium mb-1.5 ${isDark ? 'text-[#A1AAB8]' : 'text-[#64748B]'}`
  const errorClass = 'text-xs text-red-400 mt-1 flex items-center gap-1'

  if (status === 'success') {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-[#C7F36B]/15 flex items-center justify-center">
          <CheckCircle className="text-[#C7F36B]" size={32} />
        </div>
        <h3 className={`font-heading font-bold text-xl ${isDark ? 'text-[#F8FAFC]' : 'text-[#111827]'}`}>
          Message sent! Check your inbox.
        </h3>
        <button
          onClick={() => setStatus('idle')}
          className="mt-2 text-sm text-[#C7F36B] hover:underline"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot — hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <input tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="fullName" className={labelClass}>
            Full Name <span className="text-[#C7F36B]">*</span>
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="John Smith"
            autoComplete="name"
            className={inputClass(errors.fullName)}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p className={errorClass}><AlertCircle size={12} />{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address <span className="text-[#C7F36B]">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className={inputClass(errors.email)}
            {...register('email')}
          />
          {errors.email && (
            <p className={errorClass}><AlertCircle size={12} />{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Business Name + Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="businessName" className={labelClass}>
            Business Name <span className={isDark ? 'text-[#4A5568]' : 'text-[#CBD5E1]'}>(optional)</span>
          </label>
          <input
            id="businessName"
            type="text"
            placeholder="Your Business Name"
            className={inputClass(false)}
            {...register('businessName')}
          />
        </div>

        <div>
          <label htmlFor="businessType" className={labelClass}>
            Business Type <span className="text-[#C7F36B]">*</span>
          </label>
          <select
            id="businessType"
            className={inputClass(errors.businessType)}
            {...register('businessType')}
            defaultValue=""
          >
            <option value="" disabled>Select your business type</option>
            {businessTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.businessType && (
            <p className={errorClass}><AlertCircle size={12} />{errors.businessType.message}</p>
          )}
        </div>
      </div>

      {/* Service + Budget */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="serviceNeeded" className={labelClass}>
            Service Needed <span className="text-[#C7F36B]">*</span>
          </label>
          <select
            id="serviceNeeded"
            className={inputClass(errors.serviceNeeded)}
            {...register('serviceNeeded')}
            defaultValue=""
          >
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.serviceNeeded && (
            <p className={errorClass}><AlertCircle size={12} />{errors.serviceNeeded.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Estimated Budget <span className={isDark ? 'text-[#4A5568]' : 'text-[#CBD5E1]'}>(optional)</span>
          </label>
          <select
            id="budget"
            className={inputClass(false)}
            {...register('budget')}
            defaultValue=""
          >
            <option value="">Prefer not to say</option>
            {budgetOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Details */}
      <div>
        <label htmlFor="projectDetails" className={labelClass}>
          Project Details <span className="text-[#C7F36B]">*</span>
        </label>
        <textarea
          id="projectDetails"
          rows={4}
          placeholder="Tell me about your business, what you need, any specific features, your timeline, and any other details..."
          className={`${inputClass(errors.projectDetails)} resize-none`}
          {...register('projectDetails')}
        />
        {errors.projectDetails && (
          <p className={errorClass}><AlertCircle size={12} />{errors.projectDetails.message}</p>
        )}
      </div>

      {/* Error state */}
      {status === 'error' && (
        <div role="alert" className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <AlertCircle size={16} />
          {errorMessage}{' '}
          Please email me directly at{' '}
          <a href={`mailto:${siteConfig.email}`} className="underline">
            {siteConfig.email}
          </a>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#C7F36B] text-[#0B0D10] font-heading font-bold text-sm rounded-xl hover:bg-[#d8f885] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.99] transition-all duration-200"
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={16} className="animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send size={16} />
            Send Message
          </>
        )}
      </button>

    </form>
  )
}
