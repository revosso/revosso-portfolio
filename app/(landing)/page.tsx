import type { Metadata } from "next"
import { translations } from "@/lib/landing-data"
import { COMPANY, CONTACT_EMAIL, SOCIAL_LINKS } from "@/lib/landing-content"
import { getLandingLocale } from "@/lib/landing-locale.server"
import { hasPlaceholder } from "@/lib/placeholders"
import { REVOSSO_LOGO_PATH } from "@/lib/brand"
import { SITE_DESCRIPTION, SITE_NAME, getSiteUrl } from "@/lib/site"
import { LandingSiteShell } from "@/components/landing/landing-site-shell"
import { HeroSection } from "@/components/landing/sections/hero"
import { PositioningSection } from "@/components/landing/sections/positioning"
import { ProductPortfolioSection } from "@/components/landing/sections/product-portfolio"
import { ClientProjectsSection } from "@/components/landing/sections/client-projects"
import { ServicesSection } from "@/components/landing/sections/services"
import { CapabilitiesSection } from "@/components/landing/sections/capabilities"
import { ProcessSection } from "@/components/landing/sections/process"
import { WhyRevossoSection } from "@/components/landing/sections/why-revosso"
import { EngagementSection } from "@/components/landing/sections/engagement"
import { FaqSection } from "@/components/landing/sections/faq"
import { FinalCtaSection } from "@/components/landing/sections/final-cta"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default async function LandingPage() {
  const locale = await getLandingLocale()
  const copy = translations[locale]
  const siteUrl = getSiteUrl()

  // Unconfirmed answers stay off the page and out of search results until their placeholders are filled in.
  const faqItems = copy.faq.items.filter((item) => !hasPlaceholder(item.answer))

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      legalName: COMPANY.legalName,
      url: siteUrl,
      logo: `${siteUrl}${REVOSSO_LOGO_PATH}`,
      email: CONTACT_EMAIL,
      description: SITE_DESCRIPTION,
      sameAs: SOCIAL_LINKS.map((link) => link.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ]

  return (
    <LandingSiteShell>
      <main id="main-content" className="flex-1">
        <HeroSection copy={copy.hero} categories={copy.megaMenu.categories} />
        <PositioningSection copy={copy.positioning} />
        <ProductPortfolioSection
          copy={copy.products}
          categories={copy.megaMenu.categories}
          newTabLabel={copy.a11y.opensInNewTab}
          locale={locale}
        />
        <ClientProjectsSection
          copy={copy.clientProjects}
          visitLabel={copy.products.visit}
          newTabLabel={copy.a11y.opensInNewTab}
          locale={locale}
        />
        <ServicesSection copy={copy.services} />
        <CapabilitiesSection copy={copy.capabilities} />
        <ProcessSection copy={copy.process} />
        <WhyRevossoSection copy={copy.why} />
        <EngagementSection copy={copy.engagement} />
        <FaqSection title={copy.faq.title} items={faqItems} />
        <FinalCtaSection copy={copy.finalCta} formCopy={copy.contactForm} a11y={copy.a11y} locale={locale} />
      </main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
    </LandingSiteShell>
  )
}
