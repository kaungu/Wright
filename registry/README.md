# Registry

The source code for every Wright component. The shadcn CLI reads it, so a project installs a Wright component with one command instead of copying files.

| Folder | What goes in it |
|---|---|
| [`base/`](base) | shadcn components on Base UI, kept as close to upstream shadcn as possible |
| [`wright/`](wright) | Wright-only components and variants (Button `brand`, Intent colours, glass, featured icons) |
| [`ai/`](ai) | AI components: patterns that only make sense when an AI is talking (Chat, Prompt Input, Reasoning, Chain of Thought …) |

**Base or AI?** If a part would also make sense in a chat between two people (Bubble, Marker, Message), it is a base component. If it only makes sense when an AI is talking, it is an AI component.

## How components are listed

[`registry.json`](../registry.json) at the repo root is the index. Each component gets one entry there pointing at its files in this folder. Because the index sits at the root of a public GitHub repo, the shadcn CLI can install from it directly, with no website or server:

```bash
pnpm dlx shadcn@latest add kaungu/Wright/<component>
```

What's in it now:

| Item | What it installs |
|---|---|
| `theme` | The Wright tokens: colours light and dark, radius, text styles, the Bevel and Skeuo shadows, brand colour and other modes |
| `utils` | `lib/utils.ts` with `cn()`, set up so Wright's text styles (`text-label-sm` …) don't get dropped as if they were colours |
| `button` | The Wright Button, flat ([docs](../docs/components/button.md)). Pulls in `theme` and `utils` |
| `fancy-button` | The raised button, with gradients and bevels ([docs](../docs/components/fancy-button.md)). Pulls in `theme` and `utils` |
| `banner` | The flat Banner: a full-width strip for news and status ([docs](../docs/components/banner.md)). Pulls in `theme`, `utils` and `fancy-button` |
| `fancy-banner` | The boxed banner for launches ([docs](../docs/components/fancy-banner.md)). Pulls in `theme`, `utils` and `banner` |
| `kbd` | Kbd and KbdGroup, the key chips ([docs](../docs/components/kbd.md)). Pulls in `theme` and `utils` |
| `tooltip` | Tooltip, with an optional Kbd shortcut ([docs](../docs/components/tooltip.md)). Pulls in `theme` and `utils` |

Check the index after editing it:

```bash
pnpm registry:build
```
