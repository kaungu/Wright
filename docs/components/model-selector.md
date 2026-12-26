# Model selector

Picks a model, or how much effort it puts in, from the Figma kit (Model selector page: ModelSelector [`2712:3432`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3432), ModelSelector.Menu [`2712:3302`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3302)). Built from [Dropdown menu](dropdown-menu.md) and [Fancy button](fancy-button.md).

```bash
npx shadcn add kaungu/Wright/model-selector
```

```tsx
<ModelSelector
  value={model}
  onValueChange={setModel}
  groups={[
    { label: "OpenAI", options: [{ value: "gpt-5", label: "GPT-5" }] },
    { label: "Anthropic", options: [{ value: "claude-sonnet-4-5", label: "Claude Sonnet 4.5" }] },
  ]}
/>
<ModelSelector label="Effort" groups={efforts} value={effort} onValueChange={setEffort} />
```

| Figma | Code |
|---|---|
| Type model | One group per provider |
| Type effort | One group, and `label` for the grey word before the value |
| Open | `open`, `defaultOpen`, `onOpenChange` |
| Menu side | `side`, `align` |

Screen readers hear "Model: GPT-5". `aria-label` changes the first word.
