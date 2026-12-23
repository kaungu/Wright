import { readFileSync } from "node:fs"
import { join } from "node:path"

import { tokens } from "~/lib/tokens"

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
