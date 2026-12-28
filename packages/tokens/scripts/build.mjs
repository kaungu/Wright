// Builds the Wright token files from tokens.json (the Figma export).
//
//   tokens.json  ->  tokens.css   CSS variables: light (:root), dark (.dark) and the mode sets
//                                 (data-intent, data-brand, data-control-size, data-switch-theme),
//                                 and motion, with its reduced values under prefers-reduced-motion
//                ->  theme.css    Tailwind v4 theme: colour, radius, font, text, shadow, duration and ease
//                                 utilities, glass
//                ->  registry.json (repo root), item "theme": the same tokens as a shadcn install
//                ->  REPORT.md    what the build had to decide, and values off the multiples-of-4 rule
//
// Run: pnpm --filter @wright-ui/tokens build. Never edit the generated files by hand.

import { readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const here = dirname(fileURLToPath(import.meta.url))
const pkg = join(here, "..")
const root = join(pkg, "..", "..")
const T = JSON.parse(readFileSync(join(pkg, "tokens.json"), "utf8"))

// ---------------------------------------------------------------------------------------------
// Lookups

const all = new Map() // token name -> { col, v }
for (const col of T.collections) for (const v of col.variables) all.set(v.name, { col, v })

const COLOR = "1. Color modes"
const DIM = "2. Dimensions"
const SIZE = "3. Size"
const INTENT = "5. Intent"
const SWITCH = "7. Switch"
const BRAND = "8. Brand colour"
const MOTION = "9. Motion"
const PRIM = "Primitives"

const isAlias = (x) => typeof x === "string" && x.startsWith("{") && x.endsWith("}")
const ref = (x) => {
  const t = all.get(x.slice(1, -1))
  if (!t) throw new Error(`Unknown alias ${x}`)
  return t
}
const VAR_RE = /^var\(--([a-z0-9-]+)\)$/
const kebab = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
const leaf = (name) => name.split("/").at(-1).replace(/ \(.*\)$/, "")

// Tailwind v4 ships these colour ramps, so tokens.css points at Tailwind's own variables
// (with the Figma hex as a fallback for projects without Tailwind).
const TAILWIND_RAMPS = new Set(
  "red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose slate gray zinc neutral stone mauve olive mist taupe".split(" ")
)
const isTailwindColor = (cssVar) => {
  if (cssVar === "color-black" || cssVar === "color-white") return true
  const m = cssVar.match(/^color-([a-z]+)-(50|[1-9]00|950)$/)
  return !!m && TAILWIND_RAMPS.has(m[1])
}

// Fully resolve a token to its literal value. `ctx` picks the mode per collection by index.
function deep(name, ctx = {}) {
  const { col, v } = all.get(name)
  const mi = col.modes.length === 1 ? 0 : (ctx[col.name] ?? 0)
  const x = v.values[mi]
  return isAlias(x) ? deep(x.slice(1, -1), ctx) : x
}

// ---------------------------------------------------------------------------------------------
// Which CSS variable each token becomes

const EMIT = [COLOR, INTENT, SIZE, SWITCH, BRAND, MOTION] // collections that become CSS variables in tokens.css
const report = { shared: [], conflicts: [], offGrid: [], allowedForNow: [], notes: [] }

// signature = the token's literal value in every light/dark x own-mode combination
function signature(name) {
  const { col } = all.get(name)
  const out = []
  for (let c = 0; c < 2; c++)
    for (let m = 0; m < col.modes.length; m++) out.push(deep(name, { [COLOR]: c, [col.name]: m }))
  return JSON.stringify(out)
}

const groups = new Map() // css var -> [token names]
for (const col of T.collections) {
  if (!EMIT.includes(col.name)) continue
  for (const v of col.variables) {
    const m = v.code.match(VAR_RE)
    if (!m) continue
    if (!groups.has(m[1])) groups.set(m[1], [])
    groups.get(m[1]).push(v.name)
  }
}

const cssName = new Map() // token name -> css var name (without --), or null when inlined
for (const [name, members] of groups) {
  if (members.length === 1) {
    cssName.set(members[0], name)
    continue
  }
  const sigs = new Map()
  for (const t of members) {
    const s = signature(t)
    if (!sigs.has(s)) sigs.set(s, [])
    sigs.get(s).push(t)
  }
  const rank = (t) => {
    const { v } = all.get(t)
    return (v.hidden ? 2 : 0) + (t.startsWith("Colors/Core/") ? 1 : 0)
  }
  const best = [...sigs.values()].sort(
    (a, b) => b.length - a.length || Math.min(...a.map(rank)) - Math.min(...b.map(rank))
  )[0]
  for (const t of best) cssName.set(t, name)
  report.shared.push({ css: name, tokens: best })
  for (const t of members) {
    if (best.includes(t)) continue
    report.conflicts.push({ css: name, token: t, owner: best[0] })
  }
}

// Tokens without a var() code syntax, or whose shared variable holds a different value, get a
// name of their own. Colors/Core tokens are the layer under the semantic tokens: when they lose
// their shared name they are written inline instead.
const taken = new Set(cssName.values())
for (const col of T.collections) {
  if (!EMIT.includes(col.name)) continue
  for (const v of col.variables) {
    if (cssName.has(v.name)) continue
    if (v.name.startsWith("Colors/Core/")) {
      cssName.set(v.name, null)
      continue
    }
    const p = v.name.split("/")
    const n = p[1] === "Components" ? `${kebab(p[2])}-${kebab(leaf(v.name))}` : kebab(leaf(v.name))
    if (taken.has(n)) throw new Error(`Derived name --${n} for ${v.name} is already taken`)
    taken.add(n)
    cssName.set(v.name, n)
  }
}

// ---------------------------------------------------------------------------------------------
// Values

const rem = (px) => `${+(px / 16).toFixed(4)}rem`

function floatToCss(name, x) {
  // Background blurs (glass, the dialog overlay): Figma's background blur is 2x CSS blur()
  if (name.startsWith("Effects/glass-blur") || name === "Effects/overlay-blur") return `${x / 2}px`
  if (name.startsWith("Effects/")) return `${x}px`
  // Figma's scale is a percentage (95), CSS scale() takes a number (0.95)
  if (name === "Distance/motion-zoom") return String(x / 100)
  return rem(x)
}

// A primitive's code syntax, with the Figma hex as fallback where Tailwind normally supplies it
function primitiveCss(t) {
  const { v } = t
  if (v.name === "Colors/Base/transparent") return "transparent"
  const lit = v.values[0]
  const withFallback = (code, hex) =>
    code.replace(/var\(--([a-z0-9-]+)\)/g, (all, n) => (isTailwindColor(n) ? `var(--${n}, ${hex})` : all))
  if (v.code.startsWith("color-mix(")) return withFallback(v.code, String(lit).slice(0, 7))
  return withFallback(v.code, lit)
}

// The CSS for token `name` in mode index `mi` of its own collection
function expr(name, mi) {
  const { col, v } = all.get(name)
  const x = v.values[col.modes.length === 1 ? 0 : mi]
  if (!isAlias(x)) {
    if (typeof x === "number") return floatToCss(name, x)
    return x
  }
  const t = ref(x)
  if (t.col.name === PRIM) return primitiveCss(t)
  if (t.col.name === DIM) {
    // Dimensions: use the token's own code syntax (calc(var(--spacing) * n)), or its value
    return VAR_RE.test(t.v.code) ? rem(deep(t.v.name)) : t.v.code
  }
  const own = cssName.get(name)
  const theirs = cssName.get(t.v.name)
  if (theirs === null || theirs === own) {
    // inline: same collection keeps the same mode
    return expr(t.v.name, t.col.name === col.name ? mi : 0)
  }
  if (theirs === undefined) throw new Error(`${name} points at ${t.v.name}, which is not exported`)
  return `var(--${theirs})`
}

// ---------------------------------------------------------------------------------------------
// Blocks of declarations per selector

const blocks = [] // { selector, comment, decls: [[name, value, comment?]], media? }
const block = (selector, comment, media) => {
  const b = { selector, comment, decls: [], media }
  blocks.push(b)
  return b
}
const colOf = (n) => T.collections.find((c) => c.name === n)

// Wright-only primitives (Tailwind has no brand ramp or sheen colours). Internal: no utilities.
const usedPrims = new Set()
for (const col of T.collections)
  if (EMIT.includes(col.name))
    for (const v of col.variables)
      for (const x of v.values) if (isAlias(x) && ref(x).col.name === PRIM) usedPrims.add(x.slice(1, -1))
// …and the primitives those point at inside their code (an alpha primitive's base colour)
const primByVar = new Map(colOf(PRIM).variables.map((v) => [(v.code.match(VAR_RE) || [])[1], v.name]))
for (const name of [...usedPrims])
  for (const m of all.get(name).v.code.matchAll(/var\(--([a-z0-9-]+)\)/g)) {
    if (isTailwindColor(m[1])) continue
    if (!primByVar.has(m[1])) throw new Error(`${name} points at --${m[1]}, which is not in tokens.json`)
    usedPrims.add(primByVar.get(m[1]))
  }
const prim = block(":root", "Wright primitives (internal). Tailwind's own colour ramps are used for the rest.")
for (const v of colOf(PRIM).variables) {
  const m = v.code.match(VAR_RE)
  if (!m || !m[1].startsWith("color-") || isTailwindColor(m[1]) || v.name === "Colors/Base/transparent") continue
  if (!usedPrims.has(v.name)) continue
  prim.decls.push([m[1], v.values[0]])
}

const light = block(":root", "Light (1. Color modes → Light) and the default of every mode set")
const dark = block(".dark", "Dark (1. Color modes → Dark)")
light.decls.push(["radius", rem(deep("4 · Radius/radius-lg"))])
light.decls.push(["paragraph-max-width", rem(deep("3 · Widths/paragraph-max-width"))])
// A value that points at another semantic variable is written again under .dark even when the
// text is the same, so a .dark section inside a light page resolves it against the dark values.
const semantic = new Set([...cssName.values()].filter(Boolean))
const refsSemantic = (val) => [...val.matchAll(/var\(--([a-z0-9-]+)/g)].some((m) => semantic.has(m[1]))
const seen = new Set()
for (const v of colOf(COLOR).variables) {
  const n = cssName.get(v.name)
  if (!n || seen.has(n)) continue
  seen.add(n)
  const l = expr(v.name, 0)
  const d = expr(v.name, 1)
  light.decls.push([n, l])
  if (d !== l || refsSemantic(d)) dark.decls.push([n, d])
}

// shadcn names that Wright folds into its own tokens. Figma's descriptions name the first three
// (popover = card, secondary = muted, sidebar = background-secondary); the rest follow them so
// shadcn components work unchanged. They are aliases, not Figma tokens.
const SHADCN_ALIASES = [
  ["popover", "card"],
  ["secondary", "muted"],
  ["sidebar", "background-secondary"],
  ["card-foreground", "foreground"],
  ["popover-foreground", "foreground"],
  ["secondary-foreground", "foreground"],
  ["accent-foreground", "foreground"],
  ["sidebar-foreground", "foreground"],
  ["sidebar-primary", "primary"],
  ["sidebar-primary-foreground", "primary-foreground"],
  ["sidebar-accent", "accent"],
  ["sidebar-accent-foreground", "foreground"],
  ["sidebar-border", "border"],
  ["sidebar-ring", "ring"],
]
for (const [a, b] of SHADCN_ALIASES) {
  if (!semantic.has(b)) throw new Error(`shadcn alias --${a} points at missing --${b}`)
  if (semantic.has(a)) throw new Error(`--${a} is already a Wright token`)
  light.decls.push([a, `var(--${b})`, a === SHADCN_ALIASES[0][0] ? "shadcn names, as aliases of Wright tokens" : undefined])
  dark.decls.push([a, `var(--${b})`, a === SHADCN_ALIASES[0][0] ? "shadcn names, as aliases of Wright tokens" : undefined])
}

const modeSets = [
  { col: INTENT, attr: "data-intent" },
  { col: SWITCH, attr: "data-switch-theme" },
  { col: BRAND, attr: "data-brand" },
  { col: SIZE, attr: "data-control-size" },
]
const slug = (m) => kebab(m.replace(/\[.*\]/, ""))
for (const { col, attr } of modeSets) {
  const c = colOf(col)
  c.modes.forEach((mode, mi) => {
    const sel = `[${attr}="${slug(mode)}"]`
    const decls = c.variables.map((v) => [cssName.get(v.name), expr(v.name, mi)])
    if (mi === 0) {
      light.decls.push(...decls.map(([n, val], i) => [n, val, i === 0 ? `${col} → ${mode}` : undefined]))
      const again = decls.filter(([, val]) => refsSemantic(val))
      dark.decls.push(...again.map(([n, val], i) => [n, val, i === 0 ? `${col} → ${mode}` : undefined]))
    }
    block(sel, `${col} → ${mode}${mi === 0 ? " (default)" : ""}`).decls.push(...decls)
  })
}

// Motion: Default is the :root value. Reduced isn't an attribute: it follows the device setting, so
// it is one media query, with only the tokens whose value changes. It has to come after :root.
const REDUCED_MOTION = "@media (prefers-reduced-motion: reduce)"
const motion = colOf(MOTION)
if (motion.modes.join() !== "Default,Reduced") throw new Error(`${MOTION} should have the modes Default and Reduced, got ${motion.modes.join(", ")}`)
const motionDecls = (mi) => motion.variables.map((v) => [cssName.get(v.name), expr(v.name, mi)])
light.decls.push(...motionDecls(0).map(([n, val], i) => [n, val, i === 0 ? `${MOTION} → Default` : undefined]))
const reduced = block(":root", `${MOTION} → Reduced, for people whose device asks for less motion`, REDUCED_MOTION)
reduced.decls.push(...motionDecls(1).filter(([, val], i) => val !== motionDecls(0)[i][1]))

// ---------------------------------------------------------------------------------------------
// Tailwind theme

// Kept out of the Figma library picker to keep it short, but still public in code, so they keep their
// Tailwind colours (bg-chart-1, from-sheen-brand-start).
const CODE_PUBLIC = /^Colors\/(Chart|Effects|Sheen)\//

const theme = [] // [name, value, comment?]
const themeColors = []
for (const col of [COLOR, INTENT]) {
  for (const v of colOf(col).variables) {
    const n = cssName.get(v.name)
    if (!n || v.type !== "color") continue
    if (v.hidden && col !== INTENT && !CODE_PUBLIC.test(v.name)) continue
    if (themeColors.includes(n)) continue
    themeColors.push(n)
  }
}
for (const [a] of SHADCN_ALIASES) themeColors.push(a)
const primVars = new Set(colOf(PRIM).variables.map((v) => (v.code.match(VAR_RE) || [])[1]).filter(Boolean))
for (const n of themeColors) {
  if (primVars.has(`color-${n}`)) throw new Error(`--color-${n} would shadow a primitive`)
  theme.push([`color-${n}`, `var(--${n})`])
}

// The brand ramp (50 to 950). Tailwind has no brand ramp of its own, so its classes (bg-brand-500,
// text-brand-300 …) have to come from here. They carry the values, not var(--color-brand-*): these theme
// variables have the same names as the ones in tokens.css, so they would point at themselves.
const BRAND_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]
const brandRamp = BRAND_STEPS.map((step) => {
  const t = all.get(`Colors/Brand/${step}`)
  if (!t || t.v.code !== `var(--color-brand-${step})`) throw new Error(`Colors/Brand/${step} is missing or its code syntax changed`)
  return [`color-brand-${step}`, t.v.values[0]]
})

// radius: shadcn's scale, built on --radius like shadcn does
const base = deep("4 · Radius/radius-lg")
for (const v of colOf(DIM).variables) {
  if (!v.name.startsWith("4 · Radius/")) continue
  const m = v.code.match(VAR_RE)
  if (!m) continue // none and full come with Tailwind
  const px = deep(v.name)
  theme.push([m[1], px === base ? "var(--radius)" : `calc(var(--radius) ${px > base ? "+" : "-"} ${Math.abs(px - base)}px)`])
}
// border-width-lg (4): the divider between sections
const bw = all.get("5 · Border width/border-width-lg").v
theme.push(["border-width-lg", bw.code])

// fonts. Projects load Host Grotesk and Geist Mono and set --font-host-grotesk / --font-geist-mono
// (next/font does).
// Until they do, the fallback has to sit inside the var() as well: a font list with an unset variable in it
// is invalid as a whole, and the browser then draws its default serif (Times). The fallback is the system font
// and nothing that has to be downloaded, so text is readable while Host Grotesk loads (Ryan, 23 Dec 2026).
const famCss = (tokenName) => all.get(all.get(tokenName).v.values[0].slice(1, -1)).v.code
const fontStack = (tokenName, fallbacks) => [famCss(tokenName).replace(/\)$/, `, ${fallbacks[0]})`), ...fallbacks].join(", ")
theme.push(["font-sans", fontStack("font-family/sans", ["system-ui", "sans-serif"])])
theme.push(["font-heading", "var(--font-sans)"])
theme.push(["font-mono", fontStack("font-family/mono", ["ui-monospace", "monospace"])])
const WEIGHT = { Regular: 400, Medium: 500, Bold: 700 }
// A text style's real weight: the variable-font axis value when Figma sets one (Paragraph renders
// Regular at 440), otherwise the named style.
const styleWeight = (s) => s.fontWeightValue ?? WEIGHT[s.fontWeight]
theme.push(["font-weight-label-strong", String(WEIGHT[deep("font-weight/label-strong")])])
const paragraphStyle = T.textStyles.find((s) => s.name.startsWith("4. Paragraph/Medium"))
theme.push(["font-weight-paragraph", String(styleWeight(paragraphStyle))])

// text styles (Host Grotesk groups). Mono styles = font-mono + the same size utility.
const SIZE_SUFFIX = { "XX Large": "2xl", "X Large": "xl", Large: "lg", Medium: "md", Small: "sm", "X Small": "xs" }
for (const s of T.textStyles) {
  const m = s.name.match(/^[\d.]+ ([^/]+)\/(.+?) \(/)
  const group = m[1]
  if (group.startsWith("Mono")) continue
  const size = SIZE_SUFFIX[m[2]]
  const base = group === "Label Strong" ? `text-label-${size}-strong` : `text-${kebab(group)}-${size}`
  // cross-check the text style against the typography variables
  if (group !== "Label Strong") {
    const g = kebab(group)
    const word = { lg: "large", md: "medium", sm: "small", xs: "x-small", xl: "x-large", "2xl": "xx-large" }[size]
    const fs = deep(`${g}/${word}/font-size`)
    const lh = deep(`${g}/${word}/line-height`)
    if (fs !== s.fontSize || lh !== s.lineHeight) report.notes.push(`${s.name}: text style ${s.fontSize}/${s.lineHeight} but variables say ${fs}/${lh}`)
  }
  theme.push([base, rem(s.fontSize)])
  theme.push([`${base}--line-height`, rem(s.lineHeight)])
  theme.push([`${base}--font-weight`, String(styleWeight(s))])
  if (s.letterSpacingPercent) theme.push([`${base}--letter-spacing`, `${s.letterSpacingPercent / 100}em`])
}

// shadows: the Bevel/*, Skeuo/* and Fancy/* effect styles, as shadow-bevel-primary, shadow-skeuo-destructive …
// Colours and the rim blur stay variables, so light, dark and the brand colour modes follow on their own.
// Figma stacks effects bottom to top; CSS lists the top shadow first, so the order is reversed.
const knownVars = new Set([...blocks.flatMap((b) => b.decls.map(([n]) => n)), ...theme.map(([n]) => n)])
const shadowColor = (styleName, code) => {
  for (const m of code.matchAll(/var\(--([a-z0-9-]+)\)/g))
    if (!isTailwindColor(m[1]) && !knownVars.has(m[1])) throw new Error(`${styleName} uses --${m[1]}, which tokens.css doesn't define`)
  return code
}
const px = (n) => (n === 0 ? "0" : `${n}px`)
const shadows = []
for (const st of T.effectStyles ?? []) {
  const parts = [...st.effects].reverse().map((e) => {
    const blurVar = e.blurToken && cssName.get(e.blurToken)
    if (e.blurToken && !blurVar) throw new Error(`${st.name}: blur ${e.blurToken} has no CSS variable`)
    const blur = blurVar ? `var(--${blurVar})` : px(e.blur)
    return `${e.type === "INNER_SHADOW" ? "inset " : ""}${px(e.x)} ${px(e.y)} ${blur} ${px(e.spread)} ${shadowColor(st.name, e.color.code)}`
  })
  const name = `shadow-${kebab(st.name)}`
  if (knownVars.has(name)) throw new Error(`--${name} is already taken`)
  shadows.push([name, parts.join(", ") || "0 0 #0000", st.name])
}
theme.push(...shadows.map(([n, v]) => [n, v]))

// motion: duration-quick … duration-slower and ease-popup, ease-glide, ease-fade. Tailwind has no
// theme key for the slide and zoom distances; use the variables for those.
for (const v of motion.variables) {
  const n = cssName.get(v.name)
  if (v.type === "duration") theme.push([n.replace("motion-duration-", "transition-duration-"), `var(--${n})`])
  if (v.type === "easing") theme.push([n.replace("motion-ease-", "ease-"), `var(--${n})`])
}

const glass = {
  "@utility glass": {
    "background-color": "var(--background-secondary-translucent)",
    "backdrop-filter": "blur(var(--glass-blur))",
  },
  "@utility glass-inset": {
    "background-color": "var(--background-translucent)",
    "backdrop-filter": "blur(var(--glass-blur-inset))",
  },
}

// ---------------------------------------------------------------------------------------------
// Multiples-of-4 check (spacing 2 and 6, border widths 1 and 2 and every radius are allowed)
// Values Wright inherits from shadcn and keeps for now (Ryan, 7 Dec 2026). Listed, not flagged.
// Keep in step with "Inherited from shadcn" in ai/rules/tokens.md.
const SHADCN_FOR_NOW = [/^8 · Badge\//, /^1 · Spacing\/spacing-md-lg$/, /^Control\/control-padding-icon$/]

for (const col of [DIM, SIZE]) {
  for (const v of colOf(col).variables) {
    if (v.name.includes("Radius/") || v.name.includes("Border width/")) continue
    if (/font-size|line-height/.test(v.name)) continue // type scale: not covered by the rule
    v.values.forEach((x, mi) => {
      const px = isAlias(x) ? deep(ref(x).v.name) : x
      if (typeof px !== "number" || px % 4 === 0) return
      if ((px === 2 || px === 6) && (v.name.startsWith("1 · Spacing/") || /gap/.test(v.name))) return
      const mode = colOf(col).modes.length > 1 ? ` (${colOf(col).modes[mi]})` : ""
      const line = `${v.name}${mode}: ${px}px${isAlias(x) ? ` via ${x}` : ""}`
      if (SHADCN_FOR_NOW.some((r) => r.test(v.name))) report.allowedForNow.push(line)
      else report.offGrid.push(line)
    })
  }
}

// ---------------------------------------------------------------------------------------------
// Write

const HEADER = `/* Generated from tokens.json by scripts/build.mjs. Do not edit by hand.
   Source: ${T.source.file} (Figma ${T.source.fileKey}), exported ${T.source.exported}. */\n`

const declLines = (decls) =>
  decls.map(([n, val, c]) => `${c ? `  /* ${c} */\n` : ""}  --${n}: ${val};`).join("\n")

const indent = (s) => s.replace(/^(?=.)/gm, "  ")
const rule = (b) => {
  const css = `${b.selector} {\n${declLines(b.decls)}\n}`
  return b.media ? `${b.media} {\n${indent(css)}\n}` : css
}
const tokensCss =
  HEADER +
  "\n" +
  blocks
    .filter((b) => b.decls.length)
    .map((b) => `/* ${b.comment} */\n${rule(b)}`)
    .join("\n\n") +
  "\n"
writeFileSync(join(pkg, "tokens.css"), tokensCss)

const themeCss =
  HEADER +
  `/* Tailwind v4 theme. Import after tailwindcss and tokens.css:
     @import "tailwindcss";
     @import "@wright-ui/tokens/tokens.css";
     @import "@wright-ui/tokens/theme.css"; */\n\n` +
  `@theme inline {\n${theme.map(([n, v]) => `  --${n}: ${v};`).join("\n")}\n}\n\n` +
  `/* The brand ramp. Not inline, so bg-brand-500 reads var(--color-brand-500) and an override still works. */\n` +
  `@theme {\n${declLines(brandRamp)}\n}\n\n` +
  Object.entries(glass)
    .map(([k, d]) => `${k} {\n${Object.entries(d).map(([p, v]) => `  ${p}: ${v};`).join("\n")}\n}`)
    .join("\n\n") +
  "\n"
writeFileSync(join(pkg, "theme.css"), themeCss)

// shadcn registry item: cssVars for :root / .dark / @theme, css for the mode sets and glass
const obj = (decls) => Object.fromEntries(decls.map(([n, v]) => [n, v]))
const modeBlocks = blocks.filter((b) => b.selector.startsWith("["))
const item = {
  name: "theme",
  type: "registry:theme",
  title: "Wright theme",
  description:
    "Wright design tokens from the Figma kit: colour roles in light and dark, radius, type, the Bevel and Skeuo shadows, the brand colour, intent, switch and control-size modes, motion with its reduced version, and glass.",
  cssVars: {
    theme: obj([...theme, ...brandRamp]),
    light: obj([...prim.decls, ...light.decls]),
    dark: obj(dark.decls),
  },
  css: {
    "@layer base": Object.fromEntries(modeBlocks.map((b) => [b.selector, obj(b.decls.map(([n, v]) => [`--${n}`, v]))])),
    // Outside the layer: the CLI writes :root unlayered, and unlayered CSS beats anything in a layer
    [REDUCED_MOTION]: { [reduced.selector]: obj(reduced.decls.map(([n, v]) => [`--${n}`, v])) },
    ...glass,
  },
}
const regPath = join(root, "registry.json")
const reg = JSON.parse(readFileSync(regPath, "utf8"))
reg.items = [item, ...reg.items.filter((i) => i.name !== "theme")]
writeFileSync(regPath, JSON.stringify(reg, null, 2) + "\n")

// report
const r = []
r.push("# Token build report\n")
r.push(`Generated from tokens.json (${T.source.exported}) by scripts/build.mjs. It lists what the build had to decide, so it can be checked in Figma.\n`)
r.push("## Values off the multiples-of-4 rule\n")
r.push("Spacing 2 and 6, border widths 1 and 2 and every radius are allowed. Everything else should sit on 4, 8, 12, 16, 20, 24, 32, 36, 40 … These are flagged, not changed.\n")
r.push(report.offGrid.length ? report.offGrid.map((x) => `- ${x}`).join("\n") : "- None")
r.push("\n### Inherited from shadcn, allowed for now\n")
r.push("Ryan kept these on 7 Dec 2026 because changing them now is too costly. They may move onto the 4 scale later; don't copy them to other components.\n")
r.push(report.allowedForNow.length ? report.allowedForNow.map((x) => `- ${x}`).join("\n") : "- None")
r.push("\n## One CSS variable, different values in Figma\n")
r.push("These tokens share a code syntax with another token but hold a different value in at least one mode. The build gives them a variable of their own so nothing changes colour; the Figma code syntax should be updated to match.\n")
r.push(report.conflicts.length ? report.conflicts.map((c) => `- \`${c.token}\` says \`var(--${c.css})\`, but \`--${c.css}\` is \`${c.owner}\`. ${cssName.get(c.token) ? `Exported as \`--${cssName.get(c.token)}\`.` : "Written inline where other tokens point at it."}`).join("\n") : "- None")
r.push("\n## Tokens that share one CSS variable (same value)\n")
r.push(report.shared.map((s) => `- \`--${s.css}\`: ${s.tokens.map((t) => `\`${t}\``).join(", ")}`).join("\n"))
r.push("\n## Shadows from effect styles\n")
r.push("Each Bevel/*, Skeuo/* and Fancy/* effect style becomes a Tailwind shadow utility. Their offsets and blurs are plain numbers in Figma (only Bevel/Brand's rim blur is a variable), so the CSS uses the same numbers.\n")
r.push(shadows.map(([n, , st]) => `- \`${n}\` ← ${st}`).join("\n"))
if (report.notes.length) r.push("\n## Other notes\n\n" + report.notes.map((x) => `- ${x}`).join("\n"))
writeFileSync(join(pkg, "REPORT.md"), r.join("\n") + "\n")

console.log(
  `tokens.css: ${blocks.reduce((n, b) => n + b.decls.length, 0)} declarations · theme.css: ${theme.length} · ` +
    `off-grid: ${report.offGrid.length} · code-syntax conflicts: ${report.conflicts.length}`
)

// Optional: `node scripts/build.mjs --manifest out.json` writes which CSS variable each token became,
// so a test can check the CSS against Figma's values.
const mi = process.argv.indexOf("--manifest")
if (mi > 0) {
  const tokens = []
  for (const col of T.collections) {
    if (!EMIT.includes(col.name)) continue
    for (const v of col.variables) {
      const n = cssName.get(v.name)
      if (!n) continue
      // colour follows .dark and motion follows the device setting, so neither has mode attributes
      const modes = col.name === COLOR || col.name === MOTION ? [] : col.modes.map(slug)
      tokens.push({ name: v.name, collection: col.name, type: v.type, css: n, modes })
    }
  }
  const attrs = Object.fromEntries(modeSets.map((m) => [m.col, m.attr]))
  writeFileSync(process.argv[mi + 1], JSON.stringify({ attrs, tokens }, null, 2))
}
