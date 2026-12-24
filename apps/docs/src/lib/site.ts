import { readFileSync } from "node:fs"
import { join } from "node:path"

import { aliasLabel, collection, cssVar, shortName, tokens } from "~/lib/tokens"

// Facts the landing page shows, read from the repo at build time so they can't go out of date.

const root = join(process.cwd(), "../..")

type RegistryItem = { name: string; type: string }

/** How many components the registry installs. */
export function componentCount() {
  const registry = JSON.parse(readFileSync(join(root, "registry.json"), "utf8")) as { items: RegistryItem[] }
  return registry.items.filter((item) => item.type === "registry:ui").length
}

/** How many variables the Figma export holds. */
export function tokenCount() {
  return tokens().collections.reduce((sum, c) => sum + c.variables.length, 0)
}

/** The day the tokens were last exported from the Figma kit, such as "23 Dec 2026". */
export function lastSynced() {
  return new Date(`${tokens().source.exported.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

export type SetupPrompt = { tool: string; prompt: string }

/** The setup prompts from the README, one per AI tool, so the site and the README always match. */
export function setupPrompts(): SetupPrompt[] {
  // Git on Windows checks files out with CRLF line endings.
  const readme = readFileSync(join(root, "README.md"), "utf8").replaceAll("\r\n", "\n")
  const found = [...readme.matchAll(/<summary><b>(.+?)<\/b><\/summary>\s*```text\n([\s\S]*?)```/g)]
  if (!found.length) throw new Error("No setup prompts found in README.md (Using Wright → With AI)")
  return found.map(([, tool, prompt]) => ({ tool, prompt: prompt.trimEnd() }))
}

/** A demo's source, as shown next to the demo itself. */
export function demoSource(file: string) {
  return readFileSync(join(process.cwd(), "src/demos", `${file}.tsx`), "utf8").replaceAll("\r\n", "\n").trimEnd()
}

const shownTokens = ["background-elevated", "background-tertiary", "background-inverse-primary", "content-secondary", "content-brand", "content-positive", "border-opaque"]

/** A few colours from the Figma export, with the names they have in CSS and Tailwind. */
export function tokenRows() {
  const found = collection("1. Color modes").variables
  return shownTokens.map((name) => {
    const token = found.find((t) => shortName(t.name) === name)
    const css = token && cssVar(token.code)
    if (!css) throw new Error(`No colour token "${name}"`)
    const use = { background: "bg", content: "text", border: "border" }[name.split("-")[0]]
    const [light, dark] = token.values.map(aliasLabel)
    return { name, css, tailwind: `${use}-${css}`, light, dark }
  })
}

/** The first lines of the rules in AGENTS.md, without their explanations. */
export function agentRules() {
  const file = readFileSync(join(root, "AGENTS.md"), "utf8").replaceAll("\r\n", "\n")
  const rules = [...file.matchAll(/^\d+\. \*\*(.+?)\*\*/gm)].map((m) => m[1].replace(/[.:]$/, ""))
  if (!rules.length) throw new Error("No rules found in AGENTS.md")
  return rules
}
