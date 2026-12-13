"use client"

import { useId, useState } from "react"
import Link from "next/link"
import {
  Archive, ArrowRight, Bell, CreditCard, Database, Globe, Handshake, KeyRound, Layers, LineChart, Rocket, ShoppingCart, Smartphone, User, Waypoints, Zap,
  type LucideIcon,
} from "lucide-react"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { cn } from "@/lib/utils"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"

type Copy = LandingLocaleMessages["capabilities"]
type NodeId = keyof Copy["nodes"]
type TierId = keyof Copy["tiers"]
type ConcernId = keyof Copy["concerns"]

const TIERS: { id: TierId; nodes: NodeId[] }[] = [
  { id: "people", nodes: ["web", "mobile", "partners"] },
  { id: "entry", nodes: ["gateway", "access"] },
  { id: "services", nodes: ["accounts", "orders", "payments", "notifications"] },
  { id: "data", nodes: ["database", "cache", "queue", "backups"] },
  { id: "operations", nodes: ["pipeline", "monitoring"] },
]

const ICONS: Record<NodeId, LucideIcon> = {
  web: Globe, mobile: Smartphone, partners: Handshake, gateway: Waypoints, access: KeyRound, accounts: User, orders: ShoppingCart,
  payments: CreditCard, notifications: Bell, database: Database, cache: Zap, queue: Layers, backups: Archive, pipeline: Rocket, monitoring: LineChart,
}

/** Parts of the example system that answer each concern. */
const CONCERNS: { id: ConcernId; nodes: NodeId[] }[] = [
  { id: "architecture", nodes: ["gateway", "accounts", "orders", "payments", "notifications"] },
  { id: "apis", nodes: ["web", "mobile", "partners", "gateway"] },
  { id: "security", nodes: ["gateway", "access", "accounts", "database"] },
  { id: "reliability", nodes: ["queue", "backups", "monitoring"] },
  { id: "performance", nodes: ["gateway", "cache", "queue"] },
  { id: "automation", nodes: ["pipeline", "monitoring"] },
]

export function CapabilitiesSection({ copy }: { copy: Copy }) {
  const [active, setActive] = useState<ConcernId>("architecture")
  const diagramId = useId()
  const lit = CONCERNS.find((concern) => concern.id === active)?.nodes ?? []
  const litTiers = TIERS.flatMap((tier, index) => (tier.nodes.some((node) => lit.includes(node)) ? [index] : []))

  return (
    <section id="capabilities" aria-labelledby="capabilities-heading" className="rv-ink rv-section">
      <Container>
        <SectionHeader id="capabilities-heading" title={copy.title} intro={copy.intro} />

        <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <div role="group" aria-label={copy.concernsLabel} className="grid grid-cols-2 gap-x-4 lg:grid-cols-1">
              {CONCERNS.map(({ id }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active === id}
                  aria-controls={diagramId}
                  onClick={() => setActive(id)}
                  className={cn(
                    "flex min-h-12 items-center border-b-2 py-2 text-left font-display text-[15px] font-semibold leading-tight tracking-[-0.015em] transition-colors lg:min-h-[3.25rem] lg:border-b lg:text-lg",
                    active === id ? "border-rv-accent text-rv-text" : "border-rv-border text-rv-muted hover:text-rv-text",
                  )}
                >
                  {copy.concerns[id].name}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="mt-6 min-h-[5rem] max-w-md">
              {copy.concerns[active].description}
            </p>
            <Link href="/security" className="rv-link mt-2 hidden min-h-11 items-center gap-1.5 lg:inline-flex">
              {copy.securityLink}
              <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>

          <div>
            <figure id={diagramId} className="rounded-rv-frame border border-rv-border bg-[linear-gradient(160deg,rgb(var(--rv-accent)/0.16),transparent_55%)] p-4 sm:p-6">
              {TIERS.map((tier, index) => (
                <div key={tier.id}>
                  {index > 0 ? <Connector lit={index > litTiers[0] && index <= litTiers[litTiers.length - 1]} /> : null}
                  <div className="grid gap-2 sm:grid-cols-[6.5rem_1fr] sm:items-center sm:gap-5">
                    <p className="text-[13px] leading-tight text-rv-muted sm:text-sm">{copy.tiers[tier.id]}</p>
                    <ul className={cn("grid gap-2 sm:gap-3", tier.nodes.length === 4 ? "grid-cols-2 xl:grid-cols-4" : tier.nodes.length === 3 ? "grid-cols-3" : "grid-cols-2")}>
                      {tier.nodes.map((node) => {
                        const Icon = ICONS[node]
                        return (
                        <li
                          key={node}
                          className={cn(
                            "flex min-h-14 flex-col items-center justify-center gap-1 rounded-rv border px-2 py-2 text-center text-[13px] font-medium leading-tight transition-colors duration-300 sm:min-h-[3.75rem] sm:text-sm",
                            lit.includes(node)
                              ? "border-rv-accent bg-rv-accent font-semibold text-rv-ink shadow-[0_10px_30px_-8px_rgb(var(--rv-accent)/0.7)]"
                              : "border-rv-border bg-rv-ink text-rv-muted",
                          )}
                        >
                          <Icon className="size-4 shrink-0" aria-hidden="true" strokeWidth={1.75} />
                          {copy.nodes[node]}
                        </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>
              ))}
              <figcaption className="mt-5 border-t border-rv-border pt-3 text-sm text-rv-muted">{copy.diagramLabel}</figcaption>
            </figure>
            <Link href="/security" className="rv-link mt-6 inline-flex min-h-11 items-center gap-1.5 lg:hidden">
              {copy.securityLink}
              <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  )
}

/** The links between two tiers; bright where the highlighted parts talk to each other. */
function Connector({ lit }: { lit: boolean }) {
  return (
    <div aria-hidden="true" className={cn("flex h-5 justify-around transition-colors duration-300 sm:ml-[7.75rem] sm:h-5", lit ? "text-rv-accent" : "text-rv-text/20")}>
      {[0, 1, 2].map((line) => (
        <svg key={line} className="h-full w-0.5 overflow-visible">
          <line x1="1" y1="0" x2="1" y2="100%" stroke="currentColor" strokeWidth="1.75" className="rv-flow" />
        </svg>
      ))}
    </div>
  )
}
