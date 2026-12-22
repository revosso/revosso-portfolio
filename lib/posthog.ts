import type { CaptureResult } from "posthog-js"
import type { AnalyticsEvent, AnalyticsProps } from "@/lib/analytics"

/**
 * Product analytics for the public site, in PostHog: the one project every Revosso product shares (PostHog's Free plan
 * has one). Visitors stay anonymous: nobody is identified, no person profile is made, nothing is kept in the browser.
 *
 * - Every event carries product `revosso`, environment (`prod` or `dev`), app_version and platform `web`, set last so no
 *   event can replace them. Dashboards filter on `product = revosso`; filters are a view, not access control.
 * - A production build is `prod`, `next dev` is `dev`; NEXT_PUBLIC_APP_ENV=dev says a deployed build is not production.
 *   `prod` sends when NEXT_PUBLIC_POSTHOG_PROJECT_KEY is set unless NEXT_PUBLIC_POSTHOG_ENABLED=false; `dev` only with
 *   NEXT_PUBLIC_POSTHOG_ENABLED=true. Tests never send.
 * - Events are the site's own (`lib/analytics.ts`), renamed `revosso.<object>_<verb in the past>`, plus `$pageview`.
 *   Addresses keep their path only: no query string or fragment.
 */

export type AnalyticsEnvironment = "dev" | "prod"

export type SiteAnalyticsEnv = {
  NODE_ENV?: string
  NEXT_PUBLIC_APP_ENV?: string
  NEXT_PUBLIC_APP_VERSION?: string
  NEXT_PUBLIC_POSTHOG_PROJECT_KEY?: string
  NEXT_PUBLIC_POSTHOG_HOST?: string
  NEXT_PUBLIC_POSTHOG_ENABLED?: string
}

export type SiteAnalyticsConfig =
  | { on: true; key: string; host: string; environment: AnalyticsEnvironment; appVersion: string }
  | { on: false; reason: string; keyGiven: boolean }

const PRODUCT = "revosso"
const DEFAULT_HOST = "https://us.i.posthog.com"

/** The site's events, named as the shared PostHog project names every product's events. */
export const EVENT_NAMES: Record<AnalyticsEvent, string> = {
  cta_click: `${PRODUCT}.cta_clicked`,
  platform_click: `${PRODUCT}.platform_clicked`,
  faq_open: `${PRODUCT}.faq_opened`,
  contact_submit: `${PRODUCT}.contact_submitted`,
}

/** Literal references, so Next inlines these values (and only these) in the browser bundle. */
export function siteAnalyticsEnv(): SiteAnalyticsEnv {
  return {
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_APP_ENV: process.env.NEXT_PUBLIC_APP_ENV,
    NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
    NEXT_PUBLIC_POSTHOG_PROJECT_KEY: process.env.NEXT_PUBLIC_POSTHOG_PROJECT_KEY,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    NEXT_PUBLIC_POSTHOG_ENABLED: process.env.NEXT_PUBLIC_POSTHOG_ENABLED,
  }
}

export function resolveSiteAnalytics(env: SiteAnalyticsEnv): SiteAnalyticsConfig {
  const key = env.NEXT_PUBLIC_POSTHOG_PROJECT_KEY?.trim() ?? ""
  const keyGiven = key.length > 0
  if (env.NODE_ENV === "test") return { on: false, reason: "tests never send", keyGiven: false }
  const declared = env.NEXT_PUBLIC_APP_ENV?.trim().toLowerCase()
  const environment: AnalyticsEnvironment =
    declared === "dev" || declared === "prod" ? declared : env.NODE_ENV === "production" ? "prod" : "dev"
  const enabled = env.NEXT_PUBLIC_POSTHOG_ENABLED?.trim().toLowerCase()
  if (enabled === "false") return { on: false, reason: "NEXT_PUBLIC_POSTHOG_ENABLED=false", keyGiven }
  if (environment === "dev" && enabled !== "true") {
    return { on: false, reason: "dev: set NEXT_PUBLIC_POSTHOG_ENABLED=true to test", keyGiven: false }
  }
  if (!keyGiven) return { on: false, reason: "NEXT_PUBLIC_POSTHOG_PROJECT_KEY is not set", keyGiven }
  if (!key.startsWith("phc_")) {
    return { on: false, reason: "NEXT_PUBLIC_POSTHOG_PROJECT_KEY is not a PostHog project key (phc_...)", keyGiven }
  }
  const host = env.NEXT_PUBLIC_POSTHOG_HOST?.trim() || DEFAULT_HOST
  if (!host.startsWith("https://")) return { on: false, reason: "NEXT_PUBLIC_POSTHOG_HOST must be an https URL", keyGiven }
  return { on: true, key, host, environment, appVersion: env.NEXT_PUBLIC_APP_VERSION?.trim() || "unknown" }
}

export function standardProperties(config: Extract<SiteAnalyticsConfig, { on: true }>): Record<string, string> {
  return { product: PRODUCT, environment: config.environment, app_version: config.appVersion, platform: "web" }
}

/** The four Core Web Vitals, without attribution (which names page elements) and without network timings. */
export const WEB_VITALS = { web_vitals: true, web_vitals_attribution: false, network_timing: false } as const

/**
 * The slim build's init options, which is what the site loads: anonymous, nothing kept in the browser, nothing PostHog
 * would capture or load on its own, except Web Vitals (CLS, FCP, LCP, INP: one event per page), whose extension the
 * component adds with its measuring code bundled.
 */
type SlimOptions = Parameters<typeof import("posthog-js/dist/module.slim").default.init>[1]

export function postHogOptions(config: Extract<SiteAnalyticsConfig, { on: true }>): SlimOptions {
  return {
    api_host: config.host,
    persistence: "memory",
    person_profiles: "identified_only",
    autocapture: false,
    capture_pageview: false,
    capture_pageleave: false,
    rageclick: false,
    capture_dead_clicks: false,
    capture_heatmaps: false,
    capture_performance: WEB_VITALS,
    capture_exceptions: false,
    disable_session_recording: true,
    disable_surveys: true,
    disable_product_tours: true,
    disable_conversations: true,
    disable_web_experiments: true,
    disable_external_dependency_loading: true,
    advanced_disable_flags: true,
    mask_personal_data_properties: true,
    respect_dnt: true,
    save_referrer: false,
    before_send: (result) => privateAnalytics(result, standardProperties(config)),
  }
}

/** Only short codes, numbers and booleans, under names that cannot replace PostHog's own (`$...`). */
export function plainProperties(props: AnalyticsProps): Record<string, string | number | boolean> {
  const plain: Record<string, string | number | boolean> = {}
  for (const [key, value] of Object.entries(props)) {
    if (key.startsWith("$") || value === undefined) continue
    if (typeof value === "boolean" || (typeof value === "number" && Number.isFinite(value))) plain[key] = value
    else if (typeof value === "string" && value.length <= 64) plain[key] = value
  }
  return plain
}

/** The PostHog event for one of the site's own, or null for an event it does not know. */
export function toPostHogEvent(detail: unknown): { event: string; properties: Record<string, string | number | boolean> } | null {
  if (!detail || typeof detail !== "object") return null
  const { event, ...props } = detail as { event?: unknown } & AnalyticsProps
  const name = typeof event === "string" ? EVENT_NAMES[event as AnalyticsEvent] : undefined
  return name ? { event: name, properties: plainProperties(props) } : null
}

/** The address without its query string or fragment. */
export function pathOnly(value: string): string {
  try {
    const url = new URL(value, "https://relative.invalid")
    return url.origin === "https://relative.invalid" ? url.pathname : url.origin + url.pathname
  } catch {
    return ""
  }
}

const URL_PROPERTIES = [
  "$current_url",
  "$pathname",
  "$referrer",
  "$initial_current_url",
  "$initial_referrer",
  "$initial_pathname",
  "$prev_pageview_pathname",
  "$session_entry_url",
  "$session_entry_pathname",
  "$session_entry_referrer",
]

export function privateAnalytics(result: CaptureResult | null, standard: Record<string, string>): CaptureResult | null {
  if (!result) return null
  // Last word on the standard properties, whatever an event said.
  if (result.properties) Object.assign(result.properties, standard)
  for (const bag of [result.properties, result.$set, result.$set_once]) {
    if (!bag) continue
    for (const key of URL_PROPERTIES) {
      if (typeof bag[key] === "string") bag[key] = pathOnly(bag[key] as string)
    }
    delete bag.$search_engine
  }
  // Each Web Vitals metric repeats the page's address.
  for (const [key, metric] of Object.entries(result.properties ?? {})) {
    if (!key.startsWith("$web_vitals_") || !metric || typeof metric !== "object") continue
    for (const field of ["$current_url", "navigationURL"]) {
      if (typeof metric[field] === "string") metric[field] = pathOnly(metric[field])
    }
    delete metric.attribution
  }
  return result
}
