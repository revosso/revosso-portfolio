import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { getTableConfig } from "drizzle-orm/sqlite-core"
import { afterAll, beforeAll, describe, expect, it } from "vitest"

/** Runs the real queries against a throwaway SQLite file, with the table built from `lib/schema.ts`. */
const DAY_MS = 24 * 60 * 60 * 1000
const dir = mkdtempSync(join(tmpdir(), "revosso-leads-"))

let repository: (typeof import("./leads-repository"))["leadsRepository"]

beforeAll(async () => {
  process.env.TURSO_DATABASE_URL = `file:${join(dir, "test.db")}`
  process.env.TURSO_AUTH_TOKEN = "unused-for-local-files"
  const { db } = await import("../db")
  const { leads } = await import("../schema")
  const columns = getTableConfig(leads).columns.map(
    (column) => `${column.name} ${column.getSQLType()}${column.primary ? " PRIMARY KEY" : ""}${column.notNull ? " NOT NULL" : ""}`,
  )
  await db.run(`CREATE TABLE leads (${columns.join(", ")})`)
  repository = (await import("./leads-repository")).leadsRepository
})

afterAll(() => rmSync(dir, { recursive: true, force: true }))

const addLead = (id: string, email: string, ageMs: number) =>
  repository.create({ id, name: "Test Person", email, createdAt: new Date(Date.now() - ageMs) })

describe("existsByEmailSince (24 hour duplicate window, docs/public-leads-api.md)", () => {
  it("finds no duplicate for an unknown email", async () => {
    expect(await repository.existsByEmailSince("new@example.com", DAY_MS)).toBe(false)
  })

  it("finds a lead sent within the window", async () => {
    await addLead("recent", "recent@example.com", DAY_MS - 60_000)
    expect(await repository.existsByEmailSince("recent@example.com", DAY_MS)).toBe(true)
  })

  it("ignores a lead older than the window", async () => {
    await addLead("old", "old@example.com", DAY_MS + 60_000)
    expect(await repository.existsByEmailSince("old@example.com", DAY_MS)).toBe(false)
  })

  it("does not match another email", async () => {
    await addLead("other", "someone@example.com", 1000)
    expect(await repository.existsByEmailSince("someone.else@example.com", DAY_MS)).toBe(false)
  })
})
