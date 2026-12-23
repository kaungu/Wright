// Turns the pages returned by figma-export.js into tokens.json.
//
//   node scripts/import-figma.mjs <export folder>
//
// The folder holds one .json file per export run: the token pages (PAGE = 0, 1, 2 …) and the
// text and effect styles (PAGE = "styles"), as the Figma MCP returned them. File names don't matter.
// A folder with only the styles file refreshes the styles and keeps the variables as they are.
// Afterwards run `node scripts/build.mjs` to regenerate the CSS, the Tailwind theme and the
// registry item, and read the git diff of tokens.json: it is the list of what changed in Figma.

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const pkg = join(dirname(fileURLToPath(import.meta.url)), "..")
const dir = process.argv[2]
if (!dir) throw new Error("Usage: node scripts/import-figma.mjs <folder with the export .json files>")

// Order of the collections in tokens.json (Figma lists them in creation order).
const ORDER = ["1. Color modes", "2. Dimensions", "3. Size", "4. Typography", "5. Intent", "7. Switch", "8. Brand colour", "9. Motion", "Primitives"]

const files = readdirSync(dir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(dir, f), "utf8")))
const pages = files.filter((f) => "rows" in f).sort((a, b) => a.page - b.page)
const styles = files.find((f) => "textStyles" in f)
if (!styles) throw new Error('No styles found: run figma-export.js once with PAGE = "styles"')
if (!styles.effectStyles) throw new Error('The styles file has no effectStyles: re-run it with the current figma-export.js')
const old = JSON.parse(readFileSync(join(pkg, "tokens.json"), "utf8"))
const stylesOnly = !pages.length
if (stylesOnly) console.log("No token pages: refreshing the styles only, variables stay as they are")

// Variables: from the pages, or the current tokens.json when only the styles were exported
let rows, cols
if (stylesOnly) {
  cols = old.collections.map((c) => ({ name: c.name, modes: c.modes, hidden: c.hidden }))
  rows = old.collections.flatMap((c) => c.variables.map((v) => ({ c: c.name, ...v })))
} else {
  const want = pages[0].pages
  const got = pages.map((p) => p.page).join(",")
  if (pages.length !== want || got !== [...Array(want).keys()].join(",")) throw new Error(`Expected pages 0…${want - 1}, got ${got}`)
  rows = pages.flatMap((p) => (p.rows ? p.rows.split("\n") : [])).map((r) => JSON.parse(r))
  if (rows.length !== pages[0].total) throw new Error(`Expected ${pages[0].total} tokens, got ${rows.length}`)
  cols = pages[0].collections
}

const names = new Set()
for (const r of rows) {
  if (names.has(r.name)) throw new Error(`Two tokens are called ${r.name}`)
  names.add(r.name)
}
for (const r of rows)
  for (const x of r.values)
    if (typeof x === "string" && x.startsWith("{") && !names.has(x.slice(1, -1))) throw new Error(`${r.name} points at ${x}, which was not exported`)

for (const c of cols) if (!ORDER.includes(c.name)) throw new Error(`New collection "${c.name}": add it to ORDER here and decide how build.mjs emits it`)

// Styles keep the order they already have in tokens.json (Figma's own order shifts when a style is
// moved in the panel), and new styles go at the end, so the diff only shows real changes.
const keepOrder = (next, prev = []) => {
  const at = new Map(prev.map((x, i) => [x.name, i]))
  return [...next].sort((a, b) => (at.get(a.name) ?? Infinity) - (at.get(b.name) ?? Infinity))
}
const textStyles = keepOrder(styles.textStyles.map((s) => ({ ...s, name: s.name.replace(/\\/g, "/") })), old.textStyles)
const effectStyles = keepOrder(styles.effectStyles, old.effectStyles)
for (const s of effectStyles)
  for (const e of s.effects) {
    if (!e.color.token) throw new Error(`${s.name} has a colour that is not a variable (${e.color.raw}): bind it in Figma`)
    if (!e.color.code) throw new Error(`${s.name}: ${e.color.token} has no code syntax`)
    if (e.blurToken && !names.has(e.blurToken)) throw new Error(`${s.name}: blur ${e.blurToken} was not exported`)
  }
// Variables are written folder by folder, the way Figma's Variables panel shows them. Figma's own
// list (variableIds) is in creation order across folders, so without this a folder's tokens end up
// scattered through tokens.css. Inside a folder the Figma order is kept (drag rows in Figma to change
// it). The one exception is Colors/Alpha: its 190 primitives are sorted by colour, step and opacity,
// because nobody reorders them by hand and code only sees them inlined.
const ALPHA_RAMPS = "black white neutral brand red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose slate gray zinc stone bitcoin ethereum solana tether".split(" ")
const alphaKey = (name) => {
  const leaf = name.split("/").at(-1)
  const m = leaf.match(/^(?:(\d+)-)?(\d+)$/)
  return m ? [0, Number(m[1] ?? 0), Number(m[2]), ""] : [1, 0, Number(leaf.match(/(\d+)$/)?.[1] ?? 0), leaf.replace(/-\d+$/, "")]
}
const byAlpha = (a, b) => {
  const [x, y] = [alphaKey(a.name), alphaKey(b.name)]
  return x[0] - y[0] || x[3].localeCompare(y[3]) || x[1] - y[1] || x[2] - y[2]
}
function panelOrder(vars) {
  const root = { folders: new Map(), vars: [] }
  for (const v of vars) {
    let node = root
    for (const part of v.name.split("/").slice(0, -1)) {
      if (!node.folders.has(part)) node.folders.set(part, { folders: new Map(), vars: [] })
      node = node.folders.get(part)
    }
    node.vars.push(v)
  }
  const out = []
  const emit = (node, path) => {
    const inAlpha = path[0] === "Colors" && path[1] === "Alpha"
    out.push(...(inAlpha ? [...node.vars].sort(byAlpha) : node.vars))
    let folders = [...node.folders]
    if (inAlpha && path.length === 2) {
      const rank = (n) => (ALPHA_RAMPS.indexOf(n.toLowerCase()) + 1) || ALPHA_RAMPS.length + 1
      folders = folders.sort(([a], [b]) => rank(a) - rank(b))
    }
    for (const [name, child] of folders) emit(child, [...path, name])
  }
  emit(root, [])
  if (out.length !== vars.length) throw new Error("panelOrder lost a variable")
  return out
}

const out = {
  $description: old.$description,
  source: { ...old.source, exported: new Date().toISOString().slice(0, 10) },
  format: old.format,
  excluded: old.excluded,
  textStyles,
  effectStyles,
  collections: ORDER.filter((n) => cols.some((c) => c.name === n)).map((n) => {
    const c = cols.find((x) => x.name === n)
    return {
      name: n,
      modes: c.modes,
      hidden: c.hidden,
      variables: panelOrder(rows.filter((r) => r.c === n)).map(({ c: _c, id, ...rest }) => ({ id: id.replace(/^VariableID:/, ""), ...rest })),
    }
  }),
}

// One token per line, so a pull request shows exactly which tokens changed.
const L = ["{"]
for (const k of Object.keys(out).filter((k) => k !== "collections" && k !== "effectStyles")) L.push(`  ${JSON.stringify(k)}: ${JSON.stringify(out[k])},`)
// one effect style per line
L.push('  "effectStyles": [')
out.effectStyles.forEach((s, i) => L.push("    " + JSON.stringify(s) + (i < out.effectStyles.length - 1 ? "," : "")))
L.push("  ],")
L.push('  "collections": [')
out.collections.forEach((c, i) => {
  L.push(`    {"name": ${JSON.stringify(c.name)}, "modes": ${JSON.stringify(c.modes)}, "hidden": ${c.hidden}, "variables": [`)
  c.variables.forEach((v, j) => L.push("      " + JSON.stringify(v) + (j < c.variables.length - 1 ? "," : "")))
  L.push("    ]}" + (i < out.collections.length - 1 ? "," : ""))
})
L.push("  ]", "}")
writeFileSync(join(pkg, "tokens.json"), L.join("\n") + "\n")
console.log(`tokens.json: ${rows.length} tokens in ${out.collections.length} collections, ${out.textStyles.length} text styles, ${out.effectStyles.length} effect styles`)
