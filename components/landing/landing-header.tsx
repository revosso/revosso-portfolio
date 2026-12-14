"use client"

import { useEffect, useRef, useState, useTransition, type MouseEvent, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import * as Accordion from "@radix-ui/react-accordion"
import * as Dialog from "@radix-ui/react-dialog"
import { ArrowRight, ArrowUpRight, ChevronDown, Globe, Menu, X } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { BrandMark } from "@/components/landing/brand-mark"
import { LandingThemeToggle } from "@/components/landing/landing-theme-toggle"
import { SERVICE_ICONS, SiteMenus, SubProductLinks, type MenuProduct, type MenuServices, type SiteMenuCopy } from "@/components/landing/site-menus"
import { buttonVariants } from "@/components/landing/ui/button"
import { TrackedLink } from "@/components/landing/ui/tracked-link"
import { LANDING_LOCALES, persistLandingLocale, type LandingLocale } from "@/lib/landing-locale"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"

const LOCALE_LABELS: Record<LandingLocale, string> = {
  en: "EN",
  fr: "FR",
  "pt-BR": "PT",
  es: "ES",
}

/** Matches Tailwind `lg`, where the full nav fits in every language. */
const DESKTOP_NAV_QUERY = "(min-width: 1024px)"

const LOCALE_NAMES: Record<LandingLocale, string> = {
  en: "English",
  fr: "Français",
  "pt-BR": "Português",
  es: "Español",
}

type LandingHeaderProps = {
  nav: LandingLocaleMessages["nav"]
  a11y: LandingLocaleMessages["a11y"]
  megaMenu: SiteMenuCopy
  locale: LandingLocale
  products: MenuProduct[]
  services: MenuServices
}

const desktopLinkClass =
  "inline-flex min-h-11 items-center rounded-rv px-3.5 text-[15px] font-medium text-rv-text transition-colors hover:text-rv-accent aria-[current=page]:text-rv-accent"

export function LandingHeader({ nav, a11y, megaMenu, locale, products, services }: LandingHeaderProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isSwitchingLocale, startTransition] = useTransition()
  const pendingAnchor = useRef<string | null>(null)

  const links = [
    { label: nav.about, href: "/about" },
    { label: nav.contact, href: "/#contact" },
  ]
  // On desktop, careers is linked from the footer and the About page.
  const drawerLinks = [links[0], { label: nav.careers, href: "/careers" }, links[1]]
  const isCurrent = (href: string) => (!href.startsWith("/#") && pathname === href ? "page" : undefined)
  const productsActive = pathname === "/products" || pathname.startsWith("/products/")

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_NAV_QUERY)
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false)
    }
    desktop.addEventListener("change", onChange)
    return () => desktop.removeEventListener("change", onChange)
  }, [])

  const changeLocale = (next: string) => {
    const nextLocale = next as LandingLocale
    if (nextLocale === locale) return
    persistLandingLocale(nextLocale)
    startTransition(() => router.refresh())
  }

  // The drawer's scroll lock swallows in-page navigation, so same-page anchors scroll once it has closed.
  const handleDrawerLinkClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault()
      pendingAnchor.current = href.slice(1)
    }
    setMenuOpen(false)
  }

  const scrollToPendingAnchor = () => {
    const hash = pendingAnchor.current
    if (!hash) return
    pendingAnchor.current = null
    requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView()
      window.history.replaceState(null, "", hash)
    })
  }

  const drawerLink = (href: string, label: string) => (
    <Link
      href={href}
      aria-current={isCurrent(href)}
      onClick={(e) => handleDrawerLinkClick(e, href)}
      className="flex min-h-14 items-center text-lg font-medium"
    >
      {label}
    </Link>
  )

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b bg-rv-chrome transition-colors duration-200",
        isScrolled || menuOpen ? "border-rv-border" : "border-transparent",
      )}
    >
      <div className="rv-container flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Link href="/" aria-label={a11y.home} className="inline-flex min-h-11 items-center rounded-rv">
          <BrandMark />
        </Link>

        <nav aria-label={a11y.primaryNav} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            <SiteMenus
              labels={{ products: nav.products, services: nav.services }}
              copy={megaMenu}
              products={products}
              services={services}
              newTabLabel={a11y.opensInNewTab}
              productsActive={productsActive}
            />
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={isCurrent(link.href)} className={desktopLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1 lg:flex">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger
              aria-label={`${LOCALE_LABELS[locale]}, ${a11y.changeLanguage}`}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-rv px-3 text-sm text-rv-muted outline-none transition-colors hover:bg-rv-text/5 hover:text-rv-text data-[state=open]:text-rv-text"
            >
              <Globe className="size-4" aria-hidden="true" strokeWidth={1.75} />
              {LOCALE_LABELS[locale]}
              <ChevronDown className="size-3 opacity-70" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rv-portal min-w-[7rem] border-rv-border bg-rv-chrome text-rv-text">
              <DropdownMenuRadioGroup value={locale} onValueChange={changeLocale}>
                {LANDING_LOCALES.map((l) => (
                  <DropdownMenuRadioItem key={l} value={l} lang={l} className="min-h-10 cursor-pointer">
                    {LOCALE_NAMES[l]}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
          <LandingThemeToggle label={a11y.toggleTheme} />
          <TrackedLink
            href="/#contact"
            event="cta_click"
            eventProps={{ section: "header", cta: "start_project" }}
            className={cn(buttonVariants({ size: "md" }), "ml-2")}
          >
            {nav.cta}
          </TrackedLink>
        </div>

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger
            aria-label={a11y.openMenu}
            className="inline-flex size-11 items-center justify-center rounded-rv text-rv-text hover:bg-rv-text/5 lg:hidden"
          >
            <Menu className="size-6" aria-hidden="true" strokeWidth={1.5} />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-[60] bg-rv-scrim data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 motion-reduce:animate-none lg:hidden" />
            <Dialog.Content
              aria-describedby={undefined}
              onCloseAutoFocus={scrollToPendingAnchor}
              className="rv-portal fixed inset-y-0 right-0 z-[60] flex h-dvh w-full flex-col overflow-y-auto border-l border-rv-border bg-rv-chrome px-4 pb-6 text-rv-text data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right motion-reduce:animate-none sm:max-w-md sm:px-6 lg:hidden"
            >
              <div className="flex h-16 shrink-0 items-center justify-between">
                <Dialog.Title className="rv-eyebrow">{a11y.menuTitle}</Dialog.Title>
                <Dialog.Close
                  aria-label={a11y.closeMenu}
                  className="inline-flex size-11 items-center justify-center rounded-rv hover:bg-rv-text/5"
                >
                  <X className="size-6" aria-hidden="true" strokeWidth={1.5} />
                </Dialog.Close>
              </div>

              <nav aria-label={a11y.primaryNav} className="mt-2">
                <Accordion.Root type="single" collapsible className="border-t border-rv-border">
                  <DrawerSection value="services" label={nav.services}>
                    <ul>
                      {services.items.map(({ id, name, description }) => {
                        const Icon = SERVICE_ICONS[id]
                        return (
                          <li key={id}>
                            <Link href={`/services#service-${id}`} onClick={(e) => handleDrawerLinkClick(e, `/services#service-${id}`)} className="flex gap-4 py-3">
                              <Icon className="mt-0.5 size-5 shrink-0 text-rv-accent" aria-hidden="true" strokeWidth={1.75} />
                              <span>
                                <span className="block font-display text-[17px] font-bold leading-tight tracking-[-0.02em]">{name}</span>
                                <span className="mt-1 block text-[15px] leading-snug text-rv-muted">{description}</span>
                              </span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                    <p className="mt-2 text-[15px] text-rv-muted">
                      {services.alsoTitle} <span className="ml-1 font-medium text-rv-text">{services.also.join(", ")}</span>
                    </p>
                    <Link
                      href="/#services"
                      onClick={(e) => handleDrawerLinkClick(e, "/#services")}
                      className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-4 w-full")}
                    >
                      {megaMenu.allServices}
                      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                    </Link>
                  </DrawerSection>

                  <DrawerSection value="products" label={nav.products}>
                    <ul className="divide-y divide-rv-border">
                      {products.map((product) => (
                        <li key={product.slug} className="relative flex gap-3.5 py-3.5">
                          <Image src={product.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-rv border border-rv-border bg-rv-logo-tile object-contain" />
                          <div className="min-w-0 flex-1">
                            {/* Stretched over the row; the live-site link sits above it. */}
                            <Link
                              href={`/products/${product.slug}`}
                              onClick={() => setMenuOpen(false)}
                              aria-label={product.explore}
                              className="block font-display text-lg font-bold leading-tight tracking-[-0.025em] after:absolute after:inset-0"
                            >
                              {product.name}
                            </Link>
                            <p className="mt-0.5 text-[13px] leading-tight text-rv-muted">{megaMenu.categories[product.category]}</p>
                            <p className="mt-1.5 text-[15px] leading-snug">{product.description}</p>
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => track("platform_click", { platform: product.slug, section: "mega_menu" })}
                              className="relative z-10 -mb-2 flex min-h-11 w-fit items-center gap-1 text-sm text-rv-muted"
                            >
                              <span className="sr-only">{megaMenu.visitLive}: </span>
                              {product.host}
                              <ArrowUpRight className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
                              <span className="sr-only">{a11y.opensInNewTab}</span>
                            </a>
                            {product.subProducts.length > 0 ? (
                              <SubProductLinks product={product} copy={megaMenu} newTabLabel={a11y.opensInNewTab} className="relative z-10 -mb-2 w-fit" />
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ul>
                    <Link href="/products" onClick={() => setMenuOpen(false)} className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-3 w-full")}>
                      {megaMenu.exploreAll}
                      <ArrowRight aria-hidden="true" strokeWidth={1.75} />
                    </Link>
                  </DrawerSection>
                </Accordion.Root>

                <ul className="divide-y divide-rv-border border-b border-rv-border">
                  {drawerLinks.map((link) => (
                    <li key={link.href}>{drawerLink(link.href, link.label)}</li>
                  ))}
                </ul>
              </nav>

              <div className="mt-8 space-y-3">
                <p id="mobile-language-label" className="text-sm font-medium text-rv-muted">
                  {a11y.language}
                </p>
                <div role="group" aria-labelledby="mobile-language-label" className="flex flex-wrap items-center gap-2">
                  {LANDING_LOCALES.map((l) => (
                    <button
                      key={l}
                      type="button"
                      aria-pressed={locale === l}
                      aria-label={`${LOCALE_LABELS[l]}, ${LOCALE_NAMES[l]}`}
                      lang={l}
                      disabled={isSwitchingLocale}
                      onClick={() => changeLocale(l)}
                      className={cn(
                        "inline-flex min-h-11 min-w-12 items-center justify-center rounded-rv border px-4 text-sm font-medium transition-colors",
                        locale === l ? "border-rv-text text-rv-text" : "border-rv-border text-rv-muted hover:text-rv-text",
                      )}
                    >
                      {LOCALE_LABELS[l]}
                    </button>
                  ))}
                  <LandingThemeToggle label={a11y.toggleTheme} />
                </div>
              </div>

              <div className="mt-auto pt-8">
                <TrackedLink
                  href="/#contact"
                  event="cta_click"
                  eventProps={{ section: "mobile_menu", cta: "start_project" }}
                  onClick={(e) => handleDrawerLinkClick(e, "/#contact")}
                  className={cn(buttonVariants({ size: "lg" }), "w-full")}
                >
                  {nav.cta}
                </TrackedLink>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  )
}

function DrawerSection({ value, label, children }: { value: string; label: string; children: ReactNode }) {
  return (
    <Accordion.Item value={value} className="border-b border-rv-border">
      <Accordion.Header>
        <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between text-left text-lg font-medium data-[state=open]:text-rv-accent">
          {label}
          <ChevronDown
            aria-hidden="true"
            strokeWidth={1.75}
            className="size-5 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
          />
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
        <div className="pb-6">{children}</div>
      </Accordion.Content>
    </Accordion.Item>
  )
}
