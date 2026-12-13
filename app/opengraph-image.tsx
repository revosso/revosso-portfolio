import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { REVOSSO_LOGO_PATH } from "@/lib/brand"
import { SITE_TITLE } from "@/lib/site"

export const alt = SITE_TITLE
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Light theme tokens (see `--rv-*` in app/globals.css). */
const COLORS = {
  tint: "#EAF4FF",
  tintStrong: "#D4E6F8",
  text: "#152A43",
  muted: "#506279",
  accent: "#2868AA",
}

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", REVOSSO_LOGO_PATH))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "68px 80px",
          background: `linear-gradient(168deg, ${COLORS.tint} 62%, ${COLORS.tintStrong} 62.1%)`,
          color: COLORS.text,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- rendered by ImageResponse, not the browser */}
          <img src={logoSrc} alt="" width={64} height={64} style={{ borderRadius: 12 }} />
          <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: -1 }}>Revosso</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 88, fontWeight: 700, lineHeight: 1.08, letterSpacing: -4 }}>
          <div>We build digital products.</div>
          <div style={{ color: COLORS.accent }}>And we make them work.</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, color: COLORS.muted }}>
          <div style={{ display: "flex" }}>Revofin, RevoMaket, Rechajem, Revokonek</div>
          <div style={{ display: "flex", color: COLORS.text, fontWeight: 600 }}>revosso.com</div>
        </div>
      </div>
    ),
    { ...size },
  )
}
