import nodemailer from 'nodemailer'

// Keep in step with the maxLength values in Contact.jsx and RequestCv.jsx
const LIMITS = { name: 100, email: 254, company: 100, message: 5000 }

// Spam limits. They stop simple bots, not a determined person.
const MIN_FILL_MS = 3000 // nobody fills in the form faster than this
const MAX_PER_WINDOW = 5 // messages one visitor can send...
const WINDOW_MS = 10 * 60 * 1000 // ...every 10 minutes

// Kept in memory, so the count restarts whenever Vercel starts a new copy of this function
const recent = new Map()

const isOverLimit = ip => {
  const now = Date.now()
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key)
  }
  const times = (recent.get(ip) ?? []).filter(t => now - t < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(ip, [...times, now])
  return false
}

const clean = value => (typeof value === 'string' ? value.trim() : '')

const escapeHtml = text =>
  text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const row = (label, html) => `
            <tr>
              <td style="padding:10px 0;color:#8089a0;width:80px;line-height:1.7;vertical-align:top;">${label}</td>
              <td style="padding:10px 0;color:#eef2fb;line-height:1.7;">${html}</td>
            </tr>`

// Handles both forms on the site: the contact form, and CV requests (type: 'cv')
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const isCv = req.body?.type === 'cv'
  const noun = isCv ? 'request' : 'message'

  const name = clean(req.body?.name).replace(/\s+/g, ' ')
  const company = isCv ? clean(req.body?.company).replace(/\s+/g, ' ') : ''
  const email = clean(req.body?.email)
  const message = clean(req.body?.message)

  if (!name || !email || !(isCv ? company : message)) {
    return res.status(400).json({ error: isCv ? 'Please fill in your name, email and company.' : 'All fields are required.' })
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || company.length > LIMITS.company || message.length > LIMITS.message) {
    return res.status(400).json({ error: `Your ${noun} is too long. Please shorten it and try again.` })
  }
  if (!/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }

  // "website" is hidden from people, so only a bot fills it in. Bots that skip the
  // page and post straight here don't send "elapsed" at all.
  const elapsed = req.body?.elapsed
  if (clean(req.body?.website) || typeof elapsed !== 'number') {
    return res.status(400).json({ error: `Your ${noun} couldn't be sent. Please refresh the page and try again.` })
  }
  if (elapsed < MIN_FILL_MS) {
    return res.status(400).json({ error: 'That was very quick! Please wait a few seconds and send it again.' })
  }
  if (isOverLimit(req.headers['x-real-ip'] ?? 'unknown')) {
    return res.status(429).json({ error: "You've sent several messages already. Please wait 10 minutes and try again." })
  }

  // Everything a visitor typed must be escaped before it goes into the HTML email
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br>')

  const rows = [
    row('Name', `<strong>${safeName}</strong>`),
    isCv && row('Company', escapeHtml(company)),
    row('Email', `<a href="mailto:${safeEmail}" style="color:#2f86ff;">${safeEmail}</a>`),
    message && row('Message', safeMessage),
  ].filter(Boolean).join('')

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.SMTP_USER,
      replyTo: { name, address: email },
      subject: isCv ? `CV request from ${name} at ${company}` : `Portfolio inquiry from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#0b1020;color:#eef2fb;border-radius:12px;">
          <h2 style="color:#2f86ff;margin:0 0 24px;">${isCv ? 'New CV Request' : 'New Portfolio Contact'}</h2>
          <table style="width:100%;border-collapse:collapse;">${rows}
          </table>
          <p style="margin:28px 0 0;font-size:0.8rem;color:#8089a0;">${isCv ? 'Reply to this email to answer. Attach your CV if you want to share it.' : 'Sent from your portfolio contact form · Reply directly to this email to respond.'}</p>
        </div>
      `,
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Mail error:', err)
    return res.status(500).json({ error: `Your ${noun} couldn't be sent. Please try again in a minute.` })
  }
}
