import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { getWebchatConfig } from "./webchat"

const PROD_URL = "https://api.revokonek.com/widget.js"
const key = { WEBCHAT_PUBLIC_KEY: "wc_live_example" }

describe("getWebchatConfig", () => {
  beforeEach(() => void vi.spyOn(console, "error").mockImplementation(() => {}))
  afterEach(() => void vi.restoreAllMocks())

  it("is disabled unless both variables are set", () => {
    expect(getWebchatConfig({ NODE_ENV: "production" })).toBeNull()
    expect(getWebchatConfig({ NODE_ENV: "production", WEBCHAT_WIDGET_URL: PROD_URL })).toBeNull()
    expect(getWebchatConfig({ NODE_ENV: "production", ...key })).toBeNull()
  })

  it("accepts the production host", () => {
    expect(getWebchatConfig({ NODE_ENV: "production", WEBCHAT_WIDGET_URL: PROD_URL, ...key })).toEqual({
      src: PROD_URL,
      publicKey: "wc_live_example",
    })
  })

  it.each([
    "https://revocom-api-dev.revosso.com/widget.js",
    "https://dev.revokonek.com/widget.js",
    "https://staging.revokonek.com/widget.js",
    "https://localhost:4000/widget.js",
    "https://127.0.0.1/widget.js",
    "http://api.revokonek.com/widget.js",
    "not a url",
  ])("refuses %s in production", (url) => {
    expect(getWebchatConfig({ NODE_ENV: "production", WEBCHAT_WIDGET_URL: url, ...key })).toBeNull()
  })

  it("allows a local widget in development", () => {
    const url = "http://localhost:4000/widget.js"
    expect(getWebchatConfig({ NODE_ENV: "development", WEBCHAT_WIDGET_URL: url, ...key })?.src).toBe(url)
  })
})
