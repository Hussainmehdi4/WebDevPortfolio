import { contactSchema } from '../data/contactSchema.js'

const MAX_BODY_BYTES = 12 * 1024

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export function createContactMessages(data, ownerEmail, senderEmail) {
  const visitorName = escapeHtml(data.fullName)
  const service = escapeHtml(data.serviceNeeded)

  const visitorText = [
    `Hi ${data.fullName},`,
    '',
    `Thanks for reaching out about ${data.serviceNeeded}.`,
    "I'll review your inquiry and reply within 1-2 business days.",
    '',
    'Hussain Mehdi',
  ].join('\n')
  const visitorHtml = [
    `<p>Hi ${visitorName},</p>`,
    `<p>Thanks for reaching out about <strong>${service}</strong>.</p>`,
    "<p>I'll review your inquiry and reply within 1-2 business days.</p>",
    '<p>Hussain Mehdi</p>',
  ].join('')

  const fields = [
    ['Full Name', data.fullName],
    ['Email Address', data.email],
    ['Business Name', data.businessName || 'Not provided'],
    ['Business Type', data.businessType],
    ['Service Needed', data.serviceNeeded],
    ['Estimated Budget', data.budget || 'Not provided'],
    ['Project Details', data.projectDetails],
  ]

  const ownerText = fields.map(([label, value]) => `${label}:\n${value}`).join('\n\n')
  const ownerHtml = fields
    .map(([label, value]) => {
      const safeValue = escapeHtml(value).replace(/\r?\n/g, '<br>')
      return `<tr><th align="left" valign="top">${escapeHtml(label)}</th><td>${safeValue}</td></tr>`
    })
    .join('')

  return [
    {
      from: { name: 'Hussain Mehdi', address: senderEmail },
      to: data.email,
      subject: 'Thanks, I received your message',
      text: visitorText,
      html: visitorHtml,
    },
    {
      from: { name: 'Hussain.dev Contact Form', address: senderEmail },
      to: ownerEmail,
      replyTo: data.email,
      subject: 'New portfolio contact form submission',
      text: ownerText,
      html: `<table cellpadding="8" cellspacing="0" border="1">${ownerHtml}</table>`,
    },
  ]
}

export function createContactHandler({ rateLimit, sendMail, getConfig }) {
  return async function handleContact(req, res) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST')
      return res.status(405).json({ error: 'Method not allowed.' })
    }

    const config = getConfig()
    if (!config?.ownerEmail || !config?.smtpUser || !config?.smtpPass) {
      return res.status(503).json({ error: 'Email service is not configured yet. Please email me directly.' })
    }

    let body
    try {
      body = req.body
      if (Buffer.byteLength(JSON.stringify(body ?? null), 'utf8') > MAX_BODY_BYTES) {
        return res.status(413).json({ error: 'Your message is too large. Please shorten the project details.' })
      }
    } catch {
      return res.status(400).json({ error: 'Please submit a valid form.' })
    }

    const clientIp = req.headers['x-real-ip'] ||
      String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
      'unknown'

    let rateLimitResult
    try {
      rateLimitResult = await rateLimit(clientIp)
    } catch (error) {
      console.error('Contact form rate limiter failed:', error)
      return res.status(503).json({ error: 'The form is temporarily unavailable. Please try again shortly.' })
    }

    if (!rateLimitResult.success) {
      const retryAfter = Math.max(1, Math.ceil((rateLimitResult.reset - Date.now()) / 1000))
      res.setHeader('Retry-After', String(retryAfter))
      return res.status(429).json({ error: 'Too many messages. Please try again later.' })
    }

    const parsed = contactSchema.safeParse(body)
    if (!parsed.success) {
      return res.status(400).json({
        error: 'Please check the form fields and try again.',
        fields: parsed.error.flatten().fieldErrors,
      })
    }
    if (parsed.data.website) {
      return res.status(400).json({ error: 'Please submit a valid form.' })
    }

    const ownerEmail = contactSchema.shape.email.safeParse(config.ownerEmail)
    const senderEmail = contactSchema.shape.email.safeParse(config.smtpUser)
    if (!ownerEmail.success || !senderEmail.success) {
      return res.status(503).json({ error: 'Email service is not configured yet. Please email me directly.' })
    }

    try {
      const messages = createContactMessages(
        parsed.data,
        ownerEmail.data,
        senderEmail.data,
      )
      const results = await Promise.allSettled(messages.map((message) => sendMail(message)))
      if (results.some((result) => result.status === 'rejected')) {
        const failure = results.find((result) => result.status === 'rejected')
        throw failure.reason
      }
    } catch (error) {
      console.error('Contact form email delivery failed:', error)
      return res.status(502).json({ error: 'We could not send your message. Please try again or email me directly.' })
    }

    return res.status(200).json({ message: 'Message sent! Check your inbox.' })
  }
}
