export interface ContactFormData {
  name: string
  email: string
  message: string
}

export interface ContactFormErrors {
  name?: string
  email?: string
  message?: string
}

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {}

  if (!data.name || !data.name.trim()) {
    errors.name = 'Name is required'
  }

  if (!data.email || !data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Enter a valid email address'
  }

  if (!data.message || !data.message.trim()) {
    errors.message = 'Tell me what you\'re automating or fixing'
  }

  return errors
}

export function hasErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0
}

export async function forwardToN8n(data: ContactFormData): Promise<void> {
  const webhookUrl = process.env.N8N_CONTACT_WEBHOOK_URL

  if (!webhookUrl) {
    throw new Error('Contact webhook not configured')
  }

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: data.name.trim(),
      email: data.email.trim(),
      message: data.message.trim(),
      submittedAt: new Date().toISOString(),
      source: 'elijahrebong-portfolio',
    }),
  })

  if (!res.ok) {
    throw new Error(`Webhook responded with status ${res.status}`)
  }
}
