import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { cn } from "@/lib/utils"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"

/**
 * Four numbered steps on a line. The last one has no end: the Operate line keeps going past the
 * edge of the window (and fades out at the bottom of the list on small screens).
 */
export function ProcessSection({ copy }: { copy: LandingLocaleMessages["process"] }) {
  return (
    <section id="process" aria-labelledby="process-heading" className="rv-section overflow-x-clip">
      <Container>
        <SectionHeader id="process-heading" title={copy.title} intro={copy.intro} />

        <ol className="mt-10 md:mt-14 lg:grid lg:grid-cols-4">
          {copy.steps.map((step, index) => {
            const last = index === copy.steps.length - 1
            return (
              <li key={step.title} className="relative pb-9 pl-16 last:pb-0 lg:pb-0 lg:pl-0 lg:pr-8 lg:last:pr-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute bottom-0 left-[21px] top-0 w-0.5 lg:bottom-auto lg:left-0 lg:top-[21px] lg:h-0.5",
                    last
                      ? "bg-gradient-to-b from-rv-accent to-transparent lg:w-screen lg:bg-rv-accent lg:bg-none"
                      : "bg-rv-tint-strong lg:w-full",
                  )}
                />
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute left-0 top-0 flex size-11 items-center justify-center rounded-full border-2 border-rv-accent font-display text-lg font-bold lg:relative",
                    last ? "bg-rv-accent-fill text-rv-on-accent" : "bg-rv-bg text-rv-accent",
                  )}
                >
                  {index + 1}
                </span>

                <h3 className="pt-1.5 font-display text-[1.5rem] font-bold leading-tight tracking-[-0.03em] lg:mt-6 lg:pt-0">{step.title}</h3>
                <p className="mt-2 max-w-md text-rv-muted">{step.description}</p>
                <p className="mt-3 text-base">
                  <span className="block text-sm text-rv-muted">{copy.youGet}</span>
                  <span className="font-semibold">{step.deliverable}</span>
                </p>
              </li>
            )
          })}
        </ol>
      </Container>
    </section>
  )
}
