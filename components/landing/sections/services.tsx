import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { ServiceGlyph } from "@/components/landing/sections/service-glyphs"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"

type ServicesCopy = LandingLocaleMessages["services"]

/** A text section: six services, each with a small drawing, then the smaller jobs in one line. */
export function ServicesSection({ copy }: { copy: ServicesCopy }) {
  const { features, catalog } = copy
  const others = [catalog.design, catalog.websites, catalog.email]

  return (
    <section id="services" aria-labelledby="services-heading" className="rv-section bg-rv-surface">
      <Container>
        <SectionHeader id="services-heading" title={copy.title} intro={copy.intro} />

        <ul className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 md:mt-14 lg:grid-cols-3 lg:gap-x-14 lg:gap-y-12">
          {(Object.keys(features) as (keyof ServicesCopy["features"])[]).map((id) => (
            // The services menu links to `#service-<id>`.
            <li key={id} id={`service-${id}`} className="scroll-mt-28">
              <ServiceGlyph id={id} />
              <h3 className="mt-5 font-display text-[1.375rem] font-bold leading-tight tracking-[-0.025em] lg:text-[1.5rem]">{features[id].name}</h3>
              <p className="mt-2 max-w-md text-rv-muted">{features[id].description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-x-12 gap-y-5 border-t border-rv-border pt-8 md:grid-cols-[auto_1fr]">
          <h3 className="rv-h3">{copy.alsoTitle}</h3>
          <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
            {others.map((service) => (
              <div key={service.name}>
                <dt className="text-base font-semibold">{service.name}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-rv-muted">{service.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}
