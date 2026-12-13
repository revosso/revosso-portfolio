import type { ReactNode } from "react"
import Image from "next/image"
import { PHOTOS, type PhotoKey } from "@/lib/photos"
import { PLATFORM_SCREENSHOTS, type PlatformScreenshotKey } from "@/lib/platform-screenshots"
import { cn } from "@/lib/utils"

type ScreenshotProps = {
  shot: PlatformScreenshotKey
  alt: string
  /** Required: frames render at very different widths across the page. */
  sizes: string
  priority?: boolean
  className?: string
}

export function Screenshot({ shot, alt, sizes, priority, className }: ScreenshotProps) {
  const { src, width, height, blurDataURL } = PLATFORM_SCREENSHOTS[shot]
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      priority={priority}
      fetchPriority={priority ? "high" : undefined}
      placeholder="blur"
      blurDataURL={blurDataURL}
      className={cn("block h-auto w-full", className)}
    />
  )
}

type PhotoProps = {
  photo: PhotoKey
  alt: string
  sizes: string
  /** Sets the size of the box; the photo fills it. */
  className?: string
  /** Use `object-*` to keep the subject in view when the box crops the photo. */
  imageClassName?: string
}

export function Photo({ photo, alt, sizes, className, imageClassName }: PhotoProps) {
  const { src, blurDataURL } = PHOTOS[photo]
  return (
    <div className={cn("relative overflow-hidden bg-rv-tint", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" blurDataURL={blurDataURL} className={cn("object-cover", imageClassName)} />
    </div>
  )
}

/** A cut-out photo (transparent background): shown whole, on whatever is behind it. */
export function CutoutPhoto({ photo, alt, sizes, className }: Omit<PhotoProps, "imageClassName">) {
  const { src, width, height } = PHOTOS[photo]
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={cn("block h-auto", className)} />
}

type BrowserFrameProps = {
  /** Shown in the address bar. */
  host: string
  children: ReactNode
  className?: string
}

export function BrowserFrame({ host, children, className }: BrowserFrameProps) {
  return (
    <div className={cn("overflow-hidden rounded-rv-frame border border-rv-border bg-rv-chrome shadow-rv-frame", className)}>
      <div className="flex items-center gap-3 border-b border-rv-border bg-rv-chrome px-3 py-2 md:px-4 md:py-2.5" aria-hidden="true">
        <div className="flex gap-1.5">
          <span className="size-2 rounded-full bg-rv-text/15" />
          <span className="size-2 rounded-full bg-rv-text/15" />
          <span className="size-2 rounded-full bg-rv-text/15" />
        </div>
        <span className="truncate text-[12px] leading-4 text-rv-muted">{host}</span>
      </div>
      {children}
    </div>
  )
}

type PhoneFrameProps = {
  children: ReactNode
  /** Must set the width: every detail of the frame scales with it. */
  className?: string
  /** For a phone that runs off the end of its stage. The stage crops it, so place it by its top edge. */
  open?: boolean
}

/**
 * A phone around a real capture. Sizes are in `cqw` (share of the phone's width), so the frame
 * keeps its proportions from a thumbnail in the menu to a full-height device.
 */
export function PhoneFrame({ children, className, open }: PhoneFrameProps) {
  return (
    <div className={cn("relative [container-type:inline-size]", className)}>
      <span aria-hidden="true" className="absolute -left-[0.7cqw] top-[34cqw] h-[11cqw] w-[2cqw] rounded-[1cqw] bg-[#33435a]" />
      <span aria-hidden="true" className="absolute -left-[0.7cqw] top-[49cqw] h-[11cqw] w-[2cqw] rounded-[1cqw] bg-[#33435a]" />
      <span aria-hidden="true" className="absolute -right-[0.7cqw] top-[42cqw] h-[18cqw] w-[2cqw] rounded-[1cqw] bg-[#33435a]" />
      <div
        className={cn(
          "relative bg-[linear-gradient(120deg,#5b6d86,#16243a_9%,#0d1828_50%,#16243a_91%,#5b6d86)] shadow-rv-frame",
          open ? "rounded-t-[15cqw] px-[3.2cqw] pt-[3.2cqw]" : "rounded-[15cqw] p-[3.2cqw]",
        )}
      >
        <div className={cn("overflow-hidden bg-[#f8fafc]", open ? "rounded-t-[12cqw]" : "rounded-[12cqw]")}>
          {/* The captures start below the status bar; keep its space so content clears the camera. */}
          <div aria-hidden="true" className="flex h-[12.5cqw] items-center justify-center">
            <span className="h-[6.4cqw] w-[25cqw] rounded-full bg-[#0d1828]" />
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

type LaptopFrameProps = {
  children: ReactNode
  /** Must set the width: every detail of the frame scales with it. */
  className?: string
}

/** An open laptop around a real capture, with the edge of its base below the screen. */
export function LaptopFrame({ children, className }: LaptopFrameProps) {
  return (
    <div className={cn("relative [container-type:inline-size]", className)}>
      <div className="relative mx-[6%] rounded-t-[2.2cqw] bg-[#0d1828] px-[1.1cqw] pb-[1.3cqw] pt-[2.1cqw] shadow-rv-frame ring-1 ring-[#5b6d86]/60">
        <span aria-hidden="true" className="absolute left-1/2 top-[0.8cqw] size-[0.6cqw] -translate-x-1/2 rounded-full bg-[#3a4d68]" />
        <div className="overflow-hidden rounded-[0.5cqw] bg-white">{children}</div>
      </div>
      <div
        aria-hidden="true"
        className="relative h-[2.3cqw] rounded-b-[2cqw] rounded-t-[0.4cqw] bg-[linear-gradient(#eef2f7,#c3cedb_35%,#8b9bb0)] shadow-[0_1.6cqw_2.4cqw_-0.8cqw_rgb(13_24_40/0.45)]"
      >
        <span className="absolute left-1/2 top-0 h-[0.9cqw] w-[13cqw] -translate-x-1/2 rounded-b-[0.8cqw] bg-[#9fadbf]" />
      </div>
    </div>
  )
}
