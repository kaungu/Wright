// Turns the pages returned by figma-export.js into tokens.json.
//
//   node scripts/import-figma.mjs <export folder>
//
// The folder holds one .json file per export run: the token pages (PAGE = 0, 1, 2 …) and the
// text styles (PAGE = "styles"), as the Figma MCP returned them. File names don't matter.
// Afterwards run `node scripts/build.mjs` to regenerate the CSS, the Tailwind theme and the
// registry item, and read the git diff of tokens.json: it is the list of what changed in Figma.

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const pkg = join(dirname(fileURLToPath(import.meta.url)), "..")
const dir = process.argv[2]
if (!dir) throw new Error("Usage: node scripts/import-figma.mjs <folder with the export .json files>")

// Order of the collections in tokens.json (Figma lists them in creation order).
const ORDER = ["1. Color modes", "2. Dimensions", "3. Size", "4. Typography", "5. Intent", "7. Switch", "8. Brand colour", "Primitives"]

const files = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")))
const pages = files.filter((f) => "rows" in f).sort((a, b) => a.page - b.page)
const styles = files.find((f) => "textStyles" in f)
if (!pages.length) throw new Error("No token pages found")
if (!styles) throw new Error('No text styles found: run figma-export.js once with PAGE = "styles"')
const want = pages[0].pages
const got = pages.map((p) => p.page).join(",")
if (pages.length !== want || got !== [...Array(want).keys()].join(",")) throw new Error(`Expected pages 0…${want - 1}, got ${got}`)

const rows = pages.flatMap((p) => (p.rows ? p.rows.split("\n") : [])).map((r) => JSON.parse(r))
if (rows.length !== pages[0].total) throw new Error(`Expected ${pages[0].total} tokens, got ${rows.length}`)

const names = new Set()
for (const r of rows) {
  if (names.has(r.name)) throw new Error(`Two tokens are called ${r.name}`)
  names.add(r.name)
}
for (const r of rows)
  for (const x of r.values)
    if (typeof x === "string" && x.startsWith("{") && !names.has(x.slice(1, -1))) throw new Error(`${r.name} points at ${x}, which was not exported`)

const cols = pages[0].collections
for (const c of cols) if (!ORDER.includes(c.name)) throw new Error(`New collection "${c.name}": add it to ORDER here and decide how build.mjs emits it`)

const old = JSON.parse(readFileSync(join(pkg, "tokens.json"), "utf8"))
const out = {
  $description: old.$description,
  source: { ...old.source, exported: new Date().toISOString().slice(0, 10) },
  format: old.format,
  excluded: old.excluded,
  textStyles: styles.textStyles.map((s) => ({ ...s, name: s.name.replace(/\\/g, "/") })),
  collections: ORDER.filter((n) => cols.some((c) => c.name === n)).map((n) => {
    const c = cols.find((x) => x.name === n)
    return {
      name: n,
      modes: c.modes,
      hidden: c.hidden,
      variables: rows.filter((r) => r.c === n).map(({ c: _c, id, ...rest }) => ({ id: id.replace(/^VariableID:/, ""), ...rest })),
    }
  }),
}

// One token per line, so a pull request shows exactly which tokens changed.
const L = ["{"]
for (const k of Object.keys(out).filter((k) => k !== "collections")) L.push(`  ${JSON.stringify(k)}: ${JSON.stringify(out[k])},`)
L.push('  "collections": [')
out.collections.forEach((c, i) => {
  L.push(`    {"name": ${JSON.stringify(c.name)}, "modes": ${JSON.stringify(c.modes)}, "hidden": ${c.hidden}, "variables": [`)
  c.variables.forEach((v, j) => L.push("      " + JSON.stringify(v) + (j < c.variables.length - 1 ? "," : "")))
  L.push("    ]}" + (i < out.collections.length - 1 ? "," : ""))
})
L.push("  ]", "}")
writeFileSync(join(pkg, "tokens.json"), L.join("\n") + "\n")
console.log(`tokens.json: ${rows.length} tokens in ${out.collections.length} collections, ${out.textStyles.length} text styles`)
