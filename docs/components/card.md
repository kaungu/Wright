# Card

shadcn's Card in Wright's look, from the Figma kit (Cards page in the Alpha file: `Card` `2424:2409`, `Card.Header` `2424:2219`, `Card.Title` `2424:2190`, `Card.Description` `2424:2191`).

```bash
npx shadcn add kaungu/Wright/card
```

```tsx
<Card>
  <CardHeader>
    <CardTitle>Login to your account</CardTitle>
    <CardDescription>Enter your email below to login to your account</CardDescription>
    <CardAction>
      <FancyButton variant="link">Sign up</FancyButton>
    </CardAction>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <FancyButton variant="outline">Cancel</FancyButton>
    <FancyButton>Login</FancyButton>
  </CardFooter>
</Card>
```

| Figma | Code |
|---|---|
| Card: background-elevated, 1px border-opaque inside stroke, Shadow/XS, radius-xl | `bg-card`, a 1px `border-border` line drawn inside the edge (an `::after`, so it takes no space, like Figma's inside stroke), `shadow-xs`, `rounded-xl` |
| Size Default: spacing 24 · Small: spacing 16 | `size="default"` / `size="sm"` (`--card-spacing` 24 or 16, for the gap, the top and bottom padding and each part's side padding) |
| Media Image: image flush with the top | An `<img>` as the first child: the card drops its top padding and rounds the image's top corners |
| Card.Header: gap 4, Show description, Show action (Card.Action slot) | `CardHeader` (`gap-1`), `CardDescription`, `CardAction` (top right) |
| Card.Title: 3. Label/Medium, 3. Label/Small at Small, content-primary | `CardTitle` (`text-label-md`, `text-label-sm` at `sm`) |
| Card.Description: 4. Paragraph/Small, content-secondary | `CardDescription` |
| Card.Content and Card.Footer slots, Show footer | `CardContent`, `CardFooter` (actions 8 apart) |

Checked against Figma in Storybook: 0 mismatches.
