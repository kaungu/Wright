# Maintaining the Wright repo

These notes are for work on the Wright repo itself. The root `CLAUDE.md` and `AGENTS.md` are the rules Wright gives to the projects that use it, so keep repo-maintenance notes here, not there.

- The repo uses pnpm (Node 20+). Check `registry.json` with `pnpm registry:build` after changing it.
- Folder layout and status: see the README's repo layout table. Each folder's README says what belongs in it.
- npm packages use the `@wright-ui` scope and stay `"private": true` until launch. The shadcn install name is `@wright`.
- Keep the GitHub About description and topics current: when Wright's scope changes, update them (`gh api -X PATCH repos/kaungu/Wright -f description=...`, `gh api -X PUT repos/kaungu/Wright/topics`) and say so in the pull request.
- Pull requests: assign `kaungu`, use sentence-case labels, and leave out any "Generated with" line.
- Tokens: `packages/tokens` is generated from Figma. Never hand-edit `tokens.json`, `tokens.css`, `theme.css`, `REPORT.md` or the `theme` item in `registry.json`; re-export and rebuild as the package README says.
