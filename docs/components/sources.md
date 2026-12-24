# Sources

The pages an answer used, from the Figma kit (Sources page, [`2711:4090`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2711-4090)). Built from [Trace](trace.md). For a source inside a sentence, use [Inline citation](inline-citation.md).

```bash
npx shadcn add kaungu/Wright/sources
```

```tsx
<Sources count={2}>
  <Source href="https://pnpm.io/cli/create" title="pnpm create" host="pnpm.io" />
  <Source href="https://www.npmjs.com/package/create-astro" title="create-astro" host="npmjs.com" />
</Sources>
```

| Figma | Code |
|---|---|
| Used 3 sources | Written for you from `count`; `title` replaces it |
| Sources | `Source` with `href`, `title` and `host` |
| Open | `open`, `defaultOpen`, `onOpenChange` |

Every source opens in a new tab, and screen readers are told so. shadcn's example puts a globe before each link; Figma leaves it out, because the line above already has one.
