import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Elijah Rebong — Deterministic AI & Workflow Automation for Agencies',
  description:
    'AI Workflow & Integration Engineer helping Australian agencies connect CRMs, quote forms, and accounting tools using n8n, Make, and custom JavaScript — eliminating manual admin without silent API failures.',
  openGraph: {
    title: 'Elijah Rebong — Deterministic AI & Workflow Automation for Agencies',
    description:
      'AI Workflow & Integration Engineer for Australian agencies. n8n, Make, Gemini, APP-compliant automation.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="font-sans antialiased">
      <body className="antialiased">{children}</body>
    </html>
  )
}
