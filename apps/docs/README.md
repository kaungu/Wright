# Wright website

The Wright design system site: a landing page, a roadmap, and the docs, which cover the foundations, the principles and every component. Each component page explains **why** and **when** before **how**: principles, anatomy, usage, variants, sizes and states, live Do and Don't examples, behaviour, content and accessibility, then installation, examples and the API.

Layout follows [AlignUI](https://www.alignui.com/docs/v1.2/ui/button) (one box in the middle of the screen, the same top navigation on every page, sidebar, "On this page", previous and next), with rulers down both edges like [ryan.ke](https://ryan.ke). Page depth follows [Uber Base](https://base.uber.com/6d2425e9f/p/756216-button).

## How it works

- **Next.js 16 (App Router) + MDX**, exported as a static site (`out/`).
- **Real components.** `scripts/sync-registry.mjs` copies every registry item into `.wright/` at the path `npx shadcn add` would use (`components/ui`, `lib`, `hooks`) and writes the items' CSS to `.wright/registry.css`. Pages import `@/components/ui/button` exactly as a project does, so the site shows what installs. `.wright/` is regenerated before every `dev`, `build` and `typecheck` and isn't committed.
- **Wright styles.** `globals.css` imports Tailwind, `shadcn/tailwind.css`, the tokens and theme from `packages/tokens`, and the registry CSS. Satoshi and Geist Mono load at view time.
- **One shell.** `components/site/site-shell.tsx` holds the column between the two rails, the rulers at the window's edges, the top navigation and the footer. `(site)` pages (the landing page and the roadmap) and `(docs)` pages both use it; the docs layout adds the sidebar and "On this page". The docs keep a narrower column than the other pages.
- **Landing page.** `src/app/(site)/page.tsx` puts together the sections in `components/landing/`. The number of components and variables, the sync date and the setup prompts are read from `registry.json`, the tokens and the root README at build time (`lib/site.ts`), so they can't go out of date.
- **The site's own look.** Raised surfaces, lines with handles, the coloured cards and the night in the footer live in `src/app/site.css` (`site-*` classes). They're for this site only and are not part of the kit or the registry. Everything inside them is a real Wright component.
- **Movement.** `lib/motion.tsx` holds the curves, distances and springs, and the helpers the drawings use. It uses the `motion` package, plays once when a part comes into view, and follows reduced motion.
- **Roadmap.** Add, move or remove a card in `src/lib/roadmap.ts`.
- **Docs pages** live in `src/app/(docs)/**/page.mdx`. Live examples are files in `src/demos/<component>/`, shown with `<Preview file="button/variants">`, which also reads the file for the Code tab.
- **Navigation** (sidebar, search, previous and next) comes from `src/lib/nav.ts`. A page marked `soon` shows in the sidebar until it's written.

## Doc blocks

Available in every MDX page without importing: `PageHeader`, `Preview`, `Principles`, `Anatomy` + `Pin`, `SpecTable` + `SpecRow`, `Guidelines` + `Do` / `Dont` / `Caution`, `Callout`, `Steps` + `Step`, `InstallCommand`, `CodeBlock`, `PropsTable`, `Related`, `Kbd`.

## Run it

```bash
pnpm install
pnpm run docs    # http://localhost:3000, reloads as you edit (`pnpm docs` alone is a pnpm command)
pnpm docs:build  # static site in apps/docs/out
```

## Hosting

`vercel.json` builds it on Vercel with the project's Root Directory set to `apps/docs`. It serves `out` as plain static files (`framework: null`): with the Next.js framework preset, Vercel looks for Next's build manifest in the output directory and fails on a static export.
