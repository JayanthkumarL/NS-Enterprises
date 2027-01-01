import { ArrowLeft } from 'lucide-react'
import { FadeIn } from '../components/motion/FadeIn'
import { Button } from '../components/ui/Button'
import { Container } from '../components/ui/Container'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found | N.S. Enterprises',
    description: 'The requested page could not be found on N.S. Enterprises.',
  })

  return (
    <section className="section-pad bg-surface">
      <Container>
        <FadeIn className="mx-auto max-w-xl">
          <div className="rounded-3xl border border-line bg-surface-alt p-8 text-center sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald">404</p>
            <h1 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              The property or page you are looking for may have moved or the URL is incorrect.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/" variant="primary">
                <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                Back to Home
              </Button>
              <Button to="/about" variant="secondary">
                About &amp; Hoodi Office
              </Button>
            </div>
          </div>
        </FadeIn>
      </Container>
    </section>
  )
}
