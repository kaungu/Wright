# Working in the Wright Figma kit

These apply to agents editing the Wright Figma library.

**Before editing**
- Re-read the nodes you will touch. Designers edit the file too; don't undo their work.
- Design first: changes land in Figma before code.

**Page structure** (every component page, and any foundation page that ships a component, such as Logo)
- Every page uses the same ten frames, cloned from the doc kit, never hand-built or laid out as loose rows: Cover, Changelog, Components, Overview, Configuration, Color, Structure, Accessibility, Guidelines, Explorations. They sit in one row at y 960: Cover x −3200, Changelog x −1760, then Components at x 0 and every 1760 after it.
- Each frame is a `.Doc header` plus a Body of sections (Section label, description, then a stage, spec table, code block, light/dark pair or do/don't pair from the doc kit). Clone the parts from an existing page with the builder script (`scripts/figma/doc-page-builder.js` in the Wright repo) rather than drawing them.
- Components holds each component set in its labelled grid; Overview has What it is, Anatomy (numbered markers + table) and Light & dark; Configuration has the Properties table and Code; Guidelines has When to use, Writing and Do & don't.
- Explorations and rounds go in the Explorations frame: a Decision log table (date, round, what was tried, outcome), snapshots of the rounds and Open questions. Never leave rounds as loose "Round 2", "tray only" rows on a page. Editable source frames that are no longer needed move to an archive page.
- The page Changelog frame holds that page's entries; the kit's Changelog page holds the kit entry for the same change.

**Library hygiene**
- One component per page. Close sub-parts stay with their parent (Kbd.Group lives on the Kbd page).
- Keep shadcn/Base UI names so Figma and code match.
- Name every frame and layer for what it is. No "Frame 137". Frame names use em-dashes: `Home — Activity — Dark`.
- Build explorations as real components with variants, so they edit in one place.
- Label every variant grid: a heading for the column property, a label over each column and beside each row. Put each component set in a dashed frame (background-primary fill, 1px dashed border-opaque, radius-xl).
- Component descriptions are for designers: `What: … / States: … / Design: … / Dev: …`. No spec dumps.
- Leave nothing stray on the canvas; remove shimmer placeholders.

**Changes and releases**
- Log every library change on the Changelog page: date, time, author, type (Added / Changed / Fixed / Deprecated / Removed / Shipped), version, and what changed. The entry title links to the changed node and names what changed. Shipped (purple) is for code merged into this repo; Added is for new design in Figma.
- Bump the version on every change: patch = fix or foundation addition (token, style, icon); minor = new variant or property; major = structural change.
- Structural changes are soft-deprecated: ship the new component beside the old one, mark the old one Deprecated, hide it with a "." prefix, delete after 3 months and log the removal.
- Update the showcase preview for every new or changed component.
- Agents never publish the library. Ask the design owner to publish.
- Every publish request comes with a ready-to-paste **description of changes** for Figma's publish dialog, every time: plain text, the kit version first (the span when several versions wait, e.g. `v0.24.0–v0.24.2`), then one short line per change since the last publish. Put it in the message that asks for the publish, and on any review item that tracks it. For example:

  ```
  v0.24.2
  Renamed border-inverse-transparent to border-inverse-translucent
  Dev Mode now shows the CSS variable for 23 colour tokens
  ```

**Plugin API notes**
- Batch work into few calls; keep reusable scripts in the repo.
- `resize()` resets auto-layout sizing to FIXED; set HUG after resizing.
- Write component descriptions from clean strings (the getter returns HTML-escaped text).
