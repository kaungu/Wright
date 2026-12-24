# Inline citation

A source inside a sentence, from the Figma kit (Inline citation page: InlineCitation [`2712:3202`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3202), InlineCitation.Source [`2712:3118`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3118)). Built from [Hover card](hover-card.md). For a list of pages under an answer, use [Sources](sources.md).

```bash
npx shadcn add kaungu/Wright/inline-citation
```

```tsx
<p>
  Next.js streams a route in chunks.{" "}
  <InlineCitation
    href="https://nextjs.org/docs/app/getting-started/linking-and-navigating"
    title="Linking and Navigating"
    description="How the App Router streams a route to the browser."
  />
</p>
```

| Figma | Code |
|---|---|
| Host | Read from `href`, or set `host` |
| InlineCitation.Source | `InlineCitationSource`, with `title` and `description` |
| Open | The card opens on hover and keyboard focus |

shadcn's pill is a button that only opens the card. Wright's is the link itself, so it works by touch too. It looks the same.

The pill is 28 tall and lines of text are 20, so a line with a citation is a little taller.
