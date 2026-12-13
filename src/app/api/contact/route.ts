import { NextResponse } from 'next/server'
import { validateContactForm, hasErrors, forwardToN8n } from '@/lib/contact'

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      name?: string
      email?: string
      message?: string
    }

    const errors = validateContactForm({
      name: body.name ?? '',
      email: body.email ?? '',
      message: body.message ?? '',
    })

    if (hasErrors(errors)) {
      return NextResponse.json({ error: 'Validation failed', errors }, { status: 400 })
    }

    await forwardToN8n({
      name: body.name!.trim(),
      email: body.email!.trim(),
      message: body.message!.trim(),
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Contact form error:', err)
    return NextResponse.json(
      { error: 'Unable to send message. Please try again or email directly.' },
      { status: 500 }
    )
  }
}
