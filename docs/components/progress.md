# Progress

shadcn's Base UI Progress in Wright's look, from the Figma kit (Progress indicators page, `Progress` `126:169` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/progress
```

```tsx
<Progress value={60} className="w-80" />
<Progress value={56}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>
```

| Figma | Code |
|---|---|
| Value 0 to 100 | `value` |
| Track: 8 tall, fully round, Components/Progress/track | `ProgressTrack` (`h-2 rounded-full bg-(--progress-track)`) |
| Indicator: background-inverse-primary, fully round | `ProgressIndicator` (`bg-primary rounded-full`) |
| (not in Figma) label and value | `ProgressLabel` (3. Label/Small), `ProgressValue` (4. Paragraph/Small, content-secondary) |

Checked against Figma: 0 mismatches.

Flag: the Progress/track token already carries its 20% alpha (primary at 20%), but the Figma track also has the fill at 20% opacity, so Figma draws it at about 4%. Code uses the token as is, which matches the token's description and shadcn's `bg-primary/20`.
