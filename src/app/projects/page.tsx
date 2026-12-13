import Nav from '@/components/nav'
import Footer from '@/components/footer'
import BuildCard from '@/components/build-card'

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        <section className="pt-24 pb-32 px-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="font-display text-bronze mb-12">Production Builds</h1>
            <p className="text-pine/80 text-lg mb-12 max-w-2xl">
              Flagship builds with real benchmarks. Each card shows the problem, the engineering
              solution, and an honest tested metric.
            </p>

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
      </main>

      <Footer />
    </div>
  )
}
