import CopyButton from './copy-button'

const EMAIL = 'rebongelijah5@gmail.com'

export default function Footer() {
  return (
    <footer className="border-t border-pine/30 bg-bronze text-plaster">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="text-white font-display font-semibold text-lg mb-4 flex items-center gap-2">
              <img
                src="/assets/initials.jpeg"
                alt="Elijah Rebong"
                className="w-6 h-6 rounded-sm"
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
              <a href={`mailto:${EMAIL}`} className="text-iris text-sm hover:text-plaster underline">
                {EMAIL}
              </a>
              <CopyButton
                text={EMAIL}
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
  )
}
