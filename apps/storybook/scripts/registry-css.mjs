// Writes .storybook/generated/registry.css from the `css` of every registry item in the root
// registry.json, except the theme (Storybook imports that from @wright-ui/tokens instead).
// This is the same CSS `npx shadcn add kaungu/Wright/<item>` writes into a project, so the
// stories render exactly what installs. Runs before `dev` and `build`; the output is not committed.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const registryPath = resolve(here, "../../../registry.json")
const outPath = resolve(here, "../.storybook/generated/registry.css")

function toCss(rules, depth = 0) {
  const pad = "  ".repeat(depth)
  return Object.entries(rules)
    .map(([key, value]) =>
      typeof value === "object"
        ? `${pad}${key} {\n${toCss(value, depth + 1)}\n${pad}}`
        : `${pad}${key}: ${value};`
    )
    .join("\n")
}

const registry = JSON.parse(readFileSync(registryPath, "utf8"))
const parts = registry.items
  .filter((item) => item.type !== "registry:theme" && item.css)
  .map((item) => `/* ${item.name} */\n${toCss(item.css)}`)

mkdirSync(dirname(outPath), { recursive: true })
writeFileSync(
  outPath,
  `/* Generated from registry.json by scripts/registry-css.mjs. Do not edit. */\n\n${parts.join("\n\n")}\n`
)
console.log(`registry-css: ${parts.length} item(s) → ${outPath}`)
