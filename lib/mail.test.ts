import { beforeEach, describe, expect, it, vi } from "vitest"
import type { Lead } from "./schema"

const sendMail = vi.hoisted(() => vi.fn(async (_mail: { html: string; text: string; to: string }) => undefined))
vi.mock("nodemailer", () => ({ default: { createTransport: () => ({ sendMail }) } }))

const lead: Lead = {
  id: "lead-1",
  name: "Test Person",
  email: "test@example.com",
  company: null,
  message: "First line\nSecond line",
  leadType: null,
  productInterest: "NEW_PLATFORM",
  sourcePage: "landing_contact",
  businessStage: null,
  product: null,
  source: null,
  businessType: null,
  interests: null,
  emailStatus: "pending",
  leadStatus: "new",
  notes: null,
  ipAddress: null,
  userAgent: null,
  userLanguage: "en",
  country: null,
  tags: null,
  metadata: null,
  createdAt: new Date("2026-01-01T00:00:00Z"),
}

describe("lead emails", () => {
  beforeEach(() => {
    sendMail.mockClear()
    vi.stubEnv("ADMIN_EMAIL", "admin@example.com")
    vi.spyOn(console, "error").mockImplementation(() => {})
  })

  it("includes the message in the team notification", async () => {
    const { sendInternalNotification } = await import("./mail")
    await sendInternalNotification(lead)
    expect(sendMail.mock.calls[0][0].html).toContain("First line<br>Second line")
  })

  it("notifies the team about public API leads, which have no message", async () => {
    const { sendInternalNotification } = await import("./mail")
    await sendInternalNotification({ ...lead, message: null })
    expect(sendMail).toHaveBeenCalledOnce()
    expect(sendMail.mock.calls[0][0].html).not.toContain(">Message</p>")
  })

  it("escapes visitor input in both emails", async () => {
    const { sendInternalNotification, sendConfirmationEmail } = await import("./mail")
    const name = '<a href="https://example.com">Click</a>'
    await sendInternalNotification({ ...lead, name, message: "<img src=x>" })
    await sendConfirmationEmail({ ...lead, name })
    for (const [mail] of sendMail.mock.calls) {
      expect(mail.html).not.toContain('<a href="https://example.com">')
      expect(mail.html).toContain("&lt;a href=&quot;https://example.com&quot;&gt;")
    }
    expect(sendMail.mock.calls[0][0].html).not.toContain("<img")
  })
})
