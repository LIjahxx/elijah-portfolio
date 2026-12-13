'use client'

import Image from 'next/image'
import Link from 'next/link'
import CopyButton from '@/components/copy-button'
import BuildCard from '@/components/build-card'
import ContactForm from '@/components/contact-form'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-plaster text-text">
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-pine/30 bg-plaster/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <Image
              src="/assets/initials.jpeg"
              alt="Elijah Rebong brand mark"
              width={32}
              height={32}
              className="rounded-sm group-hover:rotate-6 transition-transform duration-500 ease-out"
              priority
            />
            <span className="font-display text-bronze tracking-tight">Elijah Rebong</span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-bronze/80">
            <Link href="#builds" className="hover:text-iris transition-colors">
              Builds
            </Link>
            <Link href="#reliability" className="hover:text-iris transition-colors">
              Reliability
            </Link>
            <Link href="#engagement" className="hover:text-iris transition-colors">
              Engagement
            </Link>
          </div>

          <CopyButton
            text="rebongelijah5@gmail.com"
            label="Copy email"
            copiedLabel="Copied!"
            className="px-4 py-2 text-sm font-medium text-bronze border border-pine rounded hover:bg-bronze hover:text-plaster transition-colors"
          />
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero — asymmetric, one active element per side */}
        <section className="pt-36 pb-40 px-6 md:pt-48 md:pb-48 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
              {/* Left: copy — off-center, charged with whitespace */}
              <div className="space-y-8 md:space-y-10">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-iris text-white text-xs font-medium border border-iris/30">
                  🟢 Available for Agency Overflow &amp; Fixed-Scope Builds
                </span>
                <h1 className="font-display text-bronze leading-tight">
                  Deterministic AI &amp; Workflow Automation for Agencies.
                </h1>
                <p className="text-pine/80 text-lg md:text-xl leading-relaxed max-w-md md:max-w-lg">
                  I connect CRMs, quote forms, and accounting tools using n8n, Make, and custom
                  JavaScript — eliminating manual admin without silent API failures.
                </p>

                {/* Trust strip — horizontal, below sub-headline */}
                <div className="flex flex-wrap gap-4 pt-4">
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

                {/* CTAs — stacked vertically on left */}
                <div className="flex flex-col sm:flex-row gap-4 pt-8">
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

              {/* Right: visual proof — brand mark as actual proof, not decoration */}
              <div className="relative h-80 md:h-96 flex items-center justify-center">
                <Image
                  src="/assets/initials.jpeg"
                  alt="Elijah Rebong brand mark — visual proof"
                  width={240}
                  height={240}
                  className="w-full h-full object-cover rounded-xl border border-pine/20 shadow-lg shadow-pine/10"
                  priority
                />
                <div className="absolute -inset-px rounded-xl bg-iris/20 blur opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          </div>
        </section>

        {/* Production Builds & Benchmarks — asymmetric, two cards with ma */}
        <section id="builds" className="pt-24 pb-32 px-6 bg-white md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-16 md:mb-24">
              <h2 className="font-display text-bronze">Production Builds &amp; Benchmarks</h2>
              <a
                href="/projects"
                className="text-pine text-sm font-medium hover:text-iris transition-colors"
              >
                View all →
              </a>
            </div>

            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <BuildCard
                title="Australian Tradies 'Speed-to-Lead' AI Router"
                stack={['n8n', 'Gemini API', 'JavaScript', 'Gmail']}
                loomUrl="https://www.loom.com/share/1ae43e5be7144187b9140f9af26d4693"
                screenshot="/assets/image.png"
                problem="Local plumbers and tradies lose high-value jobs when quote requests go unread in their inboxes while they're on-site."
                solution="Automated form intake with n8n + Gemini AI + Gmail classifies job urgency, summarizes each request, and drafts an instant Australian-English SMS reply in under 3 seconds."
                benchmark="Cuts lead triage and response drafting from hours to under 3 seconds."
                delay={0.1}
              />
              <BuildCard
                title="ATO &amp; APP-Compliant Invoice Extractor"
                stack={['n8n', 'Gemini API', 'Google Sheets', 'Gmail', 'Drive']}
                loomUrl="https://www.loom.com/share/df6ec9e7d0d94a719cebcf90b17436f1"
                screenshot="/assets/image (1).png"
                problem="Australian businesses and bookkeepers waste hours manually typing PDF invoice details into spreadsheets, risking missed 10% GST credits, duplicate entries, and privacy breaches."
                solution="Automated n8n + Gemini AI pipeline that catches PDF invoices in Gmail, scrubs sensitive PII before LLM processing for APP compliance, verifies 10% GST & ABN rules, converts foreign currencies to AUD, and logs deduplicated rows into Google Sheets."
                benchmark="Cuts invoice data entry to zero while enforcing ATO 5-year archiving and APP compliance by design."
                delay={0.25}
              />
            </div>
          </div>
        </section>

        {/* Reliability — stacked guarantees with ma, Discord card below */}
        <section id="reliability" className="pt-24 pb-32 px-6 bg-plaster md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-16 md:mb-24">
              Built for Production — Not Just the "Happy Path"
            </h2>

            <div className="grid md:grid-cols-3 gap-8 md:gap-12 mb-20 md:mb-24">
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">3-Tier Incident Escalation</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Silent audit logging for minor retries, instant developer alerts for API timeouts,
                  critical email escalation for outages.
                </p>
              </div>
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">Strict PII Scrubbing (APP-Compliant)</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Customer names, phone numbers, and raw payloads stripped before any diagnostic log
                  leaves your workspace.
                </p>
              </div>
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-4">14-Day Hypercare Included</h3>
                <p className="text-pine/80 text-sm leading-relaxed">
                  Every workflow launch includes two weeks of active monitoring for real-world edge
                  cases at zero extra cost.
                </p>
              </div>
            </div>

            {/* Visual proof — Discord monitor card */}
            <div className="relative bg-white p-8 md:p-12 rounded-xl border border-pine/20">
              <Image
                src="/assets/image (2).png"
                alt="System Reliability Monitor Discord card"
                width={800}
                height={400}
                className="w-full h-64 md:h-72 object-cover rounded-lg border border-pine/30"
              />
            </div>
          </div>
        </section>

        {/* Capabilities — asymmetrically weighted layer groups */}
        <section className="pt-24 pb-32 px-6 bg-white md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-16 md:mb-24">Technical Capabilities</h2>
            <p className="text-pine/80 text-sm md:text-base leading-relaxed max-w-md md:max-w-lg mb-16 md:mb-24">
              Grouped by engineering layer — the stack I bring to every build.
            </p>

            <div className="space-y-8 md:space-y-12">
              <div className="border-l-2 border-l-iris pl-6 md:pl-8">
                <h3 className="font-display text-lg text-bronze mb-3">Workflow &amp; Logic</h3>
                <p className="text-pine text-sm font-medium">
                  n8n • Make.com • JavaScript (ES6+) • Node.js • JSON Parsing &amp; Regex
                </p>
              </div>
              <div className="border-l-2 border-l-pine pl-6 md:pl-8">
                <h3 className="font-display text-lg text-bronze mb-3">AI &amp; Guardrails</h3>
                <p className="text-pine text-sm font-medium">
                  Google Gemini API • OpenAI API • Structured JSON Outputs • Human-in-the-Loop Approvals
                </p>
              </div>
              <div className="border-l-2 border-l-bronze pl-6 md:pl-8">
                <h3 className="font-display text-lg text-bronze mb-3">Integrations &amp; Ecosystems</h3>
                <p className="text-pine text-sm font-medium">
                  REST APIs &amp; Webhooks • Google Workspace • Slack / Discord / Telegram • Xero / ServiceM8 / HubSpot
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Engagement — three model cards, one per section with ma */}
        <section id="engagement" className="pt-24 pb-32 px-6 bg-plaster md:px-12">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-display text-bronze mb-16 md:mb-24">How I Work</h2>

            <div className="grid md:grid-cols-3 gap-8 md:gap-12">
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">Quick Bug Fix &amp; Webhook Rescue</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Broken JSON payloads, failing HTTP nodes, OAuth token issues, messy JavaScript Code nodes
                </p>
                <p className="text-iris text-sm font-medium">Turnaround: 24–48 hours • Fixed price</p>
              </div>
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">End-to-End Workflow Build</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Connecting forms, CRMs, AI extractors, and alerts inside your n8n/Make account
                </p>
                <p className="text-pine text-sm mb-4">
                  Includes: 60-second handover video + 14-day error monitoring
                </p>
              </div>
              <div className="bg-white p-8 md:p-10 rounded-xl border border-pine/20">
                <h3 className="font-display text-lg text-bronze mb-3">White-Label Agency Overflow</h3>
                <p className="text-pine/80 text-sm mb-4">
                  Best for: Australian web design &amp; marketing agencies needing reliable backend execution on demand
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Footer — form and direct links side by side */}
        <section className="pt-24 pb-32 px-6 bg-bronze md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
              <div>
                <h2 className="font-display text-white mb-6">Get in Touch</h2>
                <p className="text-pine/70 text-sm leading-relaxed mb-8">
                  Have a broken webhook or an overflow client build? Send the details below or message me directly.
                </p>
                <div className="flex items-center gap-4 mb-8">
                  <a href={`mailto:${'rebongelijah5@gmail.com'}`} className="text-iris text-sm hover:text-white underline">
                    rebongelijah5@gmail.com
                  </a>
                  <CopyButton
                    text="rebongelijah5@gmail.com"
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

      <footer className="border-t border-pine/30 bg-bronze text-plaster pt-12 pb-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-white font-display font-semibold text-lg mb-4 flex items-center gap-2">
                <Image
                  src="/assets/initials.jpeg"
                  alt="Elijah Rebong"
                  width={24}
                  height={24}
                  className="rounded-sm"
                  priority
                />
                Elijah Rebong
              </h3>
              <p className="text-pine/70 text-sm leading-relaxed max-w-xs">
                Deterministic AI &amp; Workflow Automation for Agencies. I connect CRMs, quote forms,
                and accounting tools using n8n, Make, and custom JavaScript — eliminating manual admin
                without silent API failures.
              </p>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Contact</h4>
              <p className="text-pine/70 text-sm mb-3">
                Have a broken webhook or an overflow client build? Send the details below or message me directly.
              </p>
              <div className="flex items-center gap-2 mb-4">
                <a href={`mailto:${'rebongelijah5@gmail.com'}`} className="text-iris text-sm hover:text-white underline">
                  rebongelijah5@gmail.com
                </a>
                <CopyButton
                  text="rebongelijah5@gmail.com"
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
              <h4 className="text-white font-medium mb-4">Builds</h4>
              <ul className="space-y-2 text-pine/70 text-sm">
                <li>
                  <a href="#builds" className="hover:text-white transition-colors">
                    Production Builds
                  </a>
                </li>
                <li>
                  <a href="/projects" className="hover:text-white transition-colors">
                    All Projects
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium mb-4">Engagement</h4>
              <ul className="space-y-2 text-pine/70 text-sm">
                <li>
                  <a href="/contact" className="hover:text-white transition-colors">
                    Get in Touch
                  </a>
                </li>
                <li>
                  <a href="/services" className="hover:text-white transition-colors">
                    How I Work
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-pine/30 text-xs text-pine/50 text-center">
            Elijah Rebong — AI Workflow &amp; Integration Engineer. Built with Next.js + Tailwind.
          </div>
        </div>
      </footer>
    </div>
  )
}
