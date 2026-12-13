import Nav from '@/components/nav'
import Footer from '@/components/footer'
import ContactForm from '@/components/contact-form'

const EMAIL = 'rebongelijah5@gmail.com'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />

      <main className="flex-grow">
        <section className="pt-24 pb-32 px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-display text-bronze mb-6">Get in Touch</h1>
            <p className="text-pine/80 text-lg mb-12 leading-relaxed">
              Have a broken webhook or an overflow client build? Send the details below or message
              me directly.
            </p>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="font-display text-lg text-bronze mb-6">Direct Links</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <a href={`mailto:${EMAIL}`} className="text-iris hover:text-bronze underline">
                      {EMAIL}
                    </a>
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
