import assert from 'node:assert/strict'
import test from 'node:test'
import { createContactHandler } from '../src/server/contactHandler.js'

const validSubmission = {
  fullName: '<Hussain>',
  email: 'visitor@example.com',
  businessName: 'Example Co.',
  businessType: 'Other',
  serviceNeeded: 'Business Website',
  budget: '',
  projectDetails: 'A private project detail that belongs only in the owner email.',
  website: '',
}

function createResponse() {
  return {
    headers: {},
    statusCode: 200,
    status(code) {
      this.statusCode = code
      return this
    },
    setHeader(name, value) {
      this.headers[name] = value
    },
    json(body) {
      this.body = body
      return this
    },
  }
}

async function submit(body, { allowed = true } = {}) {
  const sentMessages = []
  let limitedIp
  const handler = createContactHandler({
    rateLimit: async (ip) => {
      limitedIp = ip
      return { success: allowed, reset: Date.now() + 60_000 }
    },
    sendMail: async (message) => sentMessages.push(message),
    getConfig: () => ({
      ownerEmail: 'owner@example.com',
      smtpUser: 'sender@example.com',
      smtpPass: 'configured',
    }),
  })
  const req = {
    method: 'POST',
    headers: { 'x-real-ip': '203.0.113.10' },
    body,
  }
  const res = createResponse()
  await handler(req, res)
  return { res, sentMessages, limitedIp }
}

test('sends a private visitor confirmation and complete owner notification', async () => {
  const { res, sentMessages, limitedIp } = await submit(validSubmission)

  assert.equal(res.statusCode, 200)
  assert.equal(res.body.message, 'Message sent! Check your inbox.')
  assert.equal(limitedIp, '203.0.113.10')
  assert.equal(sentMessages.length, 2)

  const [visitorMessage, ownerMessage] = sentMessages
  assert.equal(visitorMessage.to, validSubmission.email)
  assert.equal(visitorMessage.subject, 'Thanks, I received your message')
  assert.match(visitorMessage.html, /&lt;Hussain&gt;/)
  assert.match(visitorMessage.text, /Business Website/)
  assert.doesNotMatch(visitorMessage.text, /private project detail/)
  assert.doesNotMatch(visitorMessage.html, /private project detail/)

  assert.equal(ownerMessage.to, 'owner@example.com')
  assert.equal(ownerMessage.replyTo, validSubmission.email)
  assert.match(ownerMessage.text, /private project detail/)
  assert.match(ownerMessage.html, /&lt;Hussain&gt;/)
  assert.doesNotMatch(ownerMessage.html, /<Hussain>/)
})

test('rejects invalid submissions before sending email', async () => {
  const { res, sentMessages } = await submit({
    ...validSubmission,
    email: 'not-an-email',
  })

  assert.equal(res.statusCode, 400)
  assert.ok(res.body.fields.email)
  assert.equal(sentMessages.length, 0)
})

test('rejects a filled honeypot without sending email', async () => {
  const { res, sentMessages } = await submit({
    ...validSubmission,
    website: 'spam',
  })

  assert.equal(res.statusCode, 400)
  assert.equal(sentMessages.length, 0)
})

test('returns a retry hint when the IP rate limit is exceeded', async () => {
  const { res, sentMessages } = await submit(validSubmission, { allowed: false })

  assert.equal(res.statusCode, 429)
  assert.ok(Number(res.headers['Retry-After']) > 0)
  assert.equal(sentMessages.length, 0)
})
