// Weekly shadcn check: what has shadcn changed, since Wright copied it, in the files Wright is built on?
//
// Every Wright file that comes from shadcn names its source in its header comment, for example
//   // Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/registry/bases/base/ui/select.tsx, with the
//   //   cn-select-* classes from apps/v4/registry/styles/style-vega.css written in.
// This script reads those headers, fetches each upstream file at that commit and on shadcn's main
// branch, and writes a Markdown report of what changed: the upstream files, the component's block of
// style-vega.css, and any shadcn Base UI component added since. When a change is ported into Wright,
// the header's commit is updated in the same pull request, so it stops being reported.
//
//   node scripts/shadcn-upstream.mjs [--out report.md]
// Prints a one-line summary; writes the report to --out (default: stdout). Exit 0 either way;
// the workflow opens or updates an issue when the report lists changes.
// Reads raw.githubusercontent.com only. GITHUB_TOKEN, if set, is used to name main's commit.
import { execFileSync } from "node:child_process"
import { mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { dirname, join, relative } from "node:path"
import { fileURLToPath } from "node:url"

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
const UPSTREAM = "shadcn-ui/ui"
const STYLE = "apps/v4/registry/styles/style-vega.css"
const INDEX = "apps/v4/registry/bases/base/ui/_registry.ts"
const MAX_DIFF_LINES = 150
// Compare against another shadcn ref instead of main (for testing the script).
const HEAD_REF = process.env.SHADCN_REF || "main"

const args = process.argv.slice(2)
const outPath = args.includes("--out") ? args[args.indexOf("--out") + 1] : null

// ---- Read the Source headers ------------------------------------------------------------------

const expandBraces = (path) => {
  const m = path.match(/^(.*)\{([^}]+)\}(.*)$/)
  return m ? m[2].split(",").flatMap((part) => expandBraces(m[1] + part + m[3])) : [path]
}

const walk = (dir) =>
  readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })

const sources = []
for (const file of walk(join(root, "registry"))) {
  if (!/\.(tsx?|css)$/.test(file)) continue
  const header = readFileSync(file, "utf8").split("\n").slice(0, 30).filter((l) => l.startsWith("//")).join("\n")
  const sha = header.match(/shadcn-ui\/ui@([0-9a-f]{7,40})/)?.[1]
  if (!sha) continue
  // The header ends where the Source note does: the first "Wright changes" / "Same …" line or a blank.
  const note = header.slice(header.indexOf("shadcn-ui/ui@")).split(/\n\/\/\s*(?:Wright changes|Same |Structure |Not installable)/)[0]
  const paths = [...new Set([...note.matchAll(/apps\/v4\/\S+?\.(?:tsx|ts|css)/g)].flatMap((m) => expandBraces(m[0])))]
    .filter((p) => p !== STYLE)
  // A vega-style copy has the component's style-vega.css classes written in: watch its section too.
  const vega = /style-vega\.css|vega style/.test(note)
  const css = [
    ...new Set([
      ...[...note.matchAll(/cn-([a-z0-9-]+)-\*/g)].map((m) => m[1]),
      ...(vega ? paths.filter((p) => p.includes("/bases/base/ui/")).map((p) => p.split("/").pop().replace(/\.tsx?$/, "")) : []),
    ]),
  ]
  sources.push({ file: relative(root, file), sha, paths, css })
}

// ---- Fetch upstream ---------------------------------------------------------------------------

const cache = new Map()
async function raw(ref, path) {
  const key = `${ref}:${path}`
  if (!cache.has(key)) {
    cache.set(
      key,
      (async () => {
        for (let attempt = 0; attempt < 3; attempt++) {
          const res = await fetch(`https://raw.githubusercontent.com/${UPSTREAM}/${ref}/${path}`)
          if (res.status === 404) return null
          if (res.ok) return res.text()
          await new Promise((r) => setTimeout(r, 2000 * (attempt + 1)))
        }
        throw new Error(`couldn't fetch ${path} at ${ref}`)
      })()
    )
  }
  return cache.get(key)
}

async function mainSha() {
  if (HEAD_REF !== "main" || !process.env.GITHUB_TOKEN) return HEAD_REF
  const res = await fetch(`https://api.github.com/repos/${UPSTREAM}/commits/main`, {
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: "application/vnd.github+json" },
  })
  return res.ok ? (await res.json()).sha.slice(0, 7) : "main"
}

// style-vega.css is split into "/* MARK: Alert Dialog */" sections; take the one for a component.
const slug = (title) => title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
function styleSection(css, name) {
  if (css == null) return null
  const parts = css.split(/^\s*\/\* MARK: (.+?) \*\/\s*$/m)
  for (let i = 1; i < parts.length; i += 2) if (slug(parts[i]) === name) return parts[i + 1].trim() + "\n"
  // No MARK: fall back to the rules whose selector is .cn-<name> or .cn-<name>-<part>.
  const rules = [...css.matchAll(new RegExp(`^\\s*\\.cn-${name}(?:-[a-z0-9-]+)?\\s*\\{[^}]*\\}`, "gm"))].map((m) => m[0].trim())
  return rules.length ? rules.join("\n\n") + "\n" : ""
}

const tmp = mkdtempSync(join(tmpdir(), "shadcn-upstream-"))
function diff(before, after, label) {
  const a = join(tmp, "a"), b = join(tmp, "b")
  writeFileSync(a, before ?? "")
  writeFileSync(b, after ?? "")
  try {
    execFileSync("git", ["diff", "--no-index", "--no-color", "-U2", "--", a, b], { encoding: "utf8" })
    return ""
  } catch (e) {
    // git diff exits 1 when the files differ.
    const lines = String(e.stdout).split("\n").slice(2)
    lines[0] = `--- a/${label}`
    lines[1] = `+++ b/${label}`
    if (lines.length > MAX_DIFF_LINES) return lines.slice(0, MAX_DIFF_LINES).join("\n") + `\n… ${lines.length - MAX_DIFF_LINES} more lines`
    return lines.join("\n")
  }
}

// ---- Compare ----------------------------------------------------------------------------------

const head = await mainSha()
const changed = [] // { file, sha, diffs: [{ label, text }] }
const problems = []

for (const src of sources) {
  const diffs = []
  for (const path of src.paths) {
    const [before, after] = await Promise.all([raw(src.sha, path), raw(HEAD_REF, path)])
    if (before == null) problems.push(`${src.file}: ${path} doesn't exist at ${src.sha}; check its Source header`)
    else if (after == null) diffs.push({ label: path, text: `${path} was removed or moved upstream.` })
    else if (before !== after) diffs.push({ label: path, text: diff(before, after, path) })
  }
  for (const name of src.css) {
    const [before, after] = await Promise.all([raw(src.sha, STYLE), raw(HEAD_REF, STYLE)])
    const a = styleSection(before, name), b = styleSection(after, name)
    if (!a) problems.push(`${src.file}: no cn-${name} styles in style-vega.css at ${src.sha}`)
    else if (a !== b) diffs.push({ label: `style-vega.css (cn-${name}-*)`, text: diff(a, b, `${STYLE} (cn-${name}-*)`) })
  }
  if (diffs.length) changed.push({ ...src, diffs })
}

// shadcn Base UI components added since the oldest commit Wright copied from.
const names = (text) => new Set([...(text ?? "").matchAll(/^\s{4}name: "([^"]+)"/gm)].map((m) => m[1]))
const oldest = [...new Set(sources.map((s) => s.sha))]
let added = []
if (oldest.length) {
  const before = new Set(
    (await Promise.all(oldest.map((sha) => raw(sha, INDEX)))).flatMap((t) => [...names(t)])
  )
  added = [...names(await raw(HEAD_REF, INDEX))].filter((n) => !before.has(n)).sort()
}

// ---- Report -----------------------------------------------------------------------------------

const shas = [...new Set(sources.map((s) => s.sha))].join(", ")
const lines = []
lines.push(`Wright files checked: ${sources.length}, copied from shadcn at ${shas}; compared with shadcn \`${HEAD_REF}\` (${head}).`, "")
if (!changed.length && !added.length) lines.push("Nothing Wright is built on has changed upstream.")
if (changed.length) {
  lines.push(`## Changed upstream (${changed.length})`, "")
  lines.push("For each one: port what applies into the Wright file, keep Wright's changes, update the header's commit, and check the Figma kit if the look changed.", "")
  for (const c of changed) {
    const compare = `https://github.com/${UPSTREAM}/compare/${c.sha}...${head}`
    lines.push(`<details><summary><b>${c.file}</b>: ${c.diffs.map((d) => d.label.split("/").pop()).join(", ")}</summary>`, "")
    lines.push(`Copied from \`${c.sha}\` · [all upstream changes since](${compare})`, "")
    for (const d of c.diffs) lines.push("```diff", d.text.trimEnd(), "```", "")
    lines.push("</details>", "")
  }
}
if (added.length) {
  lines.push(`## New in shadcn (${added.length})`, "")
  lines.push("Base UI components shadcn added since Wright's copies. Check them against the gap audit (`docs/component-gap-audit.md`).", "")
  for (const n of added) lines.push(`- [${n}](https://ui.shadcn.com/docs/components/base/${n})`)
  lines.push("")
}
if (problems.length) {
  lines.push(`## Couldn't check (${problems.length})`, "")
  for (const p of problems) lines.push(`- ${p}`)
  lines.push("")
}

let report = lines.join("\n")
if (report.length > 60000) report = report.slice(0, 60000) + "\n\n… cut to fit an issue; run the workflow's script locally for the rest.\n"
if (outPath) writeFileSync(outPath, report)
else process.stdout.write(report)
console.error(`shadcn upstream: ${sources.length} files checked, ${changed.length} changed, ${added.length} new, ${problems.length} unchecked`)
if (process.env.GITHUB_OUTPUT) {
  writeFileSync(process.env.GITHUB_OUTPUT, `changes=${changed.length + added.length}\n`, { flag: "a" })
}
