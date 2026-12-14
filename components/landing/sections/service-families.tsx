import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { Check } from "lucide-react"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"

type ServicesPageCopy = LandingLocaleMessages["servicesPage"]

export function ServiceFamiliesSection({ copy }: { copy: ServicesPageCopy }) {
  return (
    <section aria-labelledby="service-families-heading" className="rv-section border-t border-rv-border">
      <Container>
        <SectionHeader id="service-families-heading" title={copy.scopeTitle} intro={copy.scopeIntro} />
        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
          {copy.families.map((family, index) => (
            <article key={family.title} className="relative rounded-rv-frame border border-rv-border bg-rv-surface p-6 sm:p-8">\n              {family.anchors.map((anchor) => <span key={anchor} id={`service-${anchor}`} className="absolute -top-28" aria-hidden="true" />)}
              <p className="rv-eyebrow">0{index + 1}</p>
              <h3 className="rv-h3 mt-3">{family.title}</h3>
              <p className="mt-3 text-rv-muted">{family.description}</p>
              <h4 className="mt-6 text-sm font-semibold">{copy.deliverablesLabel}</h4>
              <ul className="mt-3 space-y-2">
                {family.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-rv-accent" aria-hidden="true" strokeWidth={2.25} />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-4xl text-sm leading-relaxed text-rv-muted">{copy.scopeNote}</p>
      </Container>
    </section>
  )
}
