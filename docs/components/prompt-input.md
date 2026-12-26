# Prompt input

Where a person writes to an agent, from the Figma kit (Prompt input page, [`2712:3779`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2712-3779)). Built from [Input group](input-group.md).

```bash
npx shadcn add kaungu/Wright/prompt-input
```

```tsx
<PromptInput onSubmit={(text) => send(text)}>
  <PromptInputAttachments>
    <Attachment size="sm">…</Attachment>
  </PromptInputAttachments>
  <PromptInputTextarea placeholder="Ask the agent to change your code..." />
  <PromptInputToolbar>
    <PromptInputButton aria-label="Add files"><PlusIcon /></PromptInputButton>
    <PromptInputActions>
      <ModelSelector groups={models} />
      <PromptInputSubmit />
    </PromptInputActions>
  </PromptInputToolbar>
</PromptInput>
```

| Figma | Code |
|---|---|
| Placeholder | `placeholder` on `PromptInputTextarea` |
| Text | `value` and `onValueChange`, or `defaultValue` |
| Show attachments, Attachments | `PromptInputAttachments` |
| Add files | `PromptInputButton` |
| Show model, Show effort | A [Model selector](model-selector.md) in `PromptInputActions` |
| State disabled | `disabled` on `PromptInput` |

Enter sends, Shift and Enter starts a new line, and Enter only picks a word while an input method (Japanese, Chinese …) is composing. The box clears itself after sending.

Send is off until there is text. It is square, unlike the round tools beside it, because it is the main action.

Neither shadcn nor the kit has a stop button for a reply that is still coming. Until it's designed, use `PromptInputSubmit` with your own icon and `type="button"`.
