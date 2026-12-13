export type WebchatConfig = { src: string; publicKey: string }

type WebchatEnv = Partial<Record<"NODE_ENV" | "WEBCHAT_WIDGET_URL" | "WEBCHAT_PUBLIC_KEY", string>>

/** Matches a whole part of the host name: `api-dev.example.com`, `staging.example.com`, `localhost`. */
const DEVELOPMENT_HOST = /(^|[.-])(dev|development|staging|test|local|localhost)([.-]|$)|^127\.|^\[?::1/

/**
 * Chat widget settings, read from the server environment at runtime (no rebuild needed).
 * Returns null, and the widget is not loaded, unless both variables are set. In production
 * a development or non-https URL is refused, so a copied `.env` cannot ship one.
 */
export function getWebchatConfig(env: WebchatEnv = process.env): WebchatConfig | null {
  const src = env.WEBCHAT_WIDGET_URL?.trim()
  const publicKey = env.WEBCHAT_PUBLIC_KEY?.trim()
  if (!src || !publicKey) return null

  let url: URL
  try {
    url = new URL(src)
  } catch {
    console.error("[webchat] WEBCHAT_WIDGET_URL is not a valid URL; widget disabled")
    return null
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") return null
  if (env.NODE_ENV === "production" && (url.protocol !== "https:" || DEVELOPMENT_HOST.test(url.hostname))) {
    console.error(`[webchat] Refusing development widget host "${url.hostname}" in production; widget disabled`)
    return null
  }

  return { src: url.toString(), publicKey }
}
