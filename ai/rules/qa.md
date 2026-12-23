# QA checklist

Design-system verification is a required part of QA. Run this before calling UI work done.

- [ ] Every component comes from Wright (or is a flagged Wright gap). In Figma, so does every style, variable and light/dark mode.
- [ ] No raw colour, spacing, radius, border width, size or duration. Sizes and spacing are multiples of 4, apart from the exceptions in `tokens.md`; radii use the radius tokens.
- [ ] No fixed heights where padding + hug should size it.
- [ ] Every text element uses a Wright text style; figures use Mono Label; Strong styles only where needed; numbers have thousands separators.
- [ ] Intent components take colour from Intent, not overrides. Chevrons are content-secondary.
- [ ] All interaction states work: default, hover, focus-visible, active, disabled, loading, error.
- [ ] Light and dark both exist and both read well.
- [ ] Frames, layers and components are named.
- [ ] Figma: the area was read again at the end, and nobody else's edits were overwritten.
- [ ] Figma page follows the kit structure: the ten doc frames (Cover → Explorations) from the doc kit, labelled variant grids in dashed purple frames, and explorations inside the Explorations frame, not loose rows.
- [ ] Figma component: the description is written for designers, nested items are exposed in the properties panel, and its showcase card is updated.
- [ ] Wright gaps and Wright-vs-project conflicts are listed for the design owner.
- [ ] Figma library change? Changelog entries on the kit page and the component's page, with linked titles, version bumped, design owner asked to publish, with a ready-to-paste description of changes (kit version first, then one short line per change).
