import { ArrowRight } from "lucide-react"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { buttonVariants } from "@/components/landing/ui/button"
import { Container } from "@/components/landing/ui/primitives"
import { TrackedLink } from "@/components/landing/ui/tracked-link"
import { HeroShowcase } from "@/components/landing/sections/hero-showcase"

type HeroSectionProps = {
  copy: LandingLocaleMessages["hero"]
}

export function HeroSection({ copy, categories }: HeroSectionProps) {
  return (
    <>
      <section id="top" aria-labelledby="hero-heading" className="relative overflow-hidden bg-rv-tint">
        {/* The fold of the Revosso symbol, the one piece of decoration on the page. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[38%] bg-rv-tint-strong/70 [clip-path:polygon(0_55%,100%_0,100%_100%,0_100%)]"
        />

        <Container className="relative grid grid-cols-[minmax(0,1fr)] gap-12 pb-14 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[minmax(0,13fr)_minmax(0,12fr)] lg:items-center lg:gap-14 lg:pb-24 lg:pt-20">
          <div>
            <h1 id="hero-heading" className="rv-display">
              <span className="block text-balance">{copy.titleBuild} </span>
              <span className="block text-balance text-rv-accent">{copy.titleRun}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-rv-muted md:text-xl md:leading-relaxed">{copy.subtitle}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <TrackedLink
                href="/#contact"
                event="cta_click"
                eventProps={{ section: "hero", cta: "start_project" }}
                className={buttonVariants({ size: "lg", className: "whitespace-nowrap" })}
              >
                {copy.primaryCta}
              </TrackedLink>
              <TrackedLink
                href="/#platforms"
                event="cta_click"
                eventProps={{ section: "hero", cta: "see_products" }}
                className={buttonVariants({ variant: "outline", size: "lg", className: "whitespace-nowrap" })}
              >
                {copy.secondaryCta}
                <ArrowRight aria-hidden="true" strokeWidth={2} />
              </TrackedLink>
            </div>
          </div>

          <HeroShowcase label={copy.showcaseLabel} />
        </Container>
      </section>

    </>
  )
}
