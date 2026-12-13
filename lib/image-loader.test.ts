import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import imageLoader from "./image-loader"
import { IMAGE_SIZES } from "./image-sizes"
import { PHOTOS } from "./photos"
import { PLATFORM_SCREENSHOTS } from "./platform-screenshots"

const REQUESTED_WIDTHS = [640, 750, 828, 1080, 1200, 1920, 2048, 3840]

describe("imageLoader", () => {
  it("only ever points to files that exist", () => {
    for (const { src } of [...Object.values(PLATFORM_SCREENSHOTS), ...Object.values(PHOTOS)]) {
      for (const width of REQUESTED_WIDTHS) {
        const url = imageLoader({ src, width })
        expect(existsSync(path.join(process.cwd(), "public", url)), url).toBe(true)
      }
    }
  })

  it("picks the smallest size that is large enough, then the original", () => {
    expect(imageLoader({ src: "/platforms/revofin-app.webp", width: 750 })).toBe("/platforms/revofin-app-828.webp")
    expect(imageLoader({ src: "/platforms/revofin-app.webp", width: 2048 })).toBe("/platforms/revofin-app.webp")
  })

  it("leaves images without prepared sizes alone", () => {
    expect(imageLoader({ src: "/platforms/logos/revofin.png", width: 96 })).toBe("/platforms/logos/revofin.png")
  })

  it("lists only real images", () => {
    for (const src of Object.keys(IMAGE_SIZES)) expect(existsSync(path.join(process.cwd(), "public", src)), src).toBe(true)
  })
})
