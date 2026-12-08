# Storybook (internal review)

Every Wright registry component on its own page: every variant, size and state, in light and dark and every brand colour, with live controls and a link to its Figma node. It renders the registry's own files with the same CSS `npx shadcn add` installs, so what you see here is what a project gets.

It's a review tool, not the public docs site (that's [`apps/docs`](../docs), on hold until it's designed).

## Run it

```bash
pnpm install
pnpm storybook          # http://localhost:6006
pnpm storybook:build    # static build in apps/storybook/storybook-static
```

## Preview links on pull requests

The Vercel project builds Storybook from the repo root for every pull request and comments the preview link on it. Review the component there before merging. Its settings are in the root [`vercel.json`](../../vercel.json) (install with pnpm, build `pnpm storybook:build`, output `apps/storybook/storybook-static`), so the project's Root Directory stays `./` and the dashboard needs no build settings.

## How it's wired

| Piece | Where |
|---|---|
| Tokens | `packages/tokens/tokens.css` and `theme.css`, imported in [`.storybook/wright.css`](.storybook/wright.css) |
| Registry CSS (the `button-*` utilities and anything else an item adds) | Generated from the root `registry.json` by [`scripts/registry-css.mjs`](scripts/registry-css.mjs) before every run. Not committed |
| Components | Imported straight from `registry/wright/` (`@/` points there, as `@/lib/utils` does in a project) |
| Light / dark and brand colour | Toolbar switches. They set the `dark` class and `data-brand` on the story's wrapper, like a project does |
| Hover, pressed and focus | Forced with [storybook-addon-pseudo-states](https://github.com/chromaui/storybook-addon-pseudo-states), so the state grids show every state at once |
| Figma link | The **Design** panel and the "Open in Figma" link on each Docs page |
| Font | Satoshi Variable loads from Fontshare at view time ([`preview-head.html`](.storybook/preview-head.html)); the font isn't stored in the repo |

## Adding a component

Add `stories/<item>.stories.tsx` in the same pull request as the registry item:

- a **Playground** story with controls for the props a designer changes,
- a **States** grid (variant × state) laid out like the Figma page, with `parameters.pseudo` to force hover, pressed and focus,
- sizes, shapes and brand colours where the component has them,
- `parameters.design` with the Figma node (`figmaUrl("<node id>")`).

Use the `Grid` helper in [`stories/grid.tsx`](stories/grid.tsx) so every grid is labelled the same way.
