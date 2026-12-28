# Working in the Wright Figma kit

These apply to agents editing the Wright Figma library. The rules under **Before editing**, **Using the library** and **Naming and tidiness** also apply to any product file built on Wright. Notes on scripting Figma are in [figma-plugin-api.md](figma-plugin-api.md): read them before any script that writes.

**Before editing**
- Re-read the nodes you will touch at the start of every task, and again at the end. Designers edit the file too; don't undo their work.
- Design first: changes land in Figma before code.

**Using the library**
- Insert components only from the current Wright library, never from an older copy of the kit or a prototype. Styles, variables and light/dark modes come from it too, not only components.
- If Wright has no component for something, say so (a "Wright gap") instead of quietly drawing one.
- Light and dark frames share one layout. Set a dark frame's **1. Color modes** to Dark; don't recolour it.
- **Product colour is a mode, not a variant.** Set **8. Brand colour** (Blue by default, Red, Orange, Yellow, Green, Purple) once on a product's top frame, or on one instance. A new product colour is a new mode. See `components.md`.
- **Every brand colour carries a white label**, yellow included. A mode sets all ten **8. Brand colour** tokens, including `highlight` and `highlight-end` (the light on the button's face and the colour it fades to). White works for most colours. Tint both when white shifts the hue (it turns purple pink) or washes out the label (yellow), and keep them the same colour, because Figma greys a fade that ends in a different one.
- **Keep the published colour list short.** Colours that only paint a kit component stay in the kit and are hidden from publishing: the brand button colours (Sheen Brand to Purple, and Brand colour), Colors/Chart and Colors/Effects, as well as Intent, Social and Switch. Hide the variables, never their collection, so the collection's modes stay available in other files. Give a new token of that kind the same setting, and don't bind a hidden token by hand in a product file. Hiding changes nothing in code: chart, sheen and effect colours keep their CSS variables and Tailwind names.

**Naming and tidiness**
- Name every frame and layer for what it is. No "Frame 137", "Group 4" or "Rectangle". Frame names use em-dashes: `Home — Activity — Dark`.
- Leave nothing stray on the canvas; remove shimmer placeholders.

**Page structure** (every component page, and any foundation page that ships a component, such as Logo)
- Every page uses the same ten frames, cloned from the doc kit, never hand-built or laid out as loose rows: Cover, Changelog, Components, Overview, Configuration, Color, Structure, Accessibility, Guidelines, Explorations. They sit in one row at y 960: Cover x −3200, Changelog x −1760, then Components at x 0 and every 1760 after it.
- Each frame is a `.Doc header` plus a Body of sections (Section label, description, then a stage, spec table, code block, light/dark pair or do/don't pair from the doc kit). Clone the parts from an existing page with the builder script (`scripts/figma/doc-page-builder.js` in the Wright repo) rather than drawing them.
- Components holds each component set in its labelled grid; Overview has What it is, Anatomy (numbered markers + table) and Light & dark; Configuration has the Properties table and Code; Guidelines has When to use, Writing and Do & don't.
- Explorations and rounds go in the Explorations frame: a Decision log table (date, round, what was tried, outcome), snapshots of the rounds and Open questions. Never leave rounds as loose "Round 2", "tray only" rows on a page. Editable source frames that are no longer needed move to an archive page.
- The page Changelog frame holds that page's entries; the kit's Changelog page holds the kit entry for the same change.
- Status lives on the page's Cover: In progress → In review → Complete, or Deprecated.
- **Covers link out.** "View docs", after the owner on the cover, opens the page on the Wright docs site; "shadcn/ui" in the Source line opens the component's page on shadcn's site. Both have the external-link icon, so designers know they open in the browser. Turn on **Show docs link** and **Show shadcn link**, then set each link on its text layer. The Source property holds only what comes after "shadcn/ui". Check that both pages exist, and leave a link off when its page doesn't. Turn View docs on when the docs page ships.
- Keep the Source line on the cover: when the parts don't fit, name the main one and a count ("Dialog and 7 parts").
- Covers, changelog entries and release headers are instances from the ❖ Doc kit page, never hand-built frames.
- Doc tables have no border under the last row. The table card closes it off, so the last row's bottom stroke is 0.

**Components**
- One component per page, each with its own ten frames and its own Changelog, even when several ship in one release. Close sub-parts stay with their parent (Kbd.Group lives on the Kbd page).
- Keep shadcn/Base UI names so Figma and code match.
- Build explorations as real components with variants, so they edit in one place.
- **Label every variant grid like the Buttons page.** A component set never sits on the page as an unlabelled stack: a designer should read "closed" and "open" (or "default", "hover", "active") without opening the layers.
  - Put the set in a `<Component> · grid` frame, with a heading for the column property (usually State), a value label over each column, and the row property's name with a label per row on the left. When a third property splits the grid, give each group a heading ("Variant: outline").
  - Headings use 3. Label/Medium; values use 7. Mono Label/X Small in content-secondary.
  - Space it to read at a glance: 32 padding inside the set, 40 between rows, 48–64 between columns where the 1440 body allows. Narrow the variants before squeezing the gaps.
  - The script is `scripts/figma/relabel-variant-grid.js` in the Wright repo.
- **Frame every component the same way:** background-primary fill, 1px dashed purple stroke inside (`#9747FF`, dash 10, gap 5, the look Figma gives a component set by default), radius-xl. The purple tells designers this is the master component, so never use it on examples, and never use a border token here. It is the one raw colour allowed in the kit, because it never ships in an instance. On a component set the frame is the set itself. A component without variants gets it on its `· grid` frame with spacing-4xl padding, never on the component, where it would ship in every instance. Icons share one frame around the whole grid.
- **Descriptions are for designers first**, on components and on page sections. Say what it is, where it's used, and what each state or variant means and looks like (what "open" and "closed" are), then one short design note and one short dev note. Component descriptions follow `What: … / States: … / Design: … / Dev: …`. No spec dumps: Tailwind classes, pixel lists, "copied from shadcn" and token recipes belong in the Color and Structure tables.
- **Expose the nested instances a designer edits.** Composite components (NavigationMenu, Menubar, Pagination) expose every nested trigger, link or item, so its label, chevron and state edit from the parent's properties panel. Figma can't expose instances inside a slot: that content (Sidebar rows, popup menus) is edited in the slot, so say so in the description.
- **Free content goes in a slot.** Popups, cards and viewports whose content changes per use (Popover.Popup, HoverCard.Popup, the ScrollArea viewport) get a SLOT property with a realistic default, not variants or hidden layers. In an instance, clear the slot and drop in the new layout.
- **Update the showcase** for every new or changed component: add or refresh its preview card on the ❖ BASE COMPONENTS page (shared components on ❖ SHARED ASSETS). Clone an existing card, keep alphabetical order, link the title to the component's Overview frame, keep the page count in the intro right, and log it with the release.

**Changes and releases**
- **Log every library change** twice: on the ❖ Changelog page, which carries the kit version, and in the Changelog frame of each page it touches, which carries that component's own version. An entry has a date, time (with its time zone), author, type (Added / Changed / Fixed / Deprecated / Removed / Shipped), version and two or three short bullets. The author is the design owner's handle, as on the existing entries, never an agent's name.
- **Every entry title links** to the page, frame or component that changed, and names what changed or shipped: "Sidebar, with Sheet for the mobile drawer", never "Shipped to the repo" or a bare version or pull request title.
- **Code ships are logged too.** Every pull request merged into the Wright repo is linked on the kit entry it matches and on the component page's entry. A ship with no kit change of its own gets its own entry with the type **Shipped** (purple). **Added** is for new design in Figma. The repo's `CHANGELOG.md` gets its line in the same pull request.
- **Pull requests go in the entry's own row, not in the bullets.** Turn on Pull request on the .Changelog entry (Second, Third and Fourth for more), type "PR #n" and link that text to the pull request. Only pull request links are underlined. Status sets the icon: **Open** is green, **Merged** is purple, **Closed** without merging is red. When a pull request merges, switch it to Merged on every entry that shows it.
- **Bump the version on every change:** patch = a fix, or a foundation addition on its own (token, style, icon); minor = a new component, variant or property; major = a structural change to an existing component.
- **The kit changelog is grouped by release**, newest first, with one frame per minor version ("Release 26 · v0.26").
  - Versions read v0.<release>.<fix>, so release 10 comes after 9; it isn't 0.1.
  - A fix goes at the top of the current release's frame; update the count and version span in its header. A new minor version gets a new frame at the top.
  - Every header is an instance of **.Release header**: edit its six text properties (Version, Release, Summary, Date, Updates, Versions). Status is Latest on the newest release only; switch the one below to Earlier. A release with one version shows just that version, never "v0.9.0 to v0.9.0".
  - Only kit versions go here. Component versions stay on their own pages.
- **Structural changes are soft-deprecated:** ship the new component beside the old one, set the old cover to Deprecated, hide the old one with a "." prefix, delete it after 3 months and log the removal.
- Agents never publish the library. Ask the design owner to publish.
- Every publish request comes with a ready-to-paste **description of changes** for Figma's publish dialog, every time: plain text, the kit version first (the span when several versions wait, e.g. `v0.24.0–v0.24.2`), then one short line per change since the last publish. Put it in the message that asks for the publish, and on any review item that tracks it. For example:

  ```
  v0.24.2
  Renamed border-inverse-transparent to border-inverse-translucent
  Dev Mode now shows the CSS variable for 23 colour tokens
  ```

**Where things are in the kit** (node ids, checked 23 Dec 2026)

| What | Node |
|---|---|
| ❖ Changelog page · its release frames · "How we ship changes" | `35:2` · `94:17` · `2094:13719` |
| ❖ Doc kit page · .Changelog entry · .Pull request · .Release header | `64:2` · `64:127` · `2939:2786` · `2255:1157` |
| ❖ BASE COMPONENTS page · its cards grid | `35:12` · `181:105` |
| ❖ SHARED ASSETS page | `724:2512` |
| Buttons grid, the model for variant grids and descriptions | `69:162` |
