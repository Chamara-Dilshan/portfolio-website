import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, email, message } = req.body || {}

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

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
      replyTo: `${name} <${email}>`,
      subject: `Portfolio inquiry from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px;background:#0b1020;color:#eef2fb;border-radius:12px;">
          <h2 style="color:#2f86ff;margin:0 0 24px;">New Portfolio Contact</h2>
          <table style="width:100%;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;color:#8089a0;width:80px;vertical-align:top;">Name</td>
              <td style="padding:10px 0;font-weight:600;">${name}</td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#8089a0;vertical-align:top;">Email</td>
              <td style="padding:10px 0;"><a href="mailto:${email}" style="color:#2f86ff;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding:10px 0;color:#8089a0;vertical-align:top;">Message</td>
              <td style="padding:10px 0;line-height:1.7;">${message.replace(/\n/g, '<br>')}</td>
            </tr>
          </table>
          <p style="margin:28px 0 0;font-size:0.8rem;color:#8089a0;">Sent from your portfolio contact form · Reply directly to this email to respond.</p>
        </div>
      `,
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Mail error:', err)
    return res.status(500).json({ error: 'Failed to send email. Please try again.' })
  }
}
