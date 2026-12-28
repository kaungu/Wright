# Figma scripts

Snippets an agent pastes into a Figma plugin-API call (the Figma connector's `use_figma`) when it edits the Wright kit. They are not modules and are not linted.

- `doc-page-builder.js` clones the doc-kit chrome from the Dialogs page so a new page gets the standard ten frames (Cover, Changelog, Components, Overview, Configuration, Color, Structure, Accessibility, Guidelines, Explorations) and its parts: sections, spec tables, stages, light/dark and do/don't pairs, code blocks, anatomy markers and changelog entries. It also carries `gridKit`, the Buttons-style labelled variant grid in the dashed purple component frame.
- `relabel-variant-grid.js` relabels and frames an existing component set the same way.
- `refresh-instance-text.js` refreshes text inside component instances after a font or a text style changes, because Figma keeps the old drawing and width until the text is touched. Content and overrides stay the same.

See `ai/rules/figma.md` for the page and grid rules these scripts follow, and `ai/rules/figma-plugin-api.md` for what to watch for when writing new ones.
