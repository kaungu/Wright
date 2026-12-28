// Refresh text inside component instances after a font or a text style changes (use_figma).
// Figma keeps the old drawing and the old width of instance text until the text is touched. This sets each
// text property to "value " and back. Text with mixed styles or no text property gets a space added and
// removed instead, so its links and inline styles stay.
// Fill PAGE_ID and run it once per page. A long page stops after 30 seconds: run it again with START set to
// the `next` it returned.
const PAGE_ID = ""
const START = 0
// Text without a text property can only be refreshed by writing to it, which adds an override on the
// instance. Leave this false unless the text sits in a slot, where the content is the instance's own.
const TOUCH_UNBOUND = false

const page = await figma.getNodeByIdAsync(PAGE_ID)
await figma.setCurrentPageAsync(page)
const started = Date.now()
// Take the ids first and fetch each layer again: refreshing slot content can give its layers new ids.
const ids = page
  .findAllWithCriteria({ types: ["TEXT"] })
  .filter((t) => t.id.startsWith("I") && t.characters.length > 0)
  .map((t) => t.id)
const loaded = new Set()
const out = { page: page.name.trim(), total: ids.length, refreshed: 0, skipped: [], changed: [], next: null }

for (let i = START; i < ids.length; i++) {
  if (Date.now() - started > 30000) {
    out.next = i
    break
  }
  const text = await figma.getNodeByIdAsync(ids[i])
  if (!text) continue
  const before = text.characters
  const segments = text.getStyledTextSegments(["fontName", "textStyleId", "fills", "hyperlink", "textDecoration"])
  for (const { fontName } of segments) {
    const key = JSON.stringify(fontName)
    if (!loaded.has(key)) await figma.loadFontAsync(fontName)
    loaded.add(key)
  }

  const ref = text.componentPropertyReferences?.characters
  let owner = text.parent
  while (owner && !(owner.type === "INSTANCE" && ref && owner.componentProperties[ref])) owner = owner.parent
  if (segments.length === 1 && owner) {
    owner.setProperties({ [ref]: before + " " })
    owner.setProperties({ [ref]: before })
  } else if (ref || TOUCH_UNBOUND) {
    text.insertCharacters(before.length, " ", "BEFORE")
    text.deleteCharacters(before.length, before.length + 1)
  } else {
    out.skipped.push(ids[i])
    continue
  }
  // A leftover space means the second write didn't reach this layer: put it right by hand.
  const after = await figma.getNodeByIdAsync(ids[i])
  if (after && after.characters !== before) out.changed.push(ids[i])
  out.refreshed++
}
out.skippedCount = out.skipped.length
out.skipped = out.skipped.slice(0, 10)
return out
