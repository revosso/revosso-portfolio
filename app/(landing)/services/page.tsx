import type { Metadata } from "next"
import { translations } from "@/lib/landing-data"
import { getLandingLocale } from "@/lib/landing-locale.server"
import { socialMetadata } from "@/lib/site"
import { LandingSiteShell } from "@/components/landing/landing-site-shell"
import { ServiceFamiliesSection } from "@/components/landing/sections/service-families"
import { ProcessSection } from "@/components/landing/sections/process"
import { EngagementSection } from "@/components/landing/sections/engagement"
import { FinalCtaSection } from "@/components/landing/sections/final-cta"
import { PageHeader } from "@/components/landing/ui/page-header"
import { Container } from "@/components/landing/ui/primitives"

export async function generateMetadata(): Promise<Metadata> {
  const copy = translations[await getLandingLocale()]
  const title = copy.services.title
  const description = copy.services.intro
  return {
    title,
    description,
    alternates: { canonical: "/services" },
    ...socialMetadata({ title, description, path: "/services" }),
  }
}

export default async function ServicesPage() {
  const locale = await getLandingLocale()
  const copy = translations[locale]

  return (
    <LandingSiteShell>
      <main id="main-content" className="flex-1">
        <section aria-labelledby="services-page-title" className="rv-band">
          <Container className="pb-16 pt-12 md:pb-20 md:pt-20">
            <PageHeader
              id="services-page-title"
              eyebrow={copy.nav.services}
              title={copy.services.title}
              intro={copy.services.intro}
            />
          </Container>
        </section>
        <ServiceFamiliesSection copy={copy.servicesPage} />
        <ProcessSection copy={copy.process} />
        <EngagementSection copy={copy.engagement} />
        <FinalCtaSection copy={copy.finalCta} formCopy={copy.contactForm} a11y={copy.a11y} locale={locale} />
      </main>
    </LandingSiteShell>
  )
}
