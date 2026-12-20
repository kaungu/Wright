# QA checklist

Design-system verification is a required part of QA. Run this before calling UI work done.

- [ ] Every component comes from Wright (or is a flagged Wright gap).
- [ ] No raw colour, spacing, radius, border width, size or duration. Sizes and spacing are multiples of 4, apart from the exceptions in `tokens.md`; radii use the radius tokens.
- [ ] No fixed heights where padding + hug should size it.
- [ ] Every text element uses a Wright text style; figures use Mono Label; Strong styles only where needed; no 700 outside Label Strong and approved special elements; numbers have thousands separators.
- [ ] Intent components take colour from Intent, not overrides. Chevrons are content-secondary.
- [ ] All interaction states work: default, hover, focus-visible, active, disabled, loading, error.
- [ ] Light and dark both exist and both read well.
- [ ] Frames, layers and components are named.
- [ ] Figma page follows the kit structure: the ten doc frames (Cover → Explorations) from the doc kit, labelled variant grids in dashed frames, and explorations inside the Explorations frame, not loose rows.
- [ ] Wright gaps and Wright-vs-project conflicts are listed for the design owner.
- [ ] Figma library change? Changelog entry, version bumped, design owner asked to publish, with a ready-to-paste description of changes (kit version first, then one short line per change).
