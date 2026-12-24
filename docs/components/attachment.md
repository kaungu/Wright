# Attachment

A file or an image in a message or a prompt, from the Figma kit (Attachments page: Attachment [`2707:3238`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2707-3238), Attachment.Media [`2707:2706`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2707-2706), Attachment.Group [`2707:3336`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2707-3336)).

```bash
npx shadcn add kaungu/Wright/attachment
```

```tsx
<Attachment>
  <AttachmentMedia><FileTextIcon /></AttachmentMedia>
  <AttachmentContent>
    <AttachmentTitle>report.pdf</AttachmentTitle>
    <AttachmentDescription>PDF · 820 KB</AttachmentDescription>
  </AttachmentContent>
  <AttachmentActions>
    <AttachmentAction aria-label="Remove report.pdf"><XIcon /></AttachmentAction>
  </AttachmentActions>
</Attachment>
```

| Figma | Code |
|---|---|
| Size default, sm, xs | `size` |
| Orientation horizontal, vertical | `orientation` |
| State idle, uploading, processing, error, done | `state`. Put a spinning `LoaderCircleIcon` or a `CircleAlertIcon` in the media yourself |
| Attachment.Media icon, image | `variant` on `AttachmentMedia` |
| Show remove | `AttachmentAction`. On a vertical attachment use `variant="secondary" shape="pill"` |
| Attachment.Group | `AttachmentGroup`: scrolls sideways and fades at the edges |

To open the file from the whole card, add `<AttachmentTrigger aria-label="Open report.pdf" />` as the first child. The remove button stays on top of it. `shadcn init` adds `shadcn/tailwind.css` to a project; this component needs it for the shimmer while uploading and the fade on the group.
