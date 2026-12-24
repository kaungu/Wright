// Wright token export: runs inside the Figma file through the Figma MCP (`use_figma`) or a
// scratch plugin. Read-only: it changes nothing in the file.
//
// Why this exists: Figma's REST variables API needs an Enterprise plan, so the variables are
// read from inside the file instead. A tool call can only return about 48 KB, so the export
// comes back in pages. Run it once per page (PAGE = 0, 1, 2 … until `page + 1 === pages`)
// and once with PAGE = "styles" for the text styles and the Bevel, Skeuo and Fancy effect styles. Save each result as its own .json file,
// then run:
//
//   node scripts/import-figma.mjs page-0.json page-1.json …   # rewrites tokens.json
//   node scripts/build.mjs                                     # rewrites the CSS, theme and registry item
//
// File: ❖ Wright UI Kit — Alpha (fileKey tP5K2hUBcRXSfm27ghPOFY)

const PAGE = 0 // 0, 1, 2 … or "styles"
const PAGE_SIZE = 150

// Collections that are not part of Wright's public tokens yet.
const SKIP_COLLECTIONS = ["6. Social"]
// Trading-only tokens stay in Prometheus. Keep this list in step with `excluded` in import-figma.mjs.
const EXCLUDE = [
  /^Colors\/Components\/(Outcome|Result|Altitude ruler)\//,
  /^Colors\/Components\/Featured icon\/(Bitcoin|Ethereum|Solana|Tether)\//,
  /^Colors\/Sheen\/(Bitcoin|Ethereum|Solana|Tether|Positive|Negative)\//,
]
const isPrimitives = (c) => /^primitives$/i.test(c.name.trim())

const hex2 = (x) => Math.round(x * 255).toString(16).padStart(2, "0")
const num = (n) => +Number(n).toFixed(4)

// Primitives without a code syntax get the CSS name Tailwind (or Wright) uses for them.
function deriveCode(name) {
  const p = name.split("/")
  if (name.startsWith("font/size/")) return `var(--font-size-${p[2]})`
  if (name.startsWith("font/line-height/")) return `var(--line-height-${p[2]})`
  if (p[0] === "Colors" && p[1] === "Base") return `var(--color-${p[2]})`
  if (p[0] === "Colors" && p[1] === "Alpha") {
    const ramp = p[2].toLowerCase()
    const last = p[3]
    let base, a
    if (ramp === "black" || ramp === "white") { base = `var(--color-${ramp})`; a = last }
    else { const i = last.lastIndexOf("-"); base = `var(--color-${ramp}-${last.slice(0, i)})`; a = last.slice(i + 1) }
    return `color-mix(in oklab, ${base} ${a}%, transparent)`
  }
  if (p[0] === "Colors") return `var(--color-${p[1].toLowerCase()}-${p[2]})`
  return ""
}

const collections = await figma.variables.getLocalVariableCollectionsAsync()
const all = await figma.variables.getLocalVariablesAsync()
const byId = new Map(all.map((v) => [v.id, v]))

function value(v) {
  if (v && typeof v === "object" && v.type === "VARIABLE_ALIAS") {
    const t = byId.get(v.id)
    return t ? `{${t.name}}` : `{missing:${v.id}}`
  }
  if (v && typeof v === "object" && "r" in v) {
    const a = "a" in v ? v.a : 1
    return "#" + hex2(v.r) + hex2(v.g) + hex2(v.b) + (a < 1 ? hex2(a) : "")
  }
  // Easing variables (9. Motion) become a CSS curve. The other easing kinds Figma has (springs,
  // presets) have no plain CSS value, so the kit draws every curve as a custom bezier.
  if (v && typeof v === "object" && "type" in v) {
    const b = v.easingFunctionCubicBezier
    if (v.type !== "CUSTOM_CUBIC_BEZIER" || !b) throw new Error(`Easing ${v.type} has no CSS value: use a custom bezier in Figma`)
    return `cubic-bezier(${[b.x1, b.y1, b.x2, b.y2].map(num).join(", ")})`
  }
  if (typeof v === "number") return num(v)
  return v
}
const type = (v) => ({ COLOR: "color", FLOAT: "number", STRING: "string", BOOLEAN: "boolean", TIMING: "duration", EASING: "easing" })[v.resolvedType]
// Figma stores durations in seconds; code uses milliseconds
const modeValue = (v, x) => (v.resolvedType === "TIMING" && typeof x === "number" ? `${Math.round(x * 1000)}ms` : value(x))

// 1. Public collections, minus skipped collections and trading-only tokens.
const pub = collections.filter((c) => !isPrimitives(c) && !SKIP_COLLECTIONS.includes(c.name))
const prim = collections.find(isPrimitives)
const out = []
for (const c of pub) {
  for (const id of c.variableIds) {
    const v = byId.get(id)
    if (!v || EXCLUDE.some((r) => r.test(v.name))) continue
    out.push({ v, c })
  }
}

// 2. Only the primitives an exported token points at (followed through alias chains).
const need = new Set()
const walk = (v) => {
  for (const m of Object.values(v.valuesByMode)) {
    if (m && typeof m === "object" && m.type === "VARIABLE_ALIAS" && !need.has(m.id)) {
      const t = byId.get(m.id)
      if (!t) continue
      if (t.variableCollectionId === prim?.id) need.add(m.id)
      walk(t)
    }
  }
}
out.forEach(({ v }) => walk(v))
// Alpha primitives are written as color-mix(var(--color-x) …), so their base colour is needed too,
// unless Tailwind already ships it (same list as TAILWIND_RAMPS in build.mjs).
const TAILWIND_RAMPS = new Set(
  "red orange amber yellow lime green emerald teal cyan sky blue indigo violet purple fuchsia pink rose slate gray zinc neutral stone mauve olive mist taupe".split(" ")
)
const isTailwindColor = (ref) => {
  if (ref === "var(--color-black)" || ref === "var(--color-white)") return true
  const m = ref.match(/^var\(--color-([a-z]+)-(50|[1-9]00|950)\)$/)
  return !!m && TAILWIND_RAMPS.has(m[1])
}
const primCode = (v) => (v.codeSyntax && v.codeSyntax.WEB) || deriveCode(v.name)
if (prim) {
  const byCode = new Map(prim.variableIds.map((id) => byId.get(id)).filter(Boolean).map((v) => [primCode(v), v.id]))
  let grew = true
  while (grew) {
    grew = false
    for (const id of [...need]) {
      for (const m of primCode(byId.get(id)).matchAll(/var\(--color-[\w-]+\)/g)) {
        if (isTailwindColor(m[0])) continue
        const base = byCode.get(m[0])
        if (base && !need.has(base)) { need.add(base); grew = true }
      }
    }
  }
  for (const id of prim.variableIds) if (need.has(id)) out.push({ v: byId.get(id), c: prim })
}

// 3. One line per token.
const rows = out.map(({ v, c }) => {
  const e = { c: c.name, id: v.id, name: v.name, type: type(v), code: (v.codeSyntax && v.codeSyntax.WEB) || (c === prim ? deriveCode(v.name) : "") }
  if (c !== prim && v.hiddenFromPublishing) e.hidden = true
  e.values = c.modes.map((m) => modeValue(v, v.valuesByMode[m.modeId]))
  return JSON.stringify(e)
})

const pages = Math.ceil(rows.length / PAGE_SIZE)
// Effect styles that become shadow tokens: the Bevel/*, Skeuo/* and Fancy/* sets (buttons, inputs, banners, featured
// icons). Trading-only bevels (Up/Down outcomes, crypto featured icons) stay in Prometheus.
const EFFECT_STYLES = /^(Bevel|Skeuo|Fancy)\//
const EXCLUDE_EFFECTS = /^(Bevel|Skeuo)\/(Positive|Negative|Bitcoin|Ethereum|Solana|Tether)( |$)/
// A shadow colour is a variable: name it, and give its code (primitives get the name Tailwind uses)
function colorRef(e) {
  const id = e.boundVariables && e.boundVariables.color && e.boundVariables.color.id
  const t = id && byId.get(id)
  if (!t) return { raw: value({ ...e.color }) }
  const isPrim = t.variableCollectionId === prim?.id
  return { token: t.name, code: (t.codeSyntax && t.codeSyntax.WEB) || (isPrim ? deriveCode(t.name) : "") }
}
if (PAGE === "styles") {
  // Styles whose name starts with "." are kit-internal (doc styles) and stay out.
  const styles = (await figma.getLocalTextStylesAsync()).filter((s) => !s.name.startsWith("."))
  const effects = (await figma.getLocalEffectStylesAsync()).filter((s) => EFFECT_STYLES.test(s.name) && !EXCLUDE_EFFECTS.test(s.name))
  return {
    effectStyles: effects.map((s) => ({
      name: s.name,
      // Figma lists effects bottom to top; hidden effects are left out
      effects: s.effects
        .filter((e) => e.visible !== false && (e.type === "DROP_SHADOW" || e.type === "INNER_SHADOW"))
        .map((e) => {
          const r = e.boundVariables && e.boundVariables.radius && byId.get(e.boundVariables.radius.id)
          return {
            type: e.type,
            x: num(e.offset.x),
            y: num(e.offset.y),
            blur: num(e.radius),
            ...(r ? { blurToken: r.name } : {}),
            spread: num(e.spread || 0),
            color: colorRef(e),
          }
        }),
    })),
    textStyles: styles.map((s) => ({
      name: s.name,
      fontFamily: s.fontName.family,
      fontWeight: s.fontName.style,
      // Variable fonts can render a named style at another weight (Paragraph: Regular at 440).
      // The kit sets Satoshi Bold to 701 because Figma draws exactly 700 as Black (the font file names
      // its Black master "Bold"). 701 is a Figma workaround, so code gets the real value, 700.
      fontWeightValue: s.fontName.variationSettings && s.fontName.variationSettings.wght != null ? (s.fontName.style === "Bold" && s.fontName.variationSettings.wght === 701 ? 700 : num(s.fontName.variationSettings.wght)) : null,
      fontSize: num(s.fontSize),
      lineHeight: s.lineHeight.unit === "PIXELS" ? num(s.lineHeight.value) : s.lineHeight.unit === "PERCENT" ? `${num(s.lineHeight.value)}%` : "auto",
      letterSpacingPercent: s.letterSpacing.unit === "PERCENT" ? num(s.letterSpacing.value) : null,
    })),
  }
}
return {
  page: PAGE,
  pages,
  total: rows.length,
  collections: [...pub, ...(prim ? [prim] : [])].map((c) => ({ name: c.name, modes: c.modes.map((m) => m.name), hidden: c === prim })),
  rows: rows.slice(PAGE * PAGE_SIZE, (PAGE + 1) * PAGE_SIZE).join("\n"),
}
