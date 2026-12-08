# Changelog

Every change that ships to this repo is listed here, newest first, with a link to its pull request. When a change comes from the Figma kit, the entry names the kit version, and the kit's ❖ Changelog links back to the pull request.

Nothing is published to npm yet, so everything sits under **Unreleased** until the v1.0 launch.

## Unreleased

### 9 Dec 2026

- **Avatar, Badge, Breadcrumb, Separator and Button Group.** Five more Figma components install with `npx shadcn add kaungu/Wright/<name>`. Avatar comes at the kit's four sizes (28 to 56) with a status badge coloured by Intent and a group with a count chip. Badge has subtle, solid and outline variants in four sizes, coloured by `data-intent`, with a status dot. Breadcrumb uses Label/Small text. Separator is shadcn's, unchanged. Button Group keeps each end's Button radius and merges borders. Each has Storybook stories and was checked against Figma automatically (about 1,250 checks, 0 mismatches). Storybook now resolves `@/components/ui/*` imports between registry items and has the `data-*` variants from `shadcn/tailwind.css`. ([#13](https://github.com/kaungu/Wright/pull/13))
- **Tooltip offset.** The tooltip sits 4px from its trigger, and that gap is the `spacing-xs` token (Ryan, 9 Dec). Code already used `sideOffset={4}`; the source and docs now name the token. Matches Figma kit v0.18.2, which builds the gap into Tooltip.Popup. ([#12](https://github.com/kaungu/Wright/pull/12))

### 8 Dec 2026

- **Label/X Small at 500.** Every label is now one weight: `text-label-xs` drops from 550 to 500, like the other Label sizes (Ryan, 8 Dec). Changes the X Small Button, Tooltip and Kbd text. Re-exported from Figma kit v0.18.1. ([#11](https://github.com/kaungu/Wright/pull/11))
- **Alert.** `npx shadcn add kaungu/Wright/alert` installs the Figma Alert: outline (default) and subtle variants, coloured by `data-intent` (neutral, brand, success, warning, danger), with an optional icon and description. shadcn's `variant="destructive"` still works as outline + Danger. Storybook story included. ([#10](https://github.com/kaungu/Wright/pull/10))
- **Install scripts.** pnpm may now run esbuild's install script (`onlyBuiltDependencies` in `pnpm-workspace.yaml`), which clears the "Ignored build scripts: esbuild" warning in installs and Vercel builds. Storybook also builds on Vercel with Root Directory `apps/storybook` (its own `vercel.json`), not only from the repo root. ([#9](https://github.com/kaungu/Wright/pull/9))
- **Storybook.** `apps/storybook` is an internal review Storybook: Button, Spinner, Tooltip and Kbd in every variant, size and state (hover, pressed and focus forced, so they show at once), light, dark or both, all six brand colours, live controls and a link to each Figma node. It renders the registry's own files with the CSS `npx shadcn add` installs. Every pull request gets a Vercel preview link to review before merging. Not the public docs site. ([#8](https://github.com/kaungu/Wright/pull/8))
- **Kbd and Tooltip.** `npx shadcn add kaungu/Wright/tooltip kaungu/Wright/kbd` installs shadcn's Base UI Tooltip and Kbd with Wright's text style and tokens. A Kbd or KbdGroup after the label is the tooltip's keyboard shortcut, Figma's new Shortcut property. Matches Figma kit v0.18.0. ([#7](https://github.com/kaungu/Wright/pull/7))
- **Spinner.** `npx shadcn add kaungu/Wright/spinner` installs the Figma Spinner: lucide loader-circle, muted on its own. Inside a Wright Button it takes the label colour and the button's icon size (12, 16, 20, 24), which completes the Button's loading state. Matches Figma kit v0.17.0. ([#6](https://github.com/kaungu/Wright/pull/6))
- **Button follow-up.** Every variant gets an error state: with `aria-invalid`, a 3px red ring (`border-negative-focus-ring`) sits over the rest look. Link buttons underline on hover, 4px below the text. Brand focus now reads its rim blur from the `bevel-rim-blur` token through `shadow-bevel-brand`. Matches Figma kit v0.17.0. ([#5](https://github.com/kaungu/Wright/pull/5))
- **Button.** `npx shadcn add kaungu/Wright/button` installs the Figma Button: 7 variants, 5 sizes, rectangle and pill shapes, icon sizes, and the brand colour modes. Also adds the `utils` item (`cn()` that knows Wright's text styles) and the Bevel and Skeuo shadow tokens. Matches Figma kit v0.16.1. ([#4](https://github.com/kaungu/Wright/pull/4))

### 7 Dec 2026

- **Tokens.** `packages/tokens` is exported from the Figma kit: 553 tokens and 40 text styles, light and dark, as CSS variables and a Tailwind v4 theme. `npx shadcn add kaungu/Wright/theme` installs them. Matches Figma kit v0.16.1. ([#3](https://github.com/kaungu/Wright/pull/3))
- **Monorepo.** The repo is now a pnpm workspace: `registry/` (base, wright, ai), `packages/tokens`, `packages/ai-rules`, `apps/docs` (on hold) and a root `registry.json`, so components install straight from GitHub. Adds the Code of Conduct and contributing guide. ([#2](https://github.com/kaungu/Wright/pull/2))
- **AI rules.** `ai/rules/tokens.md`: sizes and spacing use multiples of 4, with the listed exceptions; radius stays on the shadcn scale for now. Matches Figma kit v0.15.4. ([#1](https://github.com/kaungu/Wright/pull/1))
