"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { postHogOptions, resolveSiteAnalytics, siteAnalyticsEnv, standardProperties, toPostHogEvent } from "@/lib/posthog"

type PostHog = typeof import("posthog-js/dist/module.slim").default

const config = resolveSiteAnalytics(siteAnalyticsEnv())

/**
 * Sends the public site's page views and its own events (`revosso:track`, see lib/analytics.ts) to PostHog, when this
 * build may (lib/posthog.ts). The SDK loads in its own chunk, only then; nothing here can break a page.
 */
export function PostHogAnalytics() {
  const pathname = usePathname()
  const client = useRef<Promise<PostHog | null> | null>(null)

  useEffect(() => {
    if (!config.on) {
      // A key that is set but unusable is a mistake worth seeing; never the key itself.
      if (config.keyGiven) console.warn(`[analytics] PostHog is off: ${config.reason}.`)
      return
    }
    client.current ??= Promise.all([
      import("posthog-js/dist/module.slim"),
      import("posthog-js/dist/extension-bundles"),
      import("posthog-js/dist/web-vitals"),
    ])
      .then(([{ default: posthog }, { AnalyticsExtensions }]) => {
        posthog.init(config.key, {
          ...postHogOptions(config),
          extensionClasses: { webVitalsAutocapture: AnalyticsExtensions.webVitalsAutocapture },
        })
        posthog.register(standardProperties(config))
        return posthog
      })
      .catch(() => null)
    const onTrack = (event: Event) => {
      const captured = toPostHogEvent((event as CustomEvent).detail)
      if (!captured) return
      void client.current?.then((posthog) => {
        try {
          posthog?.capture(captured.event, captured.properties)
        } catch {
          // Analytics never breaks the site.
        }
      })
    }
    window.addEventListener("revosso:track", onTrack)
    return () => window.removeEventListener("revosso:track", onTrack)
  }, [])

  useEffect(() => {
    if (!config.on) return
    void client.current?.then((posthog) => {
      try {
        posthog?.capture("$pageview")
      } catch {
        // Analytics never breaks the site.
      }
    })
  }, [pathname])

  return null
}
