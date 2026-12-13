'use client'

import { useState } from 'react'

interface FormData {
  name: string
  email: string
  message: string
}

interface Errors {
  name?: string
  email?: string
  message?: string
}

export default function ContactForm({ endpoint = '/api/contact' }: { endpoint?: string }) {
  const [form, setForm] = useState<FormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validate = (): boolean => {
    const next: Errors = {}
    if (!form.name.trim()) next.name = 'Name is required'
    if (!form.email.trim()) next.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email'
    if (!form.message.trim()) next.message = 'Tell me what you\'re automating or fixing'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setStatus('submitting')
    setErrorMessage('')

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      })

      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus('error')
        setErrorMessage(data.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Unable to send. Please email me directly.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
      <div>
        <label className="block text-sm font-medium text-bronze mb-1">
          Name
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-iris focus:border-iris ${
            errors.name ? 'border-rose-500' : 'border-pine/30'
          }`}
          placeholder="Your name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && (
          <p id="name-error" className="text-xs text-rose-600 mt-1">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-bronze mb-1">
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className={`w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-iris focus:border-iris ${
            errors.email ? 'border-rose-500' : 'border-pine/30'
          }`}
          placeholder="you@agency.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && (
          <p id="email-error" className="text-xs text-rose-600 mt-1">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-bronze mb-1">
          What are we automating or fixing?
        </label>
        <textarea
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          rows={4}
          className={`w-full px-3 py-2 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-iris focus:border-iris ${
            errors.message ? 'border-rose-500' : 'border-pine/30'
          }`}
          placeholder="e.g., broken webhook, overflow client build, invoice automation..."
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-rose-600 mt-1">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3 px-4 rounded bg-iris text-white font-medium hover:bg-bronze disabled:opacity-60 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {status === 'submitting' ? (
          <>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-spin"
            >
              <line x1="21" y1="12" x2="3" y2="12" />
              <line x1="21" y1="6" x2="3" y2="6" />
              <line x1="21" y1="18" x2="3" y2="18" />
              <line x1="12" y1="21" x2="12" y2="3" />
              <line x1="12" y1="6" x2="12" y2="6" />
              <line x1="12" y1="18" x2="12" y2="18" />
            </svg>
            Sending…
          </>
        ) : (
          'Send message'
        )}
      </button>

      {status === 'success' && (
        <div className="p-3 rounded bg-iris/10 text-iris text-sm border border-iris/20">
          Thanks — your message is on its way. I'll get back to you shortly.
        </div>
      )}

      {status === 'error' && errorMessage && (
        <div className="p-3 rounded bg-rose-50 text-rose-700 text-sm border border-rose-100">
          {errorMessage}
        </div>
      )}
    </form>
  )
}
