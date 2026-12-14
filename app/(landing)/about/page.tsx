import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { translations } from "@/lib/landing-data"
import { getLandingLocale } from "@/lib/landing-locale.server"
import { PHOTOS } from "@/lib/photos"
import { socialMetadata } from "@/lib/site"
import { LandingSiteShell } from "@/components/landing/landing-site-shell"
import { PrinciplesSection } from "@/components/landing/sections/principles"
import { CalendlyCta } from "@/components/landing/ui/calendly-cta"
import { CompanyFacts, visibleCompanyFacts } from "@/components/landing/ui/company-facts"
import { Photo } from "@/components/landing/ui/media"
import { PageHeader } from "@/components/landing/ui/page-header"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"
import { ServiceCatalog } from "@/components/landing/ui/service-catalog"
import { SocialLinks } from "@/components/landing/ui/social-links"

export async function generateMetadata(): Promise<Metadata> {
  const { aboutPage } = translations[await getLandingLocale()]
  return {
    title: aboutPage.seo.title,
    description: aboutPage.seo.description,
    alternates: { canonical: "/about" },
    ...socialMetadata({ title: aboutPage.seo.title, description: aboutPage.seo.description, path: "/about" }),
  }
}

export default async function AboutPage() {
  const locale = await getLandingLocale()
  const copy = translations[locale]
  const page = copy.aboutPage

  return (
    <LandingSiteShell>
      <main id="main-content" className="flex-1">
        <section aria-labelledby="about-title" className="rv-band">
          <Container className="pb-16 pt-12 md:pb-20 md:pt-20">
            <PageHeader id="about-title" eyebrow={page.eyebrow} title={page.title} intro={page.intro} />
          </Container>
        </section>

        <section aria-labelledby="story-heading" className="rv-section">
          <Container>
            <SectionHeader id="story-heading" title={page.storyTitle} />
            <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-6">
              <p className="rv-ink rounded-rv-frame p-6 text-lg sm:p-8 lg:p-10">{page.story[0]}</p>
              <p className="rounded-rv-frame bg-rv-tint p-6 text-lg sm:p-8 lg:p-10">{page.story[1]}</p>
            </div>
          </Container>
        </section>

        <section aria-labelledby="identity-heading" className="rv-section bg-rv-tint">
          <Container>
            <SectionHeader
              id="identity-heading"
              eyebrow={page.identity.eyebrow}
              title={page.identity.title}
            />
            <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-6">
              <article className="rv-ink rounded-rv-frame p-6 sm:p-8 lg:p-10">
                <p className="rv-eyebrow">{page.identity.missionLabel}</p>
                <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">
                  {page.identity.mission}
                </p>
              </article>
              <article className="rounded-rv-frame border border-rv-border bg-rv-surface p-6 sm:p-8 lg:p-10">
                <p className="rv-eyebrow">{page.identity.visionLabel}</p>
                <p className="mt-4 font-display text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-2xl">
                  {page.identity.vision}
                </p>
              </article>
            </div>
            <div className="mt-12 md:mt-16">
              <h3 className="rv-h3">{page.identity.commitmentsTitle}</h3>
              <dl className="mt-5 grid gap-x-10 md:grid-cols-2">
                {page.identity.commitments.map((item, index) => (
                  <div key={item.title} className="border-t border-rv-border py-5">
                    <dt className="flex items-baseline gap-3 font-semibold">
                      <span className="rv-eyebrow">{String(index + 1).padStart(2, "0")}</span>
                      {item.title}
                    </dt>
                    <dd className="mt-2 text-rv-muted">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Container>
        </section>

        <section aria-labelledby="sides-heading" className="rv-section bg-rv-tint">
          <Container className="grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] md:items-center lg:gap-20">
            <Photo
              photo="partner-session"
              alt={PHOTOS["partner-session"].alt[locale]}
              sizes="(min-width: 768px) 560px, 100vw"
              className="aspect-[3/2] rounded-rv-frame md:aspect-[4/5]"
              imageClassName="object-[48%_0%]"
            />
            <div>
              <SectionHeader id="sides-heading" title={page.sidesTitle} />
              <div className="mt-8 border-b border-rv-text/15 md:mt-10">
                {page.sides.map((side) => (
                  <div key={side.title} className="border-t border-rv-text/15 py-6 md:py-7">
                    <h3 className="rv-h3">{side.title}</h3>
                    <p className="mt-2 text-rv-muted">{side.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        <section aria-labelledby="engineering-foundation-heading" className="rv-section bg-rv-tint">
          <Container>
            <SectionHeader
              id="engineering-foundation-heading"
              eyebrow={copy.engineeringSection.eyebrow}
              title={copy.engineeringSection.title}
              intro={copy.engineeringSection.intro}
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {copy.engineeringSection.items.map((item, index) => (
                <article key={item.title} className="border-t border-rv-text/20 pt-5">
                  <p className="rv-eyebrow">0{index + 1}</p>
                  <h3 className="rv-h3 mt-3">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-rv-muted">{item.body}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section aria-labelledby="about-services-heading" className="rv-section">
          <Container>
            <SectionHeader id="about-services-heading" title={page.servicesTitle} intro={copy.services.intro} />
            <ServiceCatalog catalog={copy.services.catalog} className="mt-12" />
          </Container>
        </section>

        <PrinciplesSection copy={copy.principles} />

        {visibleCompanyFacts(copy.about.facts).length > 0 ? (
          <section aria-labelledby="facts-heading" className="rv-section border-t border-rv-border">
            <Container>
              <SectionHeader id="facts-heading" title={page.factsTitle} />
              <CompanyFacts labels={copy.about.facts} label={page.factsTitle} className="mt-10" />
            </Container>
          </section>
        ) : null}

        <section aria-label={`${page.careersTitle} / ${page.contactTitle}`} className="border-t border-rv-border bg-rv-surface">
          <Container className="grid md:grid-cols-2 md:divide-x md:divide-rv-border">
            <div className="py-14 md:py-20 md:pr-10">
              <h2 className="rv-h2">{page.careersTitle}</h2>
              <p className="mt-4 text-rv-muted">{page.careersBody}</p>
              <Link href="/careers" className="rv-link mt-6 inline-flex min-h-11 items-center gap-1.5">
                {page.careersLink}
                <ArrowRight className="size-4" aria-hidden="true" strokeWidth={1.75} />
              </Link>
            </div>
            <div className="border-t border-rv-border py-14 md:border-t-0 md:py-20 md:pl-10">
              <h2 className="rv-h2">{page.contactTitle}</h2>
              <p className="mt-4 text-rv-muted">{page.contactBody}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                <CalendlyCta
                  label={copy.finalCta.primaryCta}
                  section="about"
                  ctaId="book_call"
                  newTabLabel={copy.a11y.opensInNewTab}
                  size="lg"
                />
                <Link href="/#contact" className="rv-link inline-flex min-h-11 items-center">
                  {page.contactLink}
                </Link>
              </div>
              <div className="mt-8">
                <p className="rv-eyebrow">{copy.footer.followUs}</p>
                <SocialLinks labels={copy.footer.social} className="mt-2" />
              </div>
            </div>
          </Container>
        </section>
      </main>
    </LandingSiteShell>
  )
}
