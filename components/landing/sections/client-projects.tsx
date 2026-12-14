import type { CSSProperties } from "react"
import Image from "next/image"
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react"
import { CLIENT_PROJECTS } from "@/content/client-projects"
import type { LandingLocale } from "@/lib/landing-locale"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { buttonVariants } from "@/components/landing/ui/button"
import { LaptopFrame, Screenshot } from "@/components/landing/ui/media"
import { Container, SectionHeader } from "@/components/landing/ui/primitives"
import { TrackedLink } from "@/components/landing/ui/tracked-link"

type ClientProjectsSectionProps = {
  copy: LandingLocaleMessages["clientProjects"]
  visitLabel: string
  newTabLabel: string
  locale: LandingLocale
}

/**
 * Software that belongs to clients. Navy, so it never reads as one more Revosso product. One
 * panel per entry in `CLIENT_PROJECTS`: what the platform is and offers, with a screenshot when available.
 */
export function ClientProjectsSection({ copy, visitLabel, newTabLabel, locale }: ClientProjectsSectionProps) {
  return (
    <section id="client-projects" aria-labelledby="client-projects-heading" className="rv-section border-t border-rv-border">
      <Container>
        <SectionHeader id="client-projects-heading" title={copy.title} intro={copy.intro} />

        <ul className="mt-10 space-y-6 md:mt-14">
          {CLIENT_PROJECTS.map((project) => {
            const item = project.copy[locale]
            return (
              <li key={project.slug} style={{ "--rv-ink-accent": project.accent } as CSSProperties} className="rv-ink rounded-rv-frame">
                <article
                  aria-label={project.name}
                  className={`grid grid-cols-[minmax(0,1fr)] gap-10 p-6 sm:p-8 lg:items-center lg:gap-16 lg:p-12 ${project.shot ? "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]" : ""}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-3.5">
                      {project.logo ? (
                        <Image src={project.logo} alt="" width={48} height={48} className="size-11 rounded-rv object-contain" />
                      ) : (
                        <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-rv border border-rv-accent/40 bg-rv-accent/10 text-sm font-bold text-rv-accent">
                          {project.name.split(" ").map((part) => part[0]).join("").slice(0, 2)}
                        </span>
                      )}
                      <h3 className="font-display text-[1.75rem] font-bold leading-none tracking-[-0.035em] md:text-[2.25rem]">{project.name}</h3>
                      <p className="rounded-full border border-rv-accent/50 px-3 py-0.5 text-sm font-medium text-rv-accent">{copy.tag}</p>
                    </div>
                    <p className="mt-5 max-w-xl text-xl leading-snug">{item.tagline}</p>
                    <p className="mt-3 max-w-xl text-rv-muted">{item.description}</p>
                    <ul className="mt-5 space-y-2">
                      {item.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-base">
                          <Check className="mt-1 size-4 shrink-0 text-rv-accent" aria-hidden="true" strokeWidth={2.5} />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <TrackedLink
                      href={project.url}
                      external
                      event="platform_click"
                      eventProps={{ platform: project.slug, section: "client_projects", destination: "live_site" }}
                      className={buttonVariants({ variant: "outline", className: "mt-7" })}
                    >
                      {visitLabel.replace("{host}", project.host)}
                      <ArrowUpRight aria-hidden="true" strokeWidth={2} />
                      <span className="sr-only">{newTabLabel}</span>
                    </TrackedLink>
                  </div>
                  {project.shot ? (
                    <LaptopFrame className="mx-auto w-full max-w-[30rem]">
                      <Screenshot shot={project.shot} alt={item.alt} sizes="(min-width: 1024px) 410px, (min-width: 560px) 410px, 74vw" />
                    </LaptopFrame>
                  ) : null}
                </article>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}
