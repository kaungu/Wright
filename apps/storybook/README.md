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

The Vercel project builds Storybook for every pull request and comments the preview link on it. Review the component there before merging. The build settings live in the repo, so the dashboard needs none, whichever Root Directory the project uses:

- Root Directory `./`: the root [`vercel.json`](../../vercel.json) runs `pnpm storybook:build` and serves `apps/storybook/storybook-static`.
- Root Directory `apps/storybook`: [`vercel.json`](vercel.json) in this folder runs `pnpm build` and serves `storybook-static`.

Renovate's dependency branches (`renovate/**`) get no preview, set by `git.deploymentEnabled` in the same files. Every deployment is kept for a while and counts towards Vercel's 10 GB storage limit, and CI and Chromatic already check those pull requests. To look at one before merging, run `pnpm storybook` on its branch.

## Visual tests (Chromatic)

[Chromatic](https://www.chromatic.com) takes a screenshot of every story, once in light and once in dark, and compares it with the approved baseline. It catches changes nobody looked for: a token edit that shifts every button, or a fix in one component that moves another.

- **When it runs:** on every push that touches `registry/`, `registry.json`, `packages/tokens/`, `apps/storybook/` or the lockfile ([`.github/workflows/chromatic.yml`](../../.github/workflows/chromatic.yml)).
- **On a pull request:** the **UI Tests** check lists the stories whose picture changed. Open it to see each one before and after, then **Accept** or **Deny** in Chromatic. The check turns green once every change is accepted.
- **Baselines:** accepted pictures become the new baseline for that branch; after a merge they're the baseline on `main`. Merges to `main` are accepted automatically.
- **TurboSnap** only snapshots the stories a change can reach (it follows the imports from the files the commit changed), which keeps the run inside Chromatic's free plan. Tokens, `.storybook/` and the lockfile reach every story, so changing them snapshots everything. One thing it can't follow: a registry item's `css` in `registry.json` (Button, Featured icon, Input OTP, Switch). After changing only that, run the workflow by hand from the Actions tab with **Snapshot every story** ticked.
- **Modes:** light and dark are set in [`.storybook/preview.tsx`](.storybook/preview.tsx) (`parameters.chromatic.modes`). Brand colours are covered by the stories that show them.
- **Setup:** the workflow reads the project token from the `CHROMATIC_PROJECT_TOKEN` repository secret. Runs from forks skip it, because forks can't read secrets.

To check a story locally without Chromatic, run `pnpm storybook` and switch the Theme toolbar between Light and Dark.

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
