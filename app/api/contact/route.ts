import { NextRequest, NextResponse } from 'next/server'

const CONTACT_INBOX = 'info@ideproject.org'
const FROM_ADDRESS =
  process.env.CONTACT_FROM_EMAIL ?? 'Ide Project Website <contact@ideproject.org>'

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function readField(value: unknown, max: number) {
  if (typeof value !== 'string') return null
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > max) return null
  return trimmed
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[v0] RESEND_API_KEY is not configured')
    return NextResponse.json(
      { error: 'Contact form is not configured yet.' },
      { status: 500 }
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const name = readField(body.name, LIMITS.name)
  const email = readField(body.email, LIMITS.email)
  const subject = readField(body.subject, LIMITS.subject)
  const message = readField(body.message, LIMITS.message)

  if (!name || !email || !subject || !message || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: 'Please fill out all fields with valid information.' },
      { status: 400 }
    )
  }

  // Header values must not contain line breaks
  const safeSubject = subject.replace(/[\r\n]+/g, ' ')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [CONTACT_INBOX],
        reply_to: email,
        subject: `New Contact Form Submission: ${safeSubject}`,
        html: `
          <h2>New message from ${escapeHtml(name)}</h2>
          <p><strong>From:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>
          <hr />
          <p style="color: #666; font-size: 12px;">Sent via the Ide Project website contact form. Reply directly to respond to the sender.</p>
        `,
        text: `New message from ${name}\nFrom: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    })

    if (!response.ok) {
      const error = await response.json().catch(() => null)
      console.error('[v0] Resend API error:', error)
      return NextResponse.json(
        { error: 'Failed to send message. Please try again later.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ success: true }, { status: 200 })
  } catch (error) {
    console.error('[v0] Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    )
  }
}
