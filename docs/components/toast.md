# Toast

shadcn's Base UI Toast in Wright's look, from the Figma kit (Toasts page in the Alpha file: `Toast` `2449:1922`, `Toast.Viewport` `2449:1993`). shadcn's Base UI docs use Base UI's own Toast here instead of Sonner, so Wright does too. A short message that stacks in the bottom right corner and goes away on its own.

```bash
npx shadcn add kaungu/Wright/toast
```

Installs `fancy-button` too.

```tsx
// once, at the root of the app
<Toaster />

// anywhere
toast.add({
  title: "Event has been created",
  description: "Sunday, December 03, 2023 at 9:00 AM",
  type: "success",
  actionProps: { children: "Undo", onClick: () => {} },
})
```

| Figma | Code |
|---|---|
| Toast: 384 wide, background-elevated, radius-2xl, Shadow/LG, 1px border-opaque inside stroke | `Toast` (the line is a `::before` inside the edge, so it takes no space) |
| 16 padding, 12 gap | `ToastContent` |
| Title 3. Label/Small; Description 4. Paragraph/Small, content-secondary | `title`, `description` |
| Type default / success / info / warning / error / loading: a 16 icon, content-primary (content-negative for error, spinning for loading) | `type`; default has no icon |
| Action: outline Button, 36 | `actionProps` |
| Close: ghost icon Button, 36, content-secondary | built in |
| Toast.Viewport State Collapsed / Expanded: stacked bottom right, 16 from the edges, 12 apart when expanded on hover | `Toaster` (`limit`, `timeout` as in Base UI) |

Call `toast.promise()` for a loading toast that turns into success or error. Checked against Figma in Storybook: 0 mismatches.
