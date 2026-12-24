# Marker

A small line in a thread for a date, a status or an event, from the Figma kit (Markers page, Marker [`2305:1748`](https://www.figma.com/design/tP5K2hUBcRXSfm27ghPOFY/?node-id=2305-1748)).

```bash
npx shadcn add kaungu/Wright/marker
```

```tsx
<Marker variant="separator">
  <MarkerContent>Today</MarkerContent>
</Marker>
```

| Figma | Code |
|---|---|
| Variant default, separator, border | `variant` |
| Show icon, Icon | `MarkerIcon` |
| Text | `MarkerContent` |

Make it a link or a button with `render={<a href="…" />}`. Give a live status, such as "Olivia is typing…", `role="status"`.
