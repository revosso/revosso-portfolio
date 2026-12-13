import type { LandingLocale } from "@/lib/landing-locale"
import { PHOTOS } from "@/lib/photos"
import { cn } from "@/lib/utils"
import { CutoutPhoto, Screenshot } from "@/components/landing/ui/media"

type RevofinCounterProps = {
  posAlt: string
  locale: LandingLocale
  /** Must limit the width. Wherever this is used, `KitCredit` has to be shown too. */
  className?: string
}

/** The till, printer, cash drawer and scanner, and beside them the register screen. Phones show the equipment only. */
export function RevofinCounter({ posAlt, locale, className }: RevofinCounterProps) {
  return (
    <div className={cn("flex items-center gap-[3%]", className)}>
      <CutoutPhoto photo="revofin-kit" alt={PHOTOS["revofin-kit"].alt[locale]} sizes="(min-width: 640px) 360px, 80vw" className="w-full sm:w-[66%]" />
      <div className="hidden w-[31%] overflow-hidden rounded-rv border border-rv-border shadow-rv-frame sm:block">
        <Screenshot shot="revofin-pos" alt={posAlt} sizes="170px" />
      </div>
    </div>
  )
}
