"use client"

import { ArrowRight } from "lucide-react"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { CONTACT_NEED_EVENT, type ContactNeed } from "@/lib/landing-content"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"
import { TrackedLink } from "@/components/landing/ui/tracked-link"

type EngagementCopy = LandingLocaleMessages["engagement"]

/** Each starting point preselects the matching "I need help with" option in the contact form. */
const ENGAGEMENTS: { id: keyof EngagementCopy["items"]; need: ContactNeed }[] = [
  { id: "build", need: "newBuild" },
  { id: "improve", need: "fixExisting" },
  { id: "consult", need: "notSure" },
  { id: "operate", need: "hostingOps" },
]

export function EngagementSection({ copy }: { copy: EngagementCopy }) {
  return (
    <section id="engagement" aria-labelledby="engagement-heading" className="rv-section">
      <Container>
        <SectionHeader id="engagement-heading" title={copy.title} intro={copy.intro} />

        <ul className="mt-10 border-b border-rv-border md:mt-12 lg:-mx-6">
          {ENGAGEMENTS.map(({ id, need }) => {
            const item = copy.items[id]
            return (
              <li
                key={id}
                className="group relative grid gap-4 border-t border-rv-border py-7 transition-colors hover:bg-rv-tint md:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_minmax(0,3fr)] lg:gap-12 lg:px-6"
              >
                <p className="font-display text-[1.375rem] font-bold leading-tight tracking-[-0.03em] text-balance md:text-[1.75rem]">{item.situation}</p>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-rv-accent">{item.name}</h3>
                  <p className="mt-1.5 text-rv-muted">{item.description}</p>
                </div>
                <div className="flex flex-col justify-between gap-2">
                  <p className="text-base">
                    <span className="block text-sm text-rv-muted">{copy.youGet}</span>
                    <span className="font-semibold">{item.deliverable}</span>
                  </p>
                  <TrackedLink
                    href="/#contact"
                    event="cta_click"
                    eventProps={{ section: "engagement", cta: id }}
                    onClick={() => window.dispatchEvent(new CustomEvent(CONTACT_NEED_EVENT, { detail: need }))}
                    className="inline-flex min-h-11 items-center gap-1.5 self-start text-base font-semibold text-rv-accent after:absolute after:inset-0 after:content-['']"
                  >
                    {copy.cta}
                    <span className="sr-only">: {item.name}</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" strokeWidth={2} />
                  </TrackedLink>
                </div>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
