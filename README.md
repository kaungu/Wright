<div align="center">

<img src=".github/assets/wright-hero-light.png#gh-light-mode-only" width="168" alt="Wright">
<img src=".github/assets/wright-hero-dark.png#gh-dark-mode-only" width="200" alt="Wright">

The Wright design system, from Figma to code: tokens, Base UI components and agent rules on shadcn/ui.<br>
[`AGENTS.md`](AGENTS.md) so Claude Code, Codex, Cursor and Copilot build on-system, not off-brand.

[![@wright-ui/tokens](https://img.shields.io/npm/v/@wright-ui/tokens?label=%40wright-ui%2Ftokens&color=8b5cf6)](https://www.npmjs.com/package/@wright-ui/tokens)&nbsp;
[![@wright-ui/ai-rules](https://img.shields.io/npm/v/@wright-ui/ai-rules?label=%40wright-ui%2Fai-rules&color=225cf4)](https://www.npmjs.com/package/@wright-ui/ai-rules)&nbsp;
[![CI](https://img.shields.io/github/actions/workflow/status/kaungu/Wright/ci.yml?branch=main&label=CI)](https://github.com/kaungu/Wright/actions/workflows/ci.yml)&nbsp;
[![visual testing](https://img.shields.io/badge/visual%20testing-chromatic-FC521F?logo=chromatic&logoColor=white)](https://github.com/kaungu/Wright/actions/workflows/chromatic.yml)&nbsp;
[![licence](https://img.shields.io/badge/licence-MIT-yellow)](LICENSE)

**[Docs](https://docs-alpha-bay.vercel.app)** · [Install](https://docs-alpha-bay.vercel.app/get-started/installation) · [Changelog](CHANGELOG.md) · [Contributing](CONTRIBUTING.md)

</div>

---

> [!WARNING]
> **Alpha: Wright isn't finished yet.** The Figma kit and the code are still being built. Some components and sections need fine-tuning, a few parts are missing, and names, tokens and styles can change between 0.x releases. Try it and [tell us what's off](https://github.com/kaungu/Wright/issues), but wait for v1.0 before you rely on it in a live product. The [roadmap](#roadmap) shows what's left.

## Table of contents

- [Introduction](#introduction)
- [Using Wright](#using-wright)
  - [With AI](#with-ai)
  - [By hand](#by-hand)
- [What's inside](#whats-inside)
- [How it's built](#how-its-built)
- [Roadmap](#roadmap)
- [Working on the repo](#working-on-the-repo)
- [Contributing](#contributing)
- [Licence](#licence)

## Introduction

Wright is an open-source design system: a Figma kit and the code that matches it. Designers and developers work with the same components, colours and text styles, under the same names, so what gets designed is what gets built.

It has three parts:

- **A Figma kit.** Components, variables and text styles, in light and dark. You can look around the [Wright UI Kit](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/%E2%9D%96-Wright-UI-Kit-%E2%80%94-Alpha) in Figma.
- **The code.** The same components in React, on [shadcn/ui](https://ui.shadcn.com) and [Base UI](https://base-ui.com). They're copied into your project, so the code is yours to edit.
- **Rules for AI tools.** Instructions that teach Claude Code, Codex, Cursor, Copilot and others to build with Wright instead of making up their own styling.

**Why it exists.** A design system often lives in two places, a Figma library and a code library, and they slowly drift apart. AI tools add to that when they guess at colours and spacing. Wright keeps design, code and AI on one source of truth, the Figma kit.

## Using Wright

The quickest way is to let your AI tool set it up. You can also do it [by hand](#by-hand).

### With AI

1. Open your project in your AI tool.
2. Open the prompt for that tool below, copy it with the button in its top right corner, and paste it in.

The prompt adds the theme, the fonts, a first component and Wright's rules, then asks what you want to build. You don't need to know about `CLAUDE.md` or `AGENTS.md`: it creates the right file for your tool.

<details open>
<summary><b>Claude Code</b></summary>

```text
Set up Wright in this project. Wright is an open-source design system: React components on shadcn/ui and Base UI, design tokens, and rules for AI tools. Repo: https://github.com/kaungu/Wright. It's in alpha, so tell me if something doesn't work instead of working around it quietly.

Use this project's package manager. Ask me before you overwrite a file or styles that already exist.

1. Check the project. Wright needs React 19 and Tailwind CSS 4. If either is missing, stop and tell me my options. If the folder is empty, offer to create a new app first.
2. If there is no components.json, set up shadcn/ui with Base UI: npx shadcn@latest init --base base --preset vega
3. Add the Wright theme: npx shadcn@latest add kaungu/Wright/theme --yes
   It replaces the colour, type, radius and shadow variables in the global CSS, in light and dark. If this project already has its own theme, ask me before you run it.
4. Load the fonts: Satoshi (https://www.fontshare.com/fonts/satoshi) for text and Geist Mono for numbers and code. Point the CSS variables --font-satoshi and --font-geist-mono at them. Use font-display: swap, so text shows in the system font while they load. If you can't download Satoshi, ask me to and leave --font-satoshi unset; text uses the system font until then.
5. Install the Wright rules: npm install --save-dev @wright-ui/ai-rules
   Then add this line to CLAUDE.md in the project root (create the file if it doesn't exist):
   @node_modules/@wright-ui/ai-rules/AGENTS.md
   If the project already has an AGENTS.md but no CLAUDE.md, also add the line @AGENTS.md, so you keep reading both.
6. Add the Button: npx shadcn@latest add kaungu/Wright/button --yes --overwrite
   This also replaces lib/utils.ts with Wright's version. If I already have my own button or changes in lib/utils.ts, ask me first.
   Show me one brand button in light and one in dark, so I can see that it works.
7. Run the project's type check and build, and fix anything the setup broke.

From now on, whenever you build UI here:
- Use a Wright component if there is one. "npx shadcn@latest list kaungu/Wright" lists them all; add one with "npx shadcn@latest add kaungu/Wright/<name>".
- Use Wright's tokens and text styles, never your own colours, sizes or fonts.
- If Wright doesn't have what you need, tell me before you build something else.

When you're done, tell me in plain words what you changed, then ask me what to build first.
```

</details>

<details>
<summary><b>Codex</b></summary>

```text
Set up Wright in this project. Wright is an open-source design system: React components on shadcn/ui and Base UI, design tokens, and rules for AI tools. Repo: https://github.com/kaungu/Wright. It's in alpha, so tell me if something doesn't work instead of working around it quietly.

Use this project's package manager. Ask me before you overwrite a file or styles that already exist.

1. Check the project. Wright needs React 19 and Tailwind CSS 4. If either is missing, stop and tell me my options. If the folder is empty, offer to create a new app first.
2. If there is no components.json, set up shadcn/ui with Base UI: npx shadcn@latest init --base base --preset vega
3. Add the Wright theme: npx shadcn@latest add kaungu/Wright/theme --yes
   It replaces the colour, type, radius and shadow variables in the global CSS, in light and dark. If this project already has its own theme, ask me before you run it.
4. Load the fonts: Satoshi (https://www.fontshare.com/fonts/satoshi) for text and Geist Mono for numbers and code. Point the CSS variables --font-satoshi and --font-geist-mono at them. Use font-display: swap, so text shows in the system font while they load. If you can't download Satoshi, ask me to and leave --font-satoshi unset; text uses the system font until then.
5. Install the Wright rules: npm install --save-dev @wright-ui/ai-rules
   Then add this to AGENTS.md in the project root (create the file if it doesn't exist):
   ## Wright design system
   Before you write or change any UI, read node_modules/@wright-ui/ai-rules/AGENTS.md and follow it. The detailed rules it links to are in node_modules/@wright-ui/ai-rules/ai/rules/.
6. Add the Button: npx shadcn@latest add kaungu/Wright/button --yes --overwrite
   This also replaces lib/utils.ts with Wright's version. If I already have my own button or changes in lib/utils.ts, ask me first.
   Show me one brand button in light and one in dark, so I can see that it works.
7. Run the project's type check and build, and fix anything the setup broke.

From now on, whenever you build UI here:
- Use a Wright component if there is one. "npx shadcn@latest list kaungu/Wright" lists them all; add one with "npx shadcn@latest add kaungu/Wright/<name>".
- Use Wright's tokens and text styles, never your own colours, sizes or fonts.
- If Wright doesn't have what you need, tell me before you build something else.

When you're done, tell me in plain words what you changed, then ask me what to build first.
```

</details>

<details>
<summary><b>Cursor (now Grok Build)</b></summary>

```text
Set up Wright in this project. Wright is an open-source design system: React components on shadcn/ui and Base UI, design tokens, and rules for AI tools. Repo: https://github.com/kaungu/Wright. It's in alpha, so tell me if something doesn't work instead of working around it quietly.

Use this project's package manager. Ask me before you overwrite a file or styles that already exist.

1. Check the project. Wright needs React 19 and Tailwind CSS 4. If either is missing, stop and tell me my options. If the folder is empty, offer to create a new app first.
2. If there is no components.json, set up shadcn/ui with Base UI: npx shadcn@latest init --base base --preset vega
3. Add the Wright theme: npx shadcn@latest add kaungu/Wright/theme --yes
   It replaces the colour, type, radius and shadow variables in the global CSS, in light and dark. If this project already has its own theme, ask me before you run it.
4. Load the fonts: Satoshi (https://www.fontshare.com/fonts/satoshi) for text and Geist Mono for numbers and code. Point the CSS variables --font-satoshi and --font-geist-mono at them. Use font-display: swap, so text shows in the system font while they load. If you can't download Satoshi, ask me to and leave --font-satoshi unset; text uses the system font until then.
5. Install the Wright rules: npm install --save-dev @wright-ui/ai-rules
   Then create .cursor/rules/wright.mdc with this content:
   ---
   description: Wright design system
   alwaysApply: true
   ---
   ## Wright design system
   Before you write or change any UI, read node_modules/@wright-ui/ai-rules/AGENTS.md and follow it. The detailed rules it links to are in node_modules/@wright-ui/ai-rules/ai/rules/.
6. Add the Button: npx shadcn@latest add kaungu/Wright/button --yes --overwrite
   This also replaces lib/utils.ts with Wright's version. If I already have my own button or changes in lib/utils.ts, ask me first.
   Show me one brand button in light and one in dark, so I can see that it works.
7. Run the project's type check and build, and fix anything the setup broke.

From now on, whenever you build UI here:
- Use a Wright component if there is one. "npx shadcn@latest list kaungu/Wright" lists them all; add one with "npx shadcn@latest add kaungu/Wright/<name>".
- Use Wright's tokens and text styles, never your own colours, sizes or fonts.
- If Wright doesn't have what you need, tell me before you build something else.

When you're done, tell me in plain words what you changed, then ask me what to build first.
```

</details>

<details>
<summary><b>GitHub Copilot</b></summary>

```text
Set up Wright in this project. Wright is an open-source design system: React components on shadcn/ui and Base UI, design tokens, and rules for AI tools. Repo: https://github.com/kaungu/Wright. It's in alpha, so tell me if something doesn't work instead of working around it quietly.

Use this project's package manager. Ask me before you overwrite a file or styles that already exist.

1. Check the project. Wright needs React 19 and Tailwind CSS 4. If either is missing, stop and tell me my options. If the folder is empty, offer to create a new app first.
2. If there is no components.json, set up shadcn/ui with Base UI: npx shadcn@latest init --base base --preset vega
3. Add the Wright theme: npx shadcn@latest add kaungu/Wright/theme --yes
   It replaces the colour, type, radius and shadow variables in the global CSS, in light and dark. If this project already has its own theme, ask me before you run it.
4. Load the fonts: Satoshi (https://www.fontshare.com/fonts/satoshi) for text and Geist Mono for numbers and code. Point the CSS variables --font-satoshi and --font-geist-mono at them. Use font-display: swap, so text shows in the system font while they load. If you can't download Satoshi, ask me to and leave --font-satoshi unset; text uses the system font until then.
5. Install the Wright rules: npm install --save-dev @wright-ui/ai-rules
   Then add this to .github/copilot-instructions.md (create the file if it doesn't exist):
   ## Wright design system
   Before you write or change any UI, read node_modules/@wright-ui/ai-rules/AGENTS.md and follow it. The detailed rules it links to are in node_modules/@wright-ui/ai-rules/ai/rules/.
6. Add the Button: npx shadcn@latest add kaungu/Wright/button --yes --overwrite
   This also replaces lib/utils.ts with Wright's version. If I already have my own button or changes in lib/utils.ts, ask me first.
   Show me one brand button in light and one in dark, so I can see that it works.
7. Run the project's type check and build, and fix anything the setup broke.

From now on, whenever you build UI here:
- Use a Wright component if there is one. "npx shadcn@latest list kaungu/Wright" lists them all; add one with "npx shadcn@latest add kaungu/Wright/<name>".
- Use Wright's tokens and text styles, never your own colours, sizes or fonts.
- If Wright doesn't have what you need, tell me before you build something else.

When you're done, tell me in plain words what you changed, then ask me what to build first.
```

</details>

<details>
<summary><b>Any other AI tool</b></summary>

```text
Set up Wright in this project. Wright is an open-source design system: React components on shadcn/ui and Base UI, design tokens, and rules for AI tools. Repo: https://github.com/kaungu/Wright. It's in alpha, so tell me if something doesn't work instead of working around it quietly.

Use this project's package manager. Ask me before you overwrite a file or styles that already exist.

1. Check the project. Wright needs React 19 and Tailwind CSS 4. If either is missing, stop and tell me my options. If the folder is empty, offer to create a new app first.
2. If there is no components.json, set up shadcn/ui with Base UI: npx shadcn@latest init --base base --preset vega
3. Add the Wright theme: npx shadcn@latest add kaungu/Wright/theme --yes
   It replaces the colour, type, radius and shadow variables in the global CSS, in light and dark. If this project already has its own theme, ask me before you run it.
4. Load the fonts: Satoshi (https://www.fontshare.com/fonts/satoshi) for text and Geist Mono for numbers and code. Point the CSS variables --font-satoshi and --font-geist-mono at them. Use font-display: swap, so text shows in the system font while they load. If you can't download Satoshi, ask me to and leave --font-satoshi unset; text uses the system font until then.
5. Install the Wright rules: npm install --save-dev @wright-ui/ai-rules
   Then add this to the file you read for project instructions, such as AGENTS.md or GEMINI.md (create it if it doesn't exist):
   ## Wright design system
   Before you write or change any UI, read node_modules/@wright-ui/ai-rules/AGENTS.md and follow it. The detailed rules it links to are in node_modules/@wright-ui/ai-rules/ai/rules/.
6. Add the Button: npx shadcn@latest add kaungu/Wright/button --yes --overwrite
   This also replaces lib/utils.ts with Wright's version. If I already have my own button or changes in lib/utils.ts, ask me first.
   Show me one brand button in light and one in dark, so I can see that it works.
7. Run the project's type check and build, and fix anything the setup broke.

From now on, whenever you build UI here:
- Use a Wright component if there is one. "npx shadcn@latest list kaungu/Wright" lists them all; add one with "npx shadcn@latest add kaungu/Wright/<name>".
- Use Wright's tokens and text styles, never your own colours, sizes or fonts.
- If Wright doesn't have what you need, tell me before you build something else.

When you're done, tell me in plain words what you changed, then ask me what to build first.
```

</details>

Once it's set up, ask for what you want in plain words, such as "Build a settings page with a profile form and a save button."

### By hand

You need a project with React 19 and Tailwind CSS 4, set up for shadcn/ui.

**1. Add the theme.** This writes Wright's colours, spacing, radius, type and shadows into your global CSS, in light and dark:

```bash
npx shadcn@latest add kaungu/Wright/theme
```

<details>
<summary>Or install the tokens from npm</summary>

<br>

```bash
npm install @wright-ui/tokens
```

Then import them after Tailwind, in this order:

```css
@import "tailwindcss";
@import "@wright-ui/tokens/tokens.css";
@import "@wright-ui/tokens/theme.css";
```

</details>

**2. Add components** by name. Each one copies its source into your project, ready to edit, and the [docs](https://docs-alpha-bay.vercel.app) show how to use them:

```bash
npx shadcn@latest add kaungu/Wright/button
```

In a new project, say yes when the CLI asks to overwrite the CSS variables and `utils.ts`: Wright needs its own versions.

**3. Use the tokens.** Every token is a Tailwind class. Add `dark` to switch a page, or any section of it, to dark:

```html
<section class="dark rounded-xl border border-border bg-card p-6 text-card-foreground">
  <p class="text-label-sm text-content-brand">Wright</p>
  <p class="text-paragraph-md">Figma's variables, as Tailwind classes.</p>
</section>
```

**4. Add the AI rules**, if you use an AI tool:

```bash
npm install --save-dev @wright-ui/ai-rules
```

The [package README](packages/ai-rules) shows which file each tool reads. Fonts, brand colours and the other modes are on the [installation page](https://docs-alpha-bay.vercel.app/get-started/installation) and in the [tokens README](packages/tokens).

## What's inside

| Part | What it is |
|---|---|
| **Components** · [`registry/`](registry) | 91 components on Base UI, 21 of them for AI chats, installed with the shadcn CLI |
| **Tokens** · [`packages/tokens/`](packages/tokens) | The Figma variables as CSS variables and a Tailwind theme, light and dark |
| **AI rules** · [`AGENTS.md`](AGENTS.md), [`ai/rules/`](ai/rules) | What coding agents follow to build on-system UI |
| **Docs site** · [`apps/docs/`](apps/docs) | Foundations, principles and component pages, [live here](https://docs-alpha-bay.vercel.app). The AI elements and chat parts are in [`docs/components/`](docs/components) until their pages are up |
| **Storybook** · [`apps/storybook/`](apps/storybook) | Internal review of every variant and state, light and dark, with Chromatic visual tests on every pull request |

<details>
<summary><b>All 91 components</b></summary>

<br>

**Base components:** Accordion · Alert · Alert Dialog · Aspect Ratio · Attachment · Avatar · Badge · Banner · Breadcrumb · Bubble · Button · Button Group · Calendar · Card · Carousel · Chart · Checkbox · Code Block · Collapsible · Combobox · Command · Comment · Context Menu · Data Table · Date Picker · Dialog · Drawer · Dropdown Menu · Emoji Picker · Empty · Fancy Banner · Fancy Button · Featured Icon · Field · Hover Card · Input · Input Group · Input OTP · Item · Kbd · Label · Marker · Menubar · Message · Message Scroller · Native Select · Navigation Menu · Pagination · Popover · Progress · Questionnaire · Radio Group · Resizable · Scroll Area · Select · Separator · Sheet · Sidebar · Skeleton · Slider · Spinner · Switch · Table · Tabs · Textarea · Toast · Toggle · Toggle Group · Tooltip · Trace

**AI elements:** AI Message · Chain of Thought · Chat · Checkpoint · Confirmation · Context · File Tree · Inline Citation · Model Selector · Plan · Prompt Input · Queue · Reasoning · Sources · Stack Trace · Subagent · Suggestion · Task · Terminal · Test Results · Tool

</details>

## How it's built

Wright has three layers, each with its own reason to change.

| Layer | What it holds | Changes when |
|---|---|---|
| **Tokens** | Colour, spacing, radius, type, shadows and motion, exported from the Figma kit | The Figma variables change |
| **Base** | shadcn components on Base UI, kept close to upstream | shadcn ships an update |
| **Wright** | Wright variants (brand colours, Bevel and Skeuo shadows, Intent colours) and Wright-only components | Wright's design changes |

## Roadmap

- [x] **Rules:** `AGENTS.md` and `ai/rules/`
- [x] **Tokens:** Figma variables to CSS variables and a Tailwind theme
- [x] **Registry:** components installable with the shadcn CLI, with Storybook and Chromatic visual tests
- [x] **Automation:** CI, weekly shadcn upstream check, Renovate, Changesets releases, 0.1.0 on npm
- [x] **Docs site:** live at [docs-alpha-bay.vercel.app](https://docs-alpha-bay.vercel.app), plus a contributing guide
- [x] **Chat and AI elements:** all 21 AI elements and the base parts they are made of
- [ ] **Launch:** v1.0.0 on 11 January 2027

[docs/component-gap-audit.md](docs/component-gap-audit.md) compares what's in Figma, in shadcn, and in both.

## Working on the repo

Wright is one pnpm repo (Node 20 or later). Each folder's README says what belongs in it.

```bash
pnpm install
pnpm registry:build   # checks registry.json
pnpm lint             # also: typecheck, registry:check, tokens:check (CI runs all of them)
pnpm storybook        # the review Storybook on http://localhost:6006
pnpm docs             # the website on http://localhost:3000
```

npm packages use the `@wright-ui` scope (`@wright` on npm belongs to someone else), with versions and changelogs from [Changesets](.changeset/README.md). Components install through the shadcn CLI, not npm.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md).

## Licence

[MIT](LICENSE) © 2026 Ryan Kaungu
