import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Product } from "@/content/products"
import type { LandingLocale } from "@/lib/landing-locale"
import { cn } from "@/lib/utils"

type ProductCardProps = {
  product: Product
  locale: LandingLocale
  learnMore: string
  /** "Learn more about {name}"; gives each link a unique accessible name. */
  learnMoreAbout: string
  headingLevel?: "h2" | "h3"
  className?: string
}

/** Whole card is one link to the product page; the visible "Learn more" is decorative. */
export function ProductCard({ product, locale, learnMore, learnMoreAbout, headingLevel = "h3", className }: ProductCardProps) {
  const copy = product.copy[locale]
  const Heading = headingLevel

  return (
    <article className={cn("group relative flex flex-col rounded-rv-frame border border-rv-border p-5 transition-colors hover:bg-rv-tint", className)}>
      <Image src={product.logo} alt="" width={40} height={40} className="size-10 rounded-rv border border-rv-border bg-rv-logo-tile object-contain" />
      <Heading className="rv-h3 mt-4">
        <Link
          href={`/products/${product.slug}`}
          aria-label={learnMoreAbout.replace("{name}", product.name)}
          className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
        >
          {product.name}
        </Link>
      </Heading>
      <p className="mt-2 flex-1 text-base text-rv-muted">{copy.tagline}</p>
      <span aria-hidden="true" className="mt-4 inline-flex items-center gap-1.5 text-base font-medium text-rv-accent">
        {learnMore}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" strokeWidth={1.75} />
      </span>
    </article>
  )
}
