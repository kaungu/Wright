# Code Block

Code, a command's output or a diff, from the Figma kit (Code blocks page: CodeBlock [`2707:2595`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2707-2595), CodeBlock.Line [`2707:2362`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2707-2362)). It sits on background-tertiary without a border.

```bash
npx shadcn add kaungu/Wright/code-block
```

```tsx
const lines = useHighlightedCode(code, "ts")

<CodeBlock>
  <CodeBlockHeader>
    <CodeBlockTitle><FileCodeIcon /> route.ts</CodeBlockTitle>
    <CodeBlockActions><CodeBlockCopyButton value={code} /></CodeBlockActions>
  </CodeBlockHeader>
  <CodeBlockContent lineNumbers>
    {lines.map((line, i) => <CodeBlockLine key={i}>{line}</CodeBlockLine>)}
  </CodeBlockContent>
</CodeBlock>
```

| Figma | Code |
|---|---|
| Size default, sm | `size` on `CodeBlock` |
| Variant default, destructive | `variant` on `CodeBlock` |
| Content text, lines | A string in `CodeBlockContent`, or `lineNumbers`, or your own `CodeBlockLine`s |
| CodeBlock.Line Variant | `variant` on `CodeBlockLine`: default, highlighted, added, removed |
| Show header, Show footer | `CodeBlockHeader`, `CodeBlockFooter` |
| Show floating copy | `CodeBlockActions` straight inside `CodeBlock`, with `<CodeBlockCopyButton variant="outline" />`. It shows on hover, on keyboard focus and always on touch |

Syntax colours come from the `use-highlighted-code` item, which installs with this one: a hook, and a [Shiki](https://shiki.style) highlighter in `lib/highlighter.tsx` where you add languages. The colours are Shiki's github-light and github-dark themes, because the kit has no syntax colours yet (a Wright gap).

Without colours, pass the code as a string and Shiki is never loaded. `shadcn init` adds `shadcn/tailwind.css` to a project; this component needs it for the fade on the edges of long lines.
