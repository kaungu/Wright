# Wright website

The Wright design system site: foundations, principles and a page for every component. Each component page explains **why** and **when** before **how**: principles, anatomy, usage, variants, sizes and states, live Do and Don't examples, behaviour, content and accessibility, then installation, examples and the API.

Layout follows [AlignUI](https://www.alignui.com/docs/v1.2/ui/button) (sidebar, boxed reading column, "On this page", previous and next); page depth follows [Uber Base](https://base.uber.com/6d2425e9f/p/756216-button).

## How it works

- **Next.js 16 (App Router) + MDX**, exported as a static site (`out/`).
- **Real components.** `scripts/sync-registry.mjs` copies every registry item into `.wright/` at the path `npx shadcn add` would use (`components/ui`, `lib`, `hooks`) and writes the items' CSS to `.wright/registry.css`. Pages import `@/components/ui/button` exactly as a project does, so the site shows what installs. `.wright/` is regenerated before every `dev`, `build` and `typecheck` and isn't committed.
- **Wright styles.** `globals.css` imports Tailwind, `shadcn/tailwind.css`, the tokens and theme from `packages/tokens`, and the registry CSS. Host Grotesk and Geist Mono load at view time.
- **Pages** live in `src/app/(docs)/**/page.mdx`. Live examples are files in `src/demos/<component>/`, shown with `<Preview file="button/variants">`, which also reads the file for the Code tab.
- **Navigation** (sidebar, search, previous and next) comes from `src/lib/nav.ts`. A page marked `soon` shows in the sidebar until it's written.

## Doc blocks

Available in every MDX page without importing: `PageHeader`, `Preview`, `Principles`, `Anatomy` + `Pin`, `SpecTable` + `SpecRow`, `Guidelines` + `Do` / `Dont` / `Caution`, `Callout`, `Steps` + `Step`, `InstallCommand`, `CodeBlock`, `PropsTable`, `Related`, `Kbd`.

## Run it

```bash
pnpm install
pnpm docs        # http://localhost:3000
pnpm docs:build  # static site in apps/docs/out
```

## Hosting

`vercel.json` builds it on Vercel with the project's Root Directory set to `apps/docs`. It serves `out` as plain static files (`framework: null`): with the Next.js framework preset, Vercel looks for Next's build manifest in the output directory and fails on a static export. Renovate's dependency branches (`renovate/**`) aren't deployed, to save deployment storage; CI still builds the site for them.
