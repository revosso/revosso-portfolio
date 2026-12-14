import type { Metadata } from "next"

export const SITE_NAME = "Revosso"

export const SITE_TITLE = "Revosso | Software development, hosting and support"

export const SITE_DESCRIPTION =
  "Revosso builds custom software, deploys and hosts existing platforms, and provides ongoing maintenance and support. We also develop and operate our own digital products."

/** Page background per theme; drives the browser `theme-color`. Mirrors `--rv-bg`. */
export const THEME_COLORS = { light: "#FFFFFF", dark: "#0C1828" } as const

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://revosso.com").replace(/\/$/, "")
}

type SocialCard = { title: string; description: string; path: string; image?: { url: string; width: number; height: number; alt: string } }

/**
 * Open Graph and Twitter metadata for an inner page. Next.js replaces (does not merge) the
 * root `openGraph`, so a page that sets its own title must repeat the site name and image.
 */
export function socialMetadata({ title, description, path, image }: SocialCard): Pick<Metadata, "openGraph" | "twitter"> {
  const images = [image ?? { url: "/opengraph-image", width: 1200, height: 630, alt: SITE_TITLE }]
  return {
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  }
}
