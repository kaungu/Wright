# Suggestion

A prompt a person can send with one click, from the Figma kit (Suggestion page: Suggestion [`2712:3894`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3894), Suggestion.Group [`2712:3965`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3965)). Built from [Fancy button](fancy-button.md).

```bash
npx shadcn add kaungu/Wright/suggestion
```

```tsx
<SuggestionGroup>
  <Suggestion onClick={() => send("Fix the failing build")}>Fix the failing build</Suggestion>
  <Suggestion onClick={() => send("Add a loading state")}>Add a loading state</Suggestion>
</SuggestionGroup>
```

| Figma | Code |
|---|---|
| Suggestion | `Suggestion`, with the [Fancy button](fancy-button.md)'s states |
| Suggestion.Group | `SuggestionGroup`: one row that scrolls sideways and fades where there is more |

Keep each one short enough to read at a glance, and send exactly what it says.
