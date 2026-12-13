import Nav from '@/components/nav'
import Footer from '@/components/footer'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        <section className="pt-24 pb-32 px-6">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-start gap-8">
              <img
                src="/assets/initials.jpeg"
                alt="Elijah Rebong"
                className="w-32 h-32 rounded-xl border border-pine/20 flex-shrink-0"
              />
              <div>
                <h1 className="font-display text-bronze mb-4">About Elijah Rebong</h1>
                <p className="text-pine/80 text-lg leading-relaxed mb-8">
                  I'm an AI Workflow & Integration Engineer based in Manila (UTC+8), working with
                  Australian agency owners, hiring managers, and technical recruiters who need
                  deterministic automation — no silent API failures, no broken webhooks left
                  unfixed.
                </p>
                <p className="text-pine/80 text-lg leading-relaxed mb-8">
                  I connect CRMs, quote forms, and accounting tools using n8n, Make, and custom
                  JavaScript — eliminating manual admin while keeping customer data inside your
                  workspace.
                </p>
                <p className="text-pine/80 text-lg leading-relaxed">
                  When I'm not building workflows, I'm thinking about how to make automation more
                  reliable — and enjoying the human side of technology.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
