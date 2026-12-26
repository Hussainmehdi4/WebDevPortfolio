import nodemailer from 'nodemailer'
import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'
import { createContactHandler } from '../src/server/contactHandler.js'

let limiter

function getRateLimiter() {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    throw new Error('Upstash rate limit environment variables are missing.')
  }
  if (!limiter) {
    limiter = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(5, '15 m'),
      prefix: 'portfolio-contact-form',
    })
  }
  return limiter
}

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

const handleContact = createContactHandler({
  rateLimit: (ip) => getRateLimiter().limit(ip),
  sendMail: (message) => transporter.sendMail(message),
  getConfig: () => ({
    ownerEmail: process.env.OWNER_EMAIL,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
  }),
})

export default handleContact
