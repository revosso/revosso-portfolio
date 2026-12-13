import { existsSync } from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { CLIENT_PROJECTS } from "@/content/client-projects"
import { PRODUCTS } from "@/content/products"
import { translations } from "./landing-data"

describe("portfolio", () => {
  it("never lists a client project among Revosso's own products", () => {
    const own = new Set(PRODUCTS.flatMap((product) => [product.slug as string, product.host]))
    for (const project of CLIENT_PROJECTS) {
      expect(own.has(project.slug), project.slug).toBe(false)
      expect(own.has(project.host), project.host).toBe(false)
    }
  })

  it("has every project in every language, with a logo on disk", () => {
    for (const item of [...PRODUCTS, ...CLIENT_PROJECTS]) {
      expect(existsSync(path.join(process.cwd(), "public", item.logo)), item.logo).toBe(true)
      for (const locale of Object.keys(translations) as (keyof typeof translations)[]) {
        expect(item.copy[locale].tagline, `${item.slug} ${locale}`).toBeTruthy()
        expect(item.copy[locale].features.length).toBe(item.copy.en.features.length)
      }
    }
  })
})
