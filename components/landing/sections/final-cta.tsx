import type { LandingLocale } from "@/lib/landing-locale"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"
import { CONTACT_EMAIL } from "@/lib/landing-content"
import { CalendlyCta } from "@/components/landing/ui/calendly-cta"
import { Container } from "@/components/landing/ui/primitives"
import { ContactForm } from "@/components/landing/sections/contact-form"

type FinalCtaSectionProps = {
  copy: LandingLocaleMessages["finalCta"]
  formCopy: LandingLocaleMessages["contactForm"]
  a11y: LandingLocaleMessages["a11y"]
  locale: LandingLocale
}

export function FinalCtaSection({ copy, formCopy, a11y, locale }: FinalCtaSectionProps) {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="rv-ink rv-section relative overflow-hidden">
      {/* Same fold as the hero, closing the page. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-rv-ink-raised/60 [clip-path:polygon(0_0,100%_45%,100%_100%,0_100%)]"
      />
      <Container className="relative grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-20">
        <div className="flex flex-col">
          <h2 id="contact-heading" className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-bold leading-[1.02] tracking-[-0.045em] text-balance">
            {copy.title}
          </h2>
          <p className="mt-6 max-w-md text-lg text-rv-muted md:text-xl">{copy.body}</p>

          <div className="mt-10 lg:mt-auto lg:pt-16">
            <p className="font-semibold">{copy.callIntro}</p>
            <CalendlyCta
              label={copy.primaryCta}
              section="final_cta"
              ctaId="book_call"
              newTabLabel={a11y.opensInNewTab}
              variant="outline"
              size="lg"
              className="mt-3 w-full sm:w-auto"
            />
            <p className="mt-6 text-rv-muted">
              {copy.emailIntro}{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="rv-link inline-flex min-h-11 items-center">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="rv-panel rounded-rv-frame bg-rv-surface-raised p-5 text-rv-text shadow-rv-frame sm:p-9">
          <h3 className="mb-7 font-display text-2xl font-bold tracking-[-0.025em]">{copy.formIntro}</h3>
          <ContactForm copy={formCopy} locale={locale} />
        </div>
      </Container>
    </section>
  )
}
