import type React from "react"
import { PRODUCTS } from "@/content/products"
import { translations } from "@/lib/landing-data"
import { getLandingLocale } from "@/lib/landing-locale.server"
import { LandingFooter } from "@/components/landing/landing-footer"
import { LandingHeader } from "@/components/landing/landing-header"
import { LandingSiteProvider } from "@/components/landing/landing-site-provider"
import type { MenuService, MenuServices } from "@/components/landing/site-menus"

type LandingSiteShellProps = {
  /** Pages render their own `<main id="main-content">`. */
  children: React.ReactNode
}

export async function LandingSiteShell({ children }: LandingSiteShellProps) {
  const locale = await getLandingLocale()
  const copy = translations[locale]
  const menuProducts = PRODUCTS.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    logo: p.logo,
    url: p.url,
    host: p.host,
    explore: copy.products.explore.replace("{name}", p.name),
    description: p.copy[locale].menuDescription,
    subProducts: (p.subProducts ?? []).map((sub) => ({ tag: sub.tag, url: sub.url })),
  }))
  const { features, catalog, alsoTitle } = copy.services
  const menuServices: MenuServices = {
    items: (Object.keys(features) as MenuService["id"][]).map((id) => ({ id, ...features[id] })),
    alsoTitle,
    also: [catalog.design.name, catalog.websites.name, catalog.email.name],
    clientsLink: copy.positioning.clientsWorkLink,
  }

  return (
    <LandingSiteProvider locale={locale}>
      <div lang={locale} className="rv-site flex min-h-screen flex-col bg-rv-bg text-rv-text">
        <a href="#main-content" className="rv-skip-link">
          {copy.a11y.skipToContent}
        </a>
        <LandingHeader
          nav={copy.nav}
          a11y={copy.a11y}
          megaMenu={copy.megaMenu}
          locale={locale}
          products={menuProducts}
          services={menuServices}
        />
        {children}
        <LandingFooter copy={copy.footer} services={copy.services.catalog} a11y={copy.a11y} />
      </div>
    </LandingSiteProvider>
  )
}
