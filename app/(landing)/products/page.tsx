import type { Metadata } from "next"
import { translations } from "@/lib/landing-data"
import { getLandingLocale } from "@/lib/landing-locale.server"
import { socialMetadata } from "@/lib/site"
import { LandingSiteShell } from "@/components/landing/landing-site-shell"
import { ProductShowcases } from "@/components/landing/sections/product-portfolio"
import { FinalCtaSection } from "@/components/landing/sections/final-cta"
import { PageHeader } from "@/components/landing/ui/page-header"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"

export async function generateMetadata(): Promise<Metadata> {
  const { productsPage } = translations[await getLandingLocale()]
  return {
    title: productsPage.seo.title,
    description: productsPage.seo.description,
    alternates: { canonical: "/products" },
    ...socialMetadata({ title: productsPage.seo.title, description: productsPage.seo.description, path: "/products" }),
  }
}

export default async function ProductsPage() {
  const locale = await getLandingLocale()
  const copy = translations[locale]
  const page = copy.productsPage

  return (
    <LandingSiteShell>
      <main id="main-content" className="flex-1">
        <section aria-labelledby="products-title" className="rv-band">
          <Container className="pb-16 pt-12 md:pb-20 md:pt-20">
            <PageHeader id="products-title" eyebrow={page.eyebrow} title={page.title} intro={page.intro} />
          </Container>
        </section>

        <Container className="pt-12 md:pt-16">
          <ProductShowcases
            copy={copy.products}
            categories={copy.megaMenu.categories}
            newTabLabel={copy.a11y.opensInNewTab}
            locale={locale}
            headingLevel="h2"
          />
        </Container>

        <section aria-labelledby="how-heading" className="rv-section">
          <Container className="grid gap-8 lg:grid-cols-12 lg:gap-14">
            <SectionHeader id="how-heading" title={page.howTitle} className="lg:col-span-5" />
            <p className="text-lg lg:col-span-7">{page.howBody}</p>
          </Container>
        </section>

        <FinalCtaSection copy={copy.finalCta} formCopy={copy.contactForm} a11y={copy.a11y} locale={locale} />
      </main>
    </LandingSiteShell>
  )
}
