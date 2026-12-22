import { describe, expect, it } from "vitest"
import type { CaptureResult } from "posthog-js"
import {
  EVENT_NAMES,
  pathOnly,
  plainProperties,
  postHogOptions,
  privateAnalytics,
  resolveSiteAnalytics,
  standardProperties,
  toPostHogEvent,
} from "@/lib/posthog"

const KEY = "phc_shared_project_key_for_tests"
const prod = { NODE_ENV: "production", NEXT_PUBLIC_POSTHOG_PROJECT_KEY: KEY, NEXT_PUBLIC_APP_VERSION: "82095ce" }

describe("site analytics configuration", () => {
  it("a production build is prod and sends with the shared project key, unless turned off", () => {
    expect(resolveSiteAnalytics(prod)).toEqual({
      on: true, key: KEY, host: "https://us.i.posthog.com", environment: "prod", appVersion: "82095ce",
    })
    expect(resolveSiteAnalytics({ ...prod, NEXT_PUBLIC_POSTHOG_ENABLED: "false" }).on).toBe(false)
  })

  it("dev sends only when opted in, and a deployed build can say it is dev", () => {
    expect(resolveSiteAnalytics({ ...prod, NODE_ENV: "development" }).on).toBe(false)
    expect(resolveSiteAnalytics({ ...prod, NODE_ENV: "development", NEXT_PUBLIC_POSTHOG_ENABLED: "true" }))
      .toMatchObject({ on: true, environment: "dev" })
    expect(resolveSiteAnalytics({ ...prod, NEXT_PUBLIC_APP_ENV: "dev" }).on).toBe(false)
  })

  it("tests never send", () => {
    expect(resolveSiteAnalytics({ ...prod, NODE_ENV: "test", NEXT_PUBLIC_POSTHOG_ENABLED: "true" }).on).toBe(false)
  })

  it("missing or unusable configuration stays off, and the reason never shows the key", () => {
    for (const env of [
      { ...prod, NEXT_PUBLIC_POSTHOG_PROJECT_KEY: "" },
      { ...prod, NEXT_PUBLIC_POSTHOG_PROJECT_KEY: "sk_secret_value" },
      { ...prod, NEXT_PUBLIC_POSTHOG_HOST: "http://us.i.posthog.com" },
    ]) {
      const config = resolveSiteAnalytics(env)
      expect(config.on).toBe(false)
      expect(JSON.stringify(config)).not.toMatch(/phc_shared|sk_secret/)
    }
  })
})

describe("site analytics events", () => {
  it("keeps visitors anonymous and nothing in the browser", () => {
    const config = resolveSiteAnalytics(prod)
    if (!config.on) throw new Error("expected on")
    expect(postHogOptions(config)).toMatchObject({
      persistence: "memory", person_profiles: "identified_only", autocapture: false, capture_pageview: false,
      disable_session_recording: true, advanced_disable_flags: true, disable_external_dependency_loading: true,
      capture_dead_clicks: false, capture_heatmaps: false,
      // Web Vitals, without attribution or network timings.
      capture_performance: { web_vitals: true, web_vitals_attribution: false, network_timing: false },
    })
    expect(standardProperties(config)).toEqual({ product: "revosso", environment: "prod", app_version: "82095ce", platform: "web" })
  })

  it("renames the site's events revosso.<object>_<verb in the past> with short plain properties", () => {
    expect(Object.values(EVENT_NAMES).every((name) => /^revosso\.[a-z]+_[a-z]+$/.test(name))).toBe(true)
    expect(toPostHogEvent({ event: "contact_submit", status: "success", need: "web_app" }))
      .toEqual({ event: "revosso.contact_submitted", properties: { status: "success", need: "web_app" } })
    expect(toPostHogEvent({ event: "cta_click", section: "hero", $set: "x", long: "y".repeat(65) }))
      .toEqual({ event: "revosso.cta_clicked", properties: { section: "hero" } })
    expect(toPostHogEvent({ event: "something_else" })).toBeNull()
    expect(toPostHogEvent(null)).toBeNull()
    expect(plainProperties({ n: 2, nan: Number.NaN, b: true, u: undefined })).toEqual({ n: 2, b: true })
  })

  it("has the last word on the standard properties and drops query strings from addresses", () => {
    const standard = { product: "revosso", environment: "prod", app_version: "82095ce", platform: "web" }
    const result = privateAnalytics({
      uuid: "1", event: "$pageview",
      properties: { product: "rpp", environment: "dev", $current_url: "https://revosso.com/products/revofin?utm=x&email=a@b.c#top" },
      $set_once: { $initial_referrer: "https://www.google.com/search?q=revosso" },
    } as unknown as CaptureResult, standard)!
    expect(result.properties).toMatchObject({ ...standard, $current_url: "https://revosso.com/products/revofin" })
    expect(result.$set_once!.$initial_referrer).toBe("https://www.google.com/search")
    expect(pathOnly("/about?x=1")).toBe("/about")
  })

  it("drops query strings from the address in each Web Vitals metric and keeps no attribution", () => {
    const standard = { product: "revosso", environment: "prod", app_version: "82095ce", platform: "web" }
    const page = "https://revosso.com/contact?email=a@b.c#form"
    const result = privateAnalytics({
      uuid: "1", event: "$web_vitals",
      properties: {
        $current_url: page,
        $web_vitals_FCP_event: { name: "FCP", value: 900, $current_url: page, navigationURL: page, attribution: { timeToFirstByte: 1 } },
      },
    } as unknown as CaptureResult, standard)!
    expect(result.properties.$web_vitals_FCP_event).toEqual({
      name: "FCP", value: 900, $current_url: "https://revosso.com/contact", navigationURL: "https://revosso.com/contact",
    })
  })
})
