// Redraw Satoshi Bold text inside component instances after a text style weight change.
// Figma keeps the old glyphs for instance text until it is touched. This sets each text property to
// "value " and back, so content and overrides stay the same. Fill PAGES before running (use_figma).
const PAGES = []
const out = []
for (const pid of PAGES) {
  const page = await figma.getNodeByIdAsync(pid)
  await figma.setCurrentPageAsync(page)
  const isBold = (t) => t.fontName !== figma.mixed && t.fontName.family === "Satoshi Variable" && t.fontName.style === "Bold"
  const all = page.findAllWithCriteria({ types: ["TEXT"] })
  const bold = all.filter(isBold)
  const raw700 = bold.filter((t) => t.fontName.variationSettings && t.fontName.variationSettings.wght === 700).map((t) => t.id)
  const byTop = new Map()
  for (const t of bold) {
    if (!t.id.startsWith("I")) continue
    const top = t.id.slice(1).split(";")[0]
    if (!byTop.has(top)) byTop.set(top, [])
    byTop.get(top).push(t)
  }
  const fonts = new Map()
  const need = (t) => { for (const s of t.getStyledTextSegments(["fontName"])) fonts.set(JSON.stringify(s.fontName), s.fontName) }
  let done = 0, left = [], bad = []
  for (const [id, ts] of byTop) {
    const inst = await figma.getNodeByIdAsync(id)
    if (!inst || inst.type !== "INSTANCE") { left.push(...ts.map((t) => t.id)); continue }
    const props = inst.componentProperties
    const before = JSON.stringify(inst.overrides)
    for (const t of ts) {
      const ref = t.componentPropertyReferences && t.componentPropertyReferences.characters
      const nested = t.id.split(";").length > 2
      if (nested || !ref || !props[ref] || props[ref].type !== "TEXT") { left.push(t.id); continue }
      const v = props[ref].value, w = t.width, link = t.hyperlink
      need(t)
      for (const f of fonts.values()) await figma.loadFontAsync(f)
      fonts.clear()
      inst.setProperties({ [ref]: v + " " })
      inst.setProperties({ [ref]: v })
      const n = await figma.getNodeByIdAsync(t.id)
      if (link && link !== figma.mixed) n.hyperlink = link
      if (n.characters !== v) bad.push([t.id, v, n.characters])
      done++
    }
    if (JSON.stringify(inst.overrides) !== before) bad.push([id, "overrides", before, JSON.stringify(inst.overrides)])
  }
  out.push({ page: page.name.trim(), id: pid, bold: bold.length, redrawn: done, left: left.length, leftIds: left.slice(0, 4), raw700: raw700.length, bad: bad.slice(0, 3), badN: bad.length })
}
return out
