# Maintaining the Wright repo

These notes are for work on the Wright repo itself. The root `CLAUDE.md` and `AGENTS.md` are the rules Wright gives to the projects that use it, so keep repo-maintenance notes here, not there.

- The repo uses pnpm (Node 20+). Check `registry.json` with `pnpm registry:build` after changing it.
- CI (`.github/workflows/ci.yml`) runs on every pull request: `pnpm lint`, `pnpm typecheck`, `pnpm registry:build` + `pnpm registry:check`, `pnpm tokens:check`, and the Storybook and website builds. Run the same before pushing. `registry:check` wants every UI item to have `apps/storybook/stories/<name>.stories.tsx` and every import listed in `dependencies` or `registryDependencies`. Untouched upstream copies in `registry/base` carry a "Not installable." header so the check skips them.
- Folder layout and status: see the README's repo layout table. Each folder's README says what belongs in it.
- npm packages use the `@wright-ui` scope and stay `"private": true` until launch. The shadcn install name is `@wright`.
- Keep the GitHub About description and topics current: when Wright's scope changes, update them (`gh api -X PATCH repos/kaungu/Wright -f description=...`, `gh api -X PUT repos/kaungu/Wright/topics`) and say so in the pull request.
- Pull requests: assign `kaungu`, use sentence-case labels, and leave out any "Generated with" line.
- Changelog (Ryan, 8 Dec 2026): every change that ships gets an entry in `CHANGELOG.md` with a link to its pull request, in the same pull request. When the change matches the Figma kit, also log it on the kit's ❖ Changelog (and the component page's Changelog) with the pull request link.
- Tokens: `packages/tokens` is generated from Figma. Never hand-edit `tokens.json`, `tokens.css`, `theme.css`, `REPORT.md` or the `theme` item in `registry.json`; re-export and rebuild as the package README says.
- Storybook (`apps/storybook`): every new or changed registry item gets stories in the same pull request (Playground, a States grid like the Figma page, sizes and brand colours where it has them, the Figma node in `parameters.design`). Ryan reviews the pull request's Vercel preview link, not the code. Chromatic visual tests run on every push (light and dark); Ryan accepts visual changes in Chromatic, so say in the pull request which stories should change. See `apps/storybook/README.md`.
- shadcn upstream (`.github/workflows/shadcn-upstream.yml`, `scripts/shadcn-upstream.mjs`): every file copied from shadcn keeps a `// Source: shadcn-ui/ui@<commit> apps/v4/...` header naming the upstream files (and "vega style" / `style-vega.css` when the classes are written in). The weekly check reads those headers, so keep them accurate, and update the commit when you port an upstream change.
