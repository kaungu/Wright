// Installs the Wright registry into this site the way `npx shadcn add kaungu/Wright/<item>` installs it
// into a project: every item's files are copied to their target (components/ui, lib, hooks) under
// .wright/, and every item's `css` is written to .wright/registry.css. Pages then import
// "@/components/ui/button" exactly as a project would, so the site shows what installs.
// Runs before `dev`, `build` and `typecheck`. .wright/ is not committed.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, "../../..")
const out = resolve(here, "../.wright")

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

const registry = JSON.parse(readFileSync(resolve(root, "registry.json"), "utf8"))
rmSync(out, { recursive: true, force: true })

let files = 0
for (const item of registry.items) {
  for (const file of item.files ?? []) {
    if (!file.target) continue
    const to = resolve(out, file.target)
    mkdirSync(dirname(to), { recursive: true })
    cpSync(resolve(root, file.path), to)
    files++
  }
}

// The theme's CSS comes from @wright-ui/tokens (globals.css imports it), as in Storybook.
const css = registry.items
  .filter((item) => item.type !== "registry:theme" && item.css)
  .map((item) => `/* ${item.name} */\n${toCss(item.css)}`)

// `.light` shows a part of a dark page in light mode, the reverse of `.dark`: the landing page puts the two
// side by side. The values are the light block of @wright-ui/tokens, copied as they are. (Git on Windows
// checks files out with CRLF line endings.)
const tokens = readFileSync(resolve(root, "packages/tokens/tokens.css"), "utf8").replaceAll("\r\n", "\n")
const light = tokens.match(/\/\* Light [^\n]*\n:root (\{\n[\s\S]*?\n\})/)?.[1]
if (!light) throw new Error("No light block found in packages/tokens/tokens.css")
css.push(`/* Light mode for part of a dark page */\n.light ${light}`)

writeFileSync(
  resolve(out, "registry.css"),
  `/* Generated from registry.json by scripts/sync-registry.mjs. Do not edit. */\n\n${css.join("\n\n")}\n`
)

console.log(`sync-registry: ${files} file(s), ${css.length} css block(s) → .wright/`)
