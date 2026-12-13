import { LaptopFrame, PhoneFrame, Screenshot } from "@/components/landing/ui/media"

/**
 * Two of our products on the devices people use them on: the Revofin dashboard on a laptop and
 * the Rechajem app on a phone. The label describes both, so the images themselves are decorative.
 */
export function HeroShowcase({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="relative mx-auto w-full max-w-[38rem] pb-5 pr-[5%] lg:max-w-none lg:pb-8">
      <LaptopFrame className="w-full">
        <Screenshot shot="revofin-app" alt="" sizes="(min-width: 1296px) 480px, (min-width: 1024px) 37vw, (min-width: 660px) 510px, 75vw" priority />
      </LaptopFrame>
      <PhoneFrame className="absolute bottom-0 right-0 w-[20%]">
        <Screenshot shot="rechajem-app-home" alt="" sizes="(min-width: 660px) 115px, 18vw" />
      </PhoneFrame>
    </div>
  )
}
