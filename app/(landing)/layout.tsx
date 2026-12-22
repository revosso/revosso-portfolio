import type React from "react"
import type { Viewport } from "next"
import Script from "next/script"
import { ThemeProvider } from "@/components/theme-provider"
import { PostHogAnalytics } from "@/components/landing/posthog-analytics"
import { THEME_COLORS } from "@/lib/site"
import { getWebchatConfig } from "@/lib/webchat"

export const viewport: Viewport = {
  // Light is the default theme; LandingSiteProvider updates this when a visitor switches.
  themeColor: THEME_COLORS.light,
}

/**
 * Landing Page Layout
 *
 * Public marketing site — revosso.com / revosso.local
 * No authentication required.
 */
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  const webchat = getWebchatConfig()

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      {children}
      <PostHogAnalytics />
      {webchat ? (
        <Script id="revokonek-webchat" src={webchat.src} data-public-key={webchat.publicKey} strategy="lazyOnload" />
      ) : null}
    </ThemeProvider>
  )
}
