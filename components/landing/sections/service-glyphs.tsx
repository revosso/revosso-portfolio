import type { ReactNode } from "react"
import type { LandingLocaleMessages } from "@/lib/landing-translations/types"

type ServiceId = keyof LandingLocaleMessages["services"]["features"]

const GRID = [0, 1, 2].flatMap((row) => [0, 1].map((column) => [column, row] as const))

/** One small line drawing per service, each showing the shape of that work. Decorative: the text says it. */
const DRAWINGS: Record<ServiceId, ReactNode> = {
  // A form made to measure.
  custom: (
    <>
      <rect x="2" y="3" width="92" height="54" rx="5" className="fill-rv-tint" />
      <path d="M2 14h92" />
      <path d="M12 25h28M12 35h28M12 45h18" />
      <rect x="54" y="24" width="30" height="22" rx="3" className="fill-rv-accent-fill" />
    </>
  ),
  // The same product on a desk and in a hand.
  apps: (
    <>
      <rect x="8" y="5" width="68" height="43" rx="4" className="fill-rv-tint" />
      <path d="M1 55h60" />
      <rect x="66" y="18" width="24" height="40" rx="5" className="fill-rv-accent-fill" />
      <path d="M75 23h6" className="stroke-rv-on-accent" />
    </>
  ),
  // Separate layers.
  architecture: (
    <>
      <path d="m48 33 40 12-40 12L8 45Z" className="fill-rv-tint" />
      <path d="m48 18 40 12-40 12L8 30Z" className="fill-rv-tint-strong" />
      <path d="m48 3 40 12-40 12L8 15Z" className="fill-rv-accent-fill" />
    </>
  ),
  // One platform, several systems.
  integrations: (
    <>
      <path d="M14 11 48 30 14 49M82 11 48 30l34 19" />
      {[[14, 11], [14, 49], [82, 11], [82, 49]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="8" className="fill-rv-tint" />
      ))}
      <rect x="36" y="18" width="24" height="24" rx="5" className="fill-rv-accent-fill" />
    </>
  ),
  // Release after release, in a loop.
  cloud: (
    <>
      <path d="M10 22h76M86 22c0 36-76 36-76 9" />
      <path d="m4 37 6-7 7 6" />
      {[10, 35, 61].map((x) => (
        <circle key={x} cx={x} cy="22" r="8" className="fill-rv-tint" />
      ))}
      <circle cx="86" cy="22" r="8" className="fill-rv-accent-fill" />
    </>
  ),
  // Replaced a few parts at a time.
  modernization: (
    <>
      {[0, 3, 6].map((renewed, stage) =>
        GRID.map(([column, row], index) => (
          <rect
            key={`${stage}-${index}`}
            x={3 + stage * 34 + column * 13}
            y={6 + row * 17}
            width="10"
            height="14"
            rx="2"
            className={index < renewed ? "fill-rv-accent-fill" : "fill-rv-tint"}
          />
        )),
      )}
    </>
  ),
}

export function ServiceGlyph({ id }: { id: ServiceId }) {
  return (
    <svg viewBox="0 0 96 60" aria-hidden="true" className="h-12 w-[4.8rem] md:h-[3.75rem] md:w-24 stroke-rv-accent" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      {DRAWINGS[id]}
    </svg>
  )
}
