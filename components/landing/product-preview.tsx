import type { ProductSlug } from "@/content/products"
import { BrowserFrame, LaptopFrame, PhoneFrame, Photo, Screenshot } from "@/components/landing/ui/media"
import { cn } from "@/lib/utils"

const BACKDROPS: Record<ProductSlug, string> = {
  revofin: "bg-[#d5e6f8] dark:bg-[#24466c]",
  revomaket: "bg-[#f3e6d0] dark:bg-[#4a3a20]",
  rechajem: "bg-[#c9e9dd] dark:bg-[#12493a]",
  revokonek: "bg-[#e2daf9] dark:bg-[#3a2c66]",
  relasyonm: "bg-[#f6d3df] dark:bg-[#5a2138]",
}

type ProductPreviewProps = {
  slug: ProductSlug
  /** Leave empty where the text beside the preview already says it. */
  alt: string
  /** Sets the size of the box. The preview is drawn at a fixed size and the box crops it. */
  className?: string
}

/** One small, real view of a product: its interface, or for the dating app the people it is for. */
export function ProductPreview({ slug, alt, className }: ProductPreviewProps) {
  return (
    <div className={cn("relative overflow-hidden", BACKDROPS[slug], className)}>
      <Scene slug={slug} alt={alt} />
    </div>
  )
}

function Scene({ slug, alt }: Pick<ProductPreviewProps, "slug" | "alt">) {
  switch (slug) {
    case "revofin":
      return (
        <BrowserFrame host="app.revofin.app" className="absolute left-5 top-7 w-[25rem]">
          <Screenshot shot="revofin-app" alt={alt} sizes="400px" />
        </BrowserFrame>
      )
    case "revomaket":
      return (
        <BrowserFrame host="revomaket.com" className="absolute left-5 top-7 w-[25rem]">
          <Screenshot shot="revomaket-home" alt={alt} sizes="400px" />
        </BrowserFrame>
      )
    case "rechajem":
      return (
        <PhoneFrame open className="absolute left-1/2 top-7 w-36 -translate-x-1/2">
          <Screenshot shot="rechajem-app-home" alt={alt} sizes="135px" />
        </PhoneFrame>
      )
    case "revokonek":
      return (
        <LaptopFrame className="absolute left-3 top-9 w-[27rem]">
          <Screenshot shot="revokonek-inbox" alt={alt} sizes="375px" />
        </LaptopFrame>
      )
    case "relasyonm":
      return <Photo photo="relasyonm-portrait" alt={alt} sizes="(min-width: 640px) 440px, 100vw" className="!absolute inset-0" imageClassName="object-[50%_47%] sm:object-[50%_24%]" />
  }
}
