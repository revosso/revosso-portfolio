import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PRODUCTS } from "@/content/products"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { cn } from "@/lib/utils"
import { Container } from "@/components/landing/ui/primitives"

/** The two sides of the company in words: what we build for clients, on navy, and what we own, on light blue. */
export function PositioningSection({ copy }: { copy: LandingLocaleMessages["positioning"] }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="rv-section">
      <Container>
        <h2 id="about-heading" className="rv-h2 max-w-4xl text-balance">
          {copy.title}
        </h2>

        <div className="mt-10 grid gap-4 md:mt-14 lg:grid-cols-2 lg:gap-6">
          <Side
            title={copy.clientsTitle}
            body={copy.clientsBody}
            items={copy.clientsItems}
            className="rv-ink"
            links={
              <>
                <SideLink href="/#services">{copy.clientsLink}</SideLink>
                <SideLink href="/#client-projects">{copy.clientsWorkLink}</SideLink>
              </>
            }
          />
          <Side
            title={copy.productsTitle}
            body={copy.productsBody}
            items={PRODUCTS.map((product) => product.name)}
            className="bg-rv-tint"
            links={<SideLink href="/products">{copy.productsLink}</SideLink>}
          />
        </div>

        <p className="mt-8 max-w-3xl text-lg font-medium text-balance md:mt-10 md:text-xl">{copy.bridge}</p>
      </Container>
    </section>
  )
}

type SideProps = { title: string; body: string; items: readonly string[]; links: ReactNode; className: string }

function Side({ title, body, items, links, className }: SideProps) {
  return (
    <div className={cn("flex flex-col rounded-rv-frame p-6 sm:p-8 lg:p-10", className)}>
      <h3 className="font-display text-[1.625rem] font-bold leading-tight tracking-[-0.03em] md:text-[2rem]">{title}</h3>
      <p className="mt-3 max-w-lg text-rv-muted">{body}</p>
      <ul className="mb-5 mt-6 flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-rv-border px-3.5 py-1 text-[15px] font-medium">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-x-7">{links}</div>
    </div>
  )
}

function SideLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="rv-link inline-flex min-h-11 items-center gap-1.5">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
    </Link>
  )
}
