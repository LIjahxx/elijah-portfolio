import Nav from '@/components/nav'
import Footer from '@/components/footer'

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        <section className="pt-24 pb-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display text-bronze mb-12">Technical Capabilities</h1>

            {/* Capabilities Matrix */}
            <div className="mb-24">
              <h2 className="font-display text-lg text-bronze mb-8">Grouped by Engineering Layer</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="font-display text-lg text-bronze mb-3">Workflow &amp; Logic</h3>
                  <p className="text-pine text-sm font-medium">
                    n8n • Make.com • JavaScript (ES6+) • Node.js • JSON Parsing &amp; Regex
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg text-bronze mb-3">AI &amp; Guardrails</h3>
                  <p className="text-pine text-sm font-medium">
                    Google Gemini API • OpenAI API • Structured JSON Outputs • Human-in-the-Loop Approvals
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg text-bronze mb-3">Integrations &amp; Ecosystems</h3>
                  <p className="text-pine text-sm font-medium">
                    REST APIs &amp; Webhooks • Google Workspace • Slack / Discord / Telegram • Xero / ServiceM8 / HubSpot
                  </p>
                </div>
              </div>
            </div>

            {/* Engagement Models */}
            <div>
              <h2 className="font-display text-lg text-bronze mb-8">How I Work — Engagement Models</h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-8 rounded-xl border border-pine/20">
                  <h3 className="font-display text-lg text-bronze mb-3">Quick Bug Fix &amp; Webhook Rescue</h3>
                  <p className="text-pine/80 text-sm mb-3">
                    Best for: Broken JSON payloads, failing HTTP nodes, OAuth token issues, messy JavaScript Code nodes
                  </p>
                  <p className="text-pine text-sm mb-4">
                    Turnaround: 24–48 hours • Fixed price
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl border border-pine/20">
                  <h3 className="font-display text-lg text-bronze mb-3">End-to-End Workflow Build</h3>
                  <p className="text-pine/80 text-sm mb-3">
                    Best for: Connecting forms, CRMs, AI extractors, and alerts inside your n8n/Make account
                  </p>
                  <p className="text-pine text-sm mb-4">
                    Includes: 60-second handover video + 14-day error monitoring
                  </p>
                </div>
                <div className="bg-white p-8 rounded-xl border border-pine/20">
                  <h3 className="font-display text-lg text-bronze mb-3">White-Label Agency Overflow</h3>
                  <p className="text-pine/80 text-sm mb-3">
                    Best for: Australian web design &amp; marketing agencies needing reliable backend execution on demand
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
