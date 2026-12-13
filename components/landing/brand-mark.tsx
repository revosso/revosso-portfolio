import { REVOSSO_MARK_SRC } from "@/lib/brand"
import { cn } from "@/lib/utils"

/** Revosso symbol and wordmark. Decorative: the parent link carries the accessible name. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- a 2 KB SVG gains nothing from the image optimizer */}
      <img src={REVOSSO_MARK_SRC} alt="" width={30} height={32} className="h-8 w-auto" />
      <span className="font-display text-[22px] font-bold tracking-[-0.035em]">Revosso</span>
    </span>
  )
}
