'use client'

import Nav from '@/components/nav'
import Footer from '@/components/footer'
import BuildCard from '@/components/build-card'
import ContactForm from '@/components/contact-form'
import CopyButton from '@/components/copy-button'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        {/* Hero */}
        <section className="relative pt-32 pb-24 px-6 md:pt-40 md:pb-32">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div className="space-y-6">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iris text-white text-xs font-medium border border-iris/30">
                  🟢 Available for Agency Overflow &amp; Fixed-Scope Builds
                </span>
                <h1 className="font-display text-bronze leading-tight">
                  Deterministic AI &amp; Workflow Automation for Agencies.
                </h1>
                <p className="text-pine/80 text-lg leading-relaxed max-w-md">
                  I connect CRMs, quote forms, and accounting tools using n8n, Make, and custom
                  JavaScript — eliminating manual admin without silent API failures.
                </p>

                {/* Operational trust strip */}
                <div className="flex flex-wrap gap-4 pt-2">
                  <span className="flex items-center gap-2 px-3 py-1.5 rounded bg-white border border-pine/30 text-pine text-sm">
                    🌏 Manila (UTC+8) — Real-Time Sydney/Melbourne Overlap
                  </span>
                  <span className="flex items-center gap-2 px-3 py-1.5 rounded bg-white border border-pine/30 text-pine text-sm">
                    🔒 Zero Data Hosting — Built Inside Your Workspace
                  </span>
                  <span className="flex items-center gap-2 px-3 py-1.5 rounded bg-white border border-pine/30 text-pine text-sm">
                    🛡️ APP-Safe Error Monitoring Included
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  <a
                    href="#builds"
                    className="flex items-center justify-center gap-2 bg-bronze text-plaster px-8 py-3.5 text-sm font-medium rounded hover:bg-iris transition-colors"
                    onClick={(e) => {
                      e.preventDefault()
                      const el = document.getElementById('builds')
                      if (el) el.scrollIntoView({ behavior: 'smooth' })
                    }}
                  >
                    Watch 45s Demo ↓
                  </a>
                  <a
                    href="https://www.facebook.com/elijahmigzaaron"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 border border-pine/30 text-bronze px-8 py-3.5 text-sm font-medium rounded hover:bg-bronze/50 transition-colors"
                  >
                    Facebook: @elijahmigzaaron
                  </a>
                </div>
              </div>

              <div className="relative h-80 md:h-96 flex items-center justify-center">
                <img
                  src="/assets/initials.jpeg"
                  alt="Elijah Rebong brand mark — visual proof"
                  className="w-full h-full object-cover rounded-xl border border-pine/20 shadow-lg shadow-pine/10"
                />
                <div className="absolute -inset-px rounded-xl bg-iris/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Production Builds & Benchmarks */}
        <section id="builds" className="pt-24 pb-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-16">
              <h2 className="font-display text-bronze">Production Builds &amp; Benchmarks</h2>
              <a
                href="/projects"
                className="text-pine text-sm font-medium hover:text-iris transition-colors"
              >
                View all →
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <BuildCard
                title="Australian Tradies 'Speed-to-Lead' AI Router"
                stack={['n8n', 'Gemini API', 'JavaScript', 'Gmail']}
                loomUrl="https://www.loom.com/share/1ae43e5be7144187b9140f9af26d4693"
                screenshot="/assets/image.png"
                problem="Local plumbers and tradies lose high-value jobs when quote requests go unread in their inboxes while they're on-site."
                solution="Automated form intake with n8n + Gemini AI + Gmail classifies job urgency, summarizes each request, and drafts an instant Australian-English SMS reply in under 3 seconds."
                benchmark="Cuts lead triage and response drafting from hours to under 3 seconds."
              />
              <BuildCard
                title="ATO &amp; APP-Compliant Invoice Extractor"
                stack={['n8n', 'Gemini API', 'Google Sheets', 'Gmail', 'Drive']}
                loomUrl="https://www.loom.com/share/df6ec9e7d0d94a719cebcf90b17436f1"
                screenshot="/assets/image (1).png"
                problem="Australian businesses and bookkeepers waste hours manually typing PDF invoice details into spreadsheets, risking missed 10% GST credits, duplicate entries, and privacy breaches."
                solution="Automated n8n + Gemini AI pipeline that catches PDF invoices in Gmail, scrubs sensitive PII before LLM processing for APP compliance, verifies 10% GST & ABN rules, converts foreign currencies to AUD, and logs deduplicated rows into Google Sheets."
                benchmark="Cuts invoice data entry to zero while enforcing ATO 5-year archiving and APP compliance by design."
              />
            </div>
          </div>
        </section>

        {/* Production Reliability & Privacy Standards */}
        <section id="reliability" className="pt-24 pb-32 px-6 bg-plaster">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-12">Built for Production — Not Just the "Happy Path"</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">3-Tier Incident Escalation</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Silent audit logging for minor retries, instant developer alerts for API timeouts,
                  critical email escalation for outages.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">Strict PII Scrubbing (APP-Compliant)</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Customer names, phone numbers, and raw payloads stripped before any diagnostic log
                  leaves your workspace.
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">14-Day Hypercare Included</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Every workflow launch includes two weeks of active monitoring for real-world edge
                  cases at zero extra cost.
                </p>
              </div>
            </div>

            {/* Discord monitor visual proof */}
            <div className="relative bg-white p-8 rounded-xl border border-pine/20">
              <img
                src="/assets/image (2).png"
                alt="System Reliability Monitor Discord card"
                className="w-full h-64 object-cover rounded-lg border border-pine/30"
              />
            </div>
          </div>
        </section>

        {/* Technical Capabilities Matrix */}
        <section className="pt-24 pb-32 px-6 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-12">Technical Capabilities</h2>
            <p className="text-pine/80 text-sm mb-12 max-w-md">
              Grouped by engineering layer — the stack I bring to every build.
            </p>

            <div className="space-y-8">
              <div>
                <h3 className="font-display text-lg text-bronze mb-4">Workflow &amp; Logic</h3>
                <p className="text-pine text-sm font-medium">n8n • Make.com • JavaScript (ES6+) • Node.js • JSON Parsing &amp; Regex</p>
              </div>
              <div>
                <h3 className="font-display text-lg text-bronze mb-4">AI &amp; Guardrails</h3>
                <p className="text-pine text-sm font-medium">Google Gemini API • OpenAI API • Structured JSON Outputs • Human-in-the-Loop Approvals</p>
              </div>
              <div>
                <h3 className="font-display text-lg text-bronze mb-4">Integrations &amp; Ecosystems</h3>
                <p className="text-pine text-sm font-medium">REST APIs &amp; Webhooks • Google Workspace • Slack / Discord / Telegram • Xero / ServiceM8 / HubSpot</p>
              </div>
            </div>
          </div>
        </section>

        {/* How I Work — Engagement Models */}
        <section id="engagement" className="pt-24 pb-32 px-6 bg-plaster">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-12">How I Work</h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">Quick Bug Fix &amp; Webhook Rescue</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Broken JSON payloads, failing HTTP nodes, OAuth token issues, messy JavaScript Code nodes
                </p>
                <p className="text-iris text-sm font-medium">Turnaround: 24–48 hours • Fixed price</p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">End-to-End Workflow Build</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Connecting forms, CRMs, AI extractors, and alerts inside your n8n/Make account
                </p>
                <p className="text-pine text-sm mb-4">
                  Includes: 60-second handover video + 14-day error monitoring
                </p>
              </div>
              <div className="bg-white p-8 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">White-Label Agency Overflow</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Australian web design &amp; marketing agencies needing reliable backend execution on demand
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Footer */}
        <section className="pt-24 pb-32 px-6 bg-bronze">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="font-display text-white mb-4">Get in Touch</h2>
                <p className="text-pine/70 text-sm leading-relaxed mb-6">
                  Have a broken webhook or an overflow client build? Send the details below or message me directly.
                </p>
                <div className="flex items-center gap-4 mb-6">
                  <a href={`mailto:${'hello@elijahrebong.com'}`} className="text-iris text-sm hover:text-white underline">
                    hello@elijahrebong.com
                  </a>
                  <CopyButton
                    text="hello@elijahrebong.com"
                    label="Copy email"
                    copiedLabel="Copied!"
                    className="text-xs px-2 py-1 text-pine/70 hover:text-white border border-pine/50 rounded hover:bg-pine/20 transition-colors"
                  />
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://github.com/LIjahxx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pine/70 hover:text-white transition-colors"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.instagram.com/yukiro_akiii"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pine/70 hover:text-white transition-colors"
                  >
                    Instagram
                  </a>
                  <a
                    href="https://www.facebook.com/elijahmigzaaron"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pine/70 hover:text-white transition-colors"
                  >
                    Facebook
                  </a>
                </div>
              </div>
              <div>
                <ContactForm endpoint="/api/contact" />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
