import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { Container } from "@/components/landing/ui/primitives"

/** Text only: the reasons carry this section. */
export function WhyRevossoSection({ copy }: { copy: LandingLocaleMessages["why"] }) {
  return (
    <section id="why-revosso" aria-labelledby="why-heading" className="rv-section bg-rv-tint">
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:gap-16">
        <h2 id="why-heading" className="rv-h2 text-balance">
          {copy.title}
        </h2>
        <dl className="border-b border-rv-text/15">
          {copy.items.map((item) => (
            <div key={item.title} className="grid gap-x-10 gap-y-1.5 border-t border-rv-text/15 py-5 sm:grid-cols-2 md:py-6">
              <dt className="font-display text-xl font-bold leading-snug tracking-[-0.025em] md:text-[1.375rem]">{item.title}</dt>
              <dd className="text-rv-muted">{item.description}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}
