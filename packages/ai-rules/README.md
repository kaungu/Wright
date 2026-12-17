# Wright AI rules (`@wright-ui/ai-rules`)

Wright's rules for AI coding agents, so Claude Code, Codex, Cursor and Copilot build UI on Wright: its components, tokens and text styles, never hand-rolled styling. Installing the package instead of copying the files means rule updates arrive with each release.

It ships [`AGENTS.md`](https://github.com/kaungu/Wright/blob/main/AGENTS.md) and the detailed rules in [`ai/rules/`](https://github.com/kaungu/Wright/tree/main/ai/rules) (tokens, typography, components, Figma, QA). Both live at the root of the Wright repo; this package copies them in when it's published.

## Install

```bash
npm install --save-dev @wright-ui/ai-rules
```

## Point your agent at it

**Claude Code**: add one line to the project's `CLAUDE.md`, which imports the rules (and the files they link to):

```md
@node_modules/@wright-ui/ai-rules/AGENTS.md
```

**Codex, Cursor, Copilot and other tools that read `AGENTS.md`**: add a line to the project's own `AGENTS.md` (or `.cursor/rules`, `.github/copilot-instructions.md`):

```md
Follow the Wright design system rules in node_modules/@wright-ui/ai-rules/AGENTS.md and the files it links to in node_modules/@wright-ui/ai-rules/ai/rules/.
```

Keep project-specific rules (product conventions, file layout) in the project's own files. If one conflicts with Wright, flag it to the design owner rather than picking one.

## Versions

Versions follow the rules, not the components: a minor release adds or changes a rule, a patch fixes wording. Wright stays 0.x until v1.0. Each release is listed in this package's `CHANGELOG.md`.
