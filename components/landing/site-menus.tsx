"use client"

import { useCallback, useEffect, useId, useRef, useState, type FocusEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowRight, ArrowUpRight, Blocks, ChevronDown, CloudCog, Layers, MonitorSmartphone, RefreshCw, Waypoints,
  type LucideIcon,
} from "lucide-react"
import type { ProductCategory, ProductSlug } from "@/content/products"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { track } from "@/lib/analytics"
import { cn } from "@/lib/utils"
import { ProductPreview } from "@/components/landing/product-preview"

export type MenuProduct = {
  slug: ProductSlug
  name: string
  category: ProductCategory
  logo: string
  url: string
  host: string
  description: string
  /** "Explore Revofin", translated. */
  explore: string
  subProducts: { tag: string; url: string }[]
}

type ServiceId = keyof LandingLocaleMessages["services"]["features"]
export type MenuService = { id: ServiceId; name: string; description: string }

export type MenuServices = {
  items: MenuService[]
  alsoTitle: string
  also: string[]
  /** Text of the link to the client projects section. */
  clientsLink: string
}

export type SiteMenuCopy = LandingLocaleMessages["megaMenu"]

export const SERVICE_ICONS: Record<ServiceId, LucideIcon> = {
  custom: Blocks,
  apps: MonitorSmartphone,
  architecture: Layers,
  integrations: Waypoints,
  cloud: CloudCog,
  modernization: RefreshCw,
}

type MenuId = "products" | "services"

const OPEN_DELAY = 90
const CLOSE_DELAY = 240
/** A click this soon after the pointer opened the menu is the same intent, not a request to close it. */
const HOVER_CLICK_GRACE = 600

/** Links in a grid, by the number of columns actually on screen. */
function nextInGrid(items: HTMLElement[], current: number, key: string) {
  const top = items[0].getBoundingClientRect().top
  const columns = Math.max(1, items.filter((item) => Math.abs(item.getBoundingClientRect().top - top) < 4).length)
  switch (key) {
    case "ArrowRight": return items[current + 1]
    case "ArrowLeft": return items[current - 1]
    case "ArrowDown": return items[current + columns]
    case "ArrowUp": return items[current - columns]
    case "Home": return items[0]
    case "End": return items[items.length - 1]
  }
}

type SiteMenusProps = {
  labels: Record<MenuId, string>
  copy: SiteMenuCopy
  products: MenuProduct[]
  services: MenuServices
  newTabLabel: string
  productsActive: boolean
}

/**
 * Products and Services in the desktop navigation (`lg` and up). Two list items, to be placed
 * first in the nav list. Each is a button that discloses a panel of plain links, so no ARIA menu
 * roles. Below `lg` the same content is in the header drawer.
 */
export function SiteMenus({ labels, copy, products, services, newTabLabel, productsActive }: SiteMenusProps) {
  const pathname = usePathname()
  const baseId = useId()
  const [open, setOpen] = useState<MenuId | null>(null)
  // A panel is added to the page on first approach, then kept so that it can fade out.
  const [mounted, setMounted] = useState<Record<MenuId, boolean>>({ products: false, services: false })
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const hoverOpenedAt = useRef(0)
  const roots = useRef<Record<MenuId, HTMLLIElement | null>>({ products: null, services: null })

  const close = useCallback(() => {
    clearTimeout(timer.current)
    setOpen(null)
  }, [])

  const mount = (id: MenuId) => setMounted((current) => (current[id] ? current : { ...current, [id]: true }))

  const show = (id: MenuId) => {
    clearTimeout(timer.current)
    mount(id)
    setOpen(id)
  }

  useEffect(() => close(), [pathname, close])
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key !== "Escape") return
      const root = roots.current[open]
      if (root?.contains(document.activeElement)) root.querySelector<HTMLElement>("button")?.focus()
      close()
    }
    const onPointer = (e: globalThis.PointerEvent) => {
      if (!roots.current[open]?.contains(e.target as Node)) close()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onPointer)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onPointer)
    }
  }, [open, close])

  // Opening waits a moment so that crossing the nav opens nothing; moving from one open menu to the other doesn't wait as long.
  const onTriggerEnter = (id: MenuId) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    clearTimeout(timer.current)
    mount(id)
    if (open === id) return
    timer.current = setTimeout(() => {
      hoverOpenedAt.current = Date.now()
      setOpen(id)
    }, OPEN_DELAY)
  }
  const onPanelEnter = (e: PointerEvent) => {
    if (e.pointerType === "mouse") clearTimeout(timer.current)
  }
  const onLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setOpen(null), CLOSE_DELAY)
  }

  const onTriggerClick = (id: MenuId) => () => {
    if (open !== id) return show(id)
    if (Date.now() - hoverOpenedAt.current > HOVER_CLICK_GRACE) close()
  }

  const onTriggerKeyDown = (id: MenuId) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowDown") return
    e.preventDefault()
    show(id)
    // Two frames: the panel has to be rendered and visible before it can take focus.
    requestAnimationFrame(() =>
      requestAnimationFrame(() => roots.current[id]?.querySelector<HTMLElement>("[data-menu-item]")?.focus()),
    )
  }

  const onPanelKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>("[data-menu-item]")]
    const current = items.indexOf(document.activeElement as HTMLElement)
    if (current < 0) return
    const next = nextInGrid(items, current, e.key)
    if (!next) return
    e.preventDefault()
    next.focus()
  }

  // Tabbing out of a menu closes it. `relatedTarget` is null when the click landed on nothing focusable.
  const onBlur = (id: MenuId) => (e: FocusEvent<HTMLLIElement>) => {
    if (open === id && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) close()
  }

  const item = (id: MenuId, active: boolean, label: string, children: ReactNode) => {
    const isOpen = open === id
    const panelId = `${baseId}-${id}`
    return (
      <li
        key={id}
        ref={(node) => {
          roots.current[id] = node
        }}
        onBlur={onBlur(id)}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={mounted[id] ? panelId : undefined}
          onClick={onTriggerClick(id)}
          onFocus={() => mount(id)}
          onKeyDown={onTriggerKeyDown(id)}
          onPointerEnter={onTriggerEnter(id)}
          onPointerLeave={onLeave}
          className={cn(
            "group inline-flex min-h-11 items-center gap-1.5 rounded-rv px-3.5 text-[15px] font-medium text-rv-text transition-colors hover:text-rv-accent aria-expanded:bg-rv-text/[0.06] aria-expanded:text-rv-accent",
            active && "text-rv-accent",
          )}
        >
          {labels[id]}
          <ChevronDown
            aria-hidden="true"
            strokeWidth={2}
            className="size-3.5 transition-transform duration-200 group-aria-expanded:rotate-180 motion-reduce:transition-none"
          />
        </button>

        {mounted[id] ? (
          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 top-full",
              isOpen
                ? "z-10 animate-in fade-in-0 slide-in-from-top-2 duration-200 motion-reduce:animate-none"
                : "invisible opacity-0 transition-[opacity,visibility] duration-150 motion-reduce:transition-none",
            )}
          >
            <div className="rv-container">
              {/* The padding is part of the hover area: it bridges the gap between the bar and the panel. */}
              <div className={cn("pt-2", isOpen && "pointer-events-auto")} onPointerEnter={onPanelEnter} onPointerLeave={onLeave}>
                <div
                  id={panelId}
                  role="region"
                  aria-label={label}
                  onKeyDown={onPanelKeyDown}
                  className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-rv-frame border border-rv-border bg-rv-surface-raised shadow-[0_32px_64px_-24px_rgb(13_24_40/0.35)]"
                >
                  {children}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </li>
    )
  }

  return (
    <>
      {item("services", pathname === "/services", copy.servicesLabel, <ServicesPanel copy={copy} services={services} onNavigate={close} />)}
      {item("products", productsActive, copy.productsLabel, <ProductsPanel copy={copy} products={products} newTabLabel={newTabLabel} onNavigate={close} />)}
    </>
  )
}

const footerLinkClass = "rv-link inline-flex min-h-11 items-center gap-1.5 text-[15px]"

/** A list to scan, with one small preview that follows the pointer or the focus. */
function ProductsPanel({ copy, products, newTabLabel, onNavigate }: { copy: SiteMenuCopy; products: MenuProduct[]; newTabLabel: string; onNavigate: () => void }) {
  const [previewed, setPreviewed] = useState(products[0].slug)
  return (
    <>
      <div className="grid grid-cols-[minmax(0,1fr)_15rem] xl:grid-cols-[minmax(0,1fr)_20rem]">
        <ul className="p-3">
          {products.map((product) => (
            <li
              key={product.slug}
              onPointerEnter={() => setPreviewed(product.slug)}
              onFocus={() => setPreviewed(product.slug)}
              className="group/row relative grid grid-cols-[2.5rem_minmax(0,9.5rem)_minmax(0,1fr)_auto] items-center gap-x-4 rounded-rv-frame px-3 py-3 transition-colors hover:bg-rv-tint focus-within:bg-rv-tint xl:grid-cols-[2.5rem_11.5rem_minmax(0,1fr)_auto] xl:gap-x-5"
            >
              <Image src={product.logo} alt="" width={40} height={40} className="size-10 rounded-rv border border-rv-border bg-rv-logo-tile object-contain" />
              <div>
                {/* Stretched over the row; the live-site link sits above it. */}
                <Link
                  href={`/products/${product.slug}`}
                  data-menu-item=""
                  onClick={onNavigate}
                  aria-label={product.explore}
                  className="font-display text-lg font-bold leading-tight tracking-[-0.025em] transition-colors after:absolute after:inset-0 after:rounded-rv-frame group-hover/row:text-rv-accent focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-2 focus-visible:after:outline-rv-accent"
                >
                  {product.name}
                </Link>
                <p className="mt-0.5 text-[13px] leading-tight text-rv-muted">{copy.categories[product.category]}</p>
              </div>
              <p className="text-sm leading-snug text-rv-muted">{product.description}</p>
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track("platform_click", { platform: product.slug, section: "mega_menu" })}
                className="relative z-10 flex min-h-9 w-fit items-center gap-1 rounded-rv px-1 text-[13px] text-rv-muted hover:text-rv-text hover:underline hover:underline-offset-4"
              >
                <span className="sr-only">{copy.visitLive}: </span>
                {product.host}
                <ArrowUpRight className="size-3.5" aria-hidden="true" strokeWidth={1.75} />
                <span className="sr-only">{newTabLabel}</span>
              </a>
            </li>
          ))}
        </ul>
        <div aria-hidden="true" className="p-3 pl-0">
          <ProductPreview key={previewed} slug={previewed} alt="" className="h-full rounded-rv-frame animate-in fade-in-50 duration-200 motion-reduce:animate-none" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-8 border-t border-rv-border px-6 py-1.5">
        {products
          .filter((product) => product.subProducts.length > 0)
          .map((product) => (
            <SubProductLinks key={product.slug} product={product} copy={copy} newTabLabel={newTabLabel} />
          ))}
        <Link href="/products" onClick={onNavigate} className={cn(footerLinkClass, "ml-auto")}>
          {copy.exploreAll}
          <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
        </Link>
      </div>
    </>
  )
}

export function SubProductLinks({ product, copy, newTabLabel, className }: { product: MenuProduct; copy: SiteMenuCopy; newTabLabel: string; className?: string }) {
  const label = copy.subProductsLabel.replace("{name}", product.name)
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5 text-sm", className)}>
      <span aria-hidden="true" className="text-rv-muted">{label}</span>
      <ul aria-label={label} className="flex flex-wrap gap-x-5">
        {product.subProducts.map((sub) => (
          <li key={sub.url}>
            <a
              href={sub.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("platform_click", { platform: product.slug, section: "mega_menu", sub: sub.tag })}
              className="inline-flex min-h-11 items-center gap-1 font-medium hover:text-rv-accent hover:underline hover:underline-offset-4"
            >
              {sub.tag}
              <ArrowUpRight className="size-3.5 text-rv-muted" aria-hidden="true" strokeWidth={1.75} />
              <span className="sr-only">{newTabLabel}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServicesPanel({ copy, services, onNavigate }: { copy: SiteMenuCopy; services: MenuServices; onNavigate: () => void }) {
  return (
    <>
      <ul className="grid grid-cols-2 gap-1 p-3 xl:grid-cols-3">
        {services.items.map(({ id, name, description }) => {
          const Icon = SERVICE_ICONS[id]
          return (
            <li key={id}>
              <Link
                href={`/services#service-${id}`}
                data-menu-item=""
                onClick={onNavigate}
                className="group/service flex h-full gap-4 rounded-rv-frame p-4 transition-colors hover:bg-rv-tint focus-visible:bg-rv-tint"
              >
                <Icon className="mt-0.5 size-6 shrink-0 text-rv-accent" aria-hidden="true" strokeWidth={1.75} />
                <span>
                  <span className="block font-display text-[17px] font-bold leading-tight tracking-[-0.02em] transition-colors group-hover/service:text-rv-accent">{name}</span>
                  <span className="mt-1 block text-sm leading-snug text-rv-muted">{description}</span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-x-8 border-t border-rv-border px-7 py-1.5">
        <p className="py-2 text-sm text-rv-muted">
          {services.alsoTitle} <span className="ml-2 font-medium text-rv-text">{services.also.join(", ")}</span>
        </p>
        <div className="ml-auto flex flex-wrap gap-x-8">
          <Link href="/#client-projects" onClick={onNavigate} className={footerLinkClass}>
            {services.clientsLink}
            <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
          </Link>
          <Link href="/services" onClick={onNavigate} className={footerLinkClass}>
            {copy.allServices}
            <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
          </Link>
        </div>
      </div>
    </>
  )
}
