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

The index is empty until the first components move in (Step 3 of the roadmap).

Check the index after editing it:

```bash
pnpm registry:build
```
