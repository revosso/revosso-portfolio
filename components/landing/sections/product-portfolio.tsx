import Image from "next/image"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { PRODUCTS, type Product } from "@/content/products"
import type { LandingLocale } from "@/lib/landing-locale"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { PHOTOS } from "@/lib/photos"
import { cn } from "@/lib/utils"
import { ProductPreview } from "@/components/landing/product-preview"
import { RevofinCounter } from "@/components/landing/sections/revofin-counter"
import { buttonVariants } from "@/components/landing/ui/button"
import { KitCredit } from "@/components/landing/ui/kit-credit"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"
import { TrackedLink } from "@/components/landing/ui/tracked-link"

type ShowcaseProps = {
  copy: LandingLocaleMessages["products"]
  categories: LandingLocaleMessages["megaMenu"]["categories"]
  newTabLabel: string
  locale: LandingLocale
  /** `h3` under the home page section heading, `h2` on /products. */
  headingLevel: "h2" | "h3"
}

function ProductHeading({ item, description, categories, headingLevel: Heading }: { item: Product; description: string } & Pick<ShowcaseProps, "categories" | "headingLevel">) {
  return (
    <>
      <div className="flex items-center gap-3.5">
        <Image src={item.logo} alt="" width={48} height={48} className="size-11 shrink-0 rounded-rv border border-rv-border bg-rv-logo-tile object-contain" />
        <div>
          <Heading className="font-display text-[1.625rem] font-bold leading-none tracking-[-0.035em]">{item.name}</Heading>
          <p className="mt-1.5 text-sm leading-none text-rv-muted">{categories[item.category]}</p>
        </div>
      </div>
      <p className="mt-4 max-w-md text-rv-muted">{description}</p>
    </>
  )
}

function ProductLinks({ item, copy, newTabLabel, className }: { item: Product; className?: string } & Pick<ShowcaseProps, "copy" | "newTabLabel">) {
  return (
    <div className={cn("flex flex-wrap items-center gap-x-5", className)}>
      <TrackedLink
        href={`/products/${item.slug}`}
        event="platform_click"
        eventProps={{ platform: item.slug, section: "portfolio", destination: "product_page" }}
        className="inline-flex min-h-11 items-center gap-1.5 text-base font-semibold text-rv-accent hover:underline hover:underline-offset-4"
      >
        {copy.explore.replace("{name}", item.name)}
        <ArrowRight className="size-4" aria-hidden="true" strokeWidth={2} />
      </TrackedLink>
      <TrackedLink
        href={item.url}
        external
        event="platform_click"
        eventProps={{ platform: item.slug, section: "portfolio", destination: "live_site" }}
        className="inline-flex min-h-11 items-center gap-1 text-[15px] text-rv-muted hover:text-rv-text hover:underline hover:underline-offset-4"
      >
        <span className="sr-only">{copy.visit.replace("{host}", "")}</span>
        {item.host}
        <ArrowUpRight className="size-3.5" aria-hidden="true" strokeWidth={2} />
        <span className="sr-only">{newTabLabel}</span>
      </TrackedLink>
    </div>
  )
}

/**
 * Revofin has a physical side, so it gets the wide panel: the till it runs on, next to the register screen.
 * The equipment is black, so the panel stays lighter than the page in the dark theme.
 */
function RevofinPanel({ item, ...props }: ShowcaseProps & { item: Product }) {
  const { counter } = props.copy
  return (
    <article aria-label={item.name} className="rounded-rv-frame bg-rv-tint dark:bg-[#2b517c] dark:[--rv-accent:160_205_248] dark:[--rv-border:74_112_156] dark:[--rv-muted:206_221_238] lg:col-span-2">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-8 p-6 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-12 lg:px-10 lg:py-9">
        <div>
          <ProductHeading item={item} description={item.copy[props.locale].tagline} {...props} />
          <ul className="mt-5 space-y-2">
            {item.copy[props.locale].features.slice(0, 3).map((feature) => (
              <li key={feature} className="flex gap-3 text-base">
                <Check className="mt-1 size-4 shrink-0 text-rv-accent" aria-hidden="true" strokeWidth={2.5} />
                {feature}
              </li>
            ))}
          </ul>
          <ProductLinks item={item} {...props} className="mt-4" />
        </div>
        <RevofinCounter posAlt={counter.posAlt} locale={props.locale} className="mx-auto w-full max-w-[34rem]" />
      </div>
      <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-rv-border px-6 py-3 text-rv-muted sm:px-8 lg:px-10">
        <p className="text-[13px]">{counter.note}</p>
        <KitCredit template={counter.credit} newTabLabel={props.newTabLabel} className="text-[13px]" />
      </div>
    </article>
  )
}

/** One product, one preview. The preview sits beside the text, or in a low band above it on phones. */
function ProductPanel({ item, ...props }: ShowcaseProps & { item: Product }) {
  const alt = item.copy[props.locale].alt.preview ?? PHOTOS["relasyonm-portrait"].alt[props.locale]
  return (
    <article aria-label={item.name} className="flex flex-col overflow-hidden rounded-rv-frame border border-rv-border bg-rv-surface-raised sm:flex-row-reverse">
      <ProductPreview slug={item.slug} alt={alt} className="h-40 sm:h-auto sm:w-[38%] sm:shrink-0" />
      <div className="flex min-w-0 flex-1 flex-col p-6 sm:min-h-[17rem] lg:p-8">
        <ProductHeading item={item} description={item.copy[props.locale].menuDescription} {...props} />
        <ProductLinks item={item} {...props} className="-mb-2 mt-auto pt-3 sm:flex-col sm:items-start sm:[&>*+*]:-mt-2" />
      </div>
    </article>
  )
}

/** All five products. Shared by the home page and /products. */
export function ProductShowcases(props: ShowcaseProps) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2 lg:gap-6">
      {PRODUCTS.map((item) =>
        item.slug === "revofin" ? <RevofinPanel key={item.slug} item={item} {...props} /> : <ProductPanel key={item.slug} item={item} {...props} />,
      )}
      <p className="text-sm text-rv-muted lg:col-span-2">{props.copy.demo}</p>
    </div>
  )
}

export function ProductPortfolioSection(props: Omit<ShowcaseProps, "headingLevel">) {
  return (
    <section id="platforms" aria-labelledby="products-heading" className="rv-section border-t border-rv-border">
      <Container>
        <SectionHeader id="products-heading" title={props.copy.title} intro={props.copy.intro} />
        <div className="mt-10 md:mt-14">
          <ProductShowcases {...props} headingLevel="h3" />
        </div>
      </Container>
    </section>
  )
}
