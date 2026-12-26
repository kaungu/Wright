# Tabs

shadcn's Base UI Tabs in Wright's look, from the Figma kit (Tabs page, `Tabs.List` `140:97` and `Tabs.Tab` `140:49` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/tabs
```

```tsx
<Tabs defaultValue="account">
  <TabsList>                       {/* or variant="line" */}
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
  </TabsList>
  <TabsContent value="account">Make changes to your account here.</TabsContent>
  <TabsContent value="password">Change your password here.</TabsContent>
</Tabs>
```

| Figma | Code |
|---|---|
| Tabs.List Variant default · line | `<TabsList variant="default" \| "line">` |
| Tabs.Tab State default · hover · active · focus · disabled | the selected tab, pointer hover, keyboard focus, `disabled` |
| List (default): 36 tall, padding 3, radius-lg, background-tertiary | `h-9 p-[3px] rounded-lg bg-muted` |
| List (line): no fill, 1px rule along the bottom | `data-[variant=line]:shadow-[inset_0_-1px_0_0_var(--border)]` |
| Tab: padding 4 / 8, gap 6, radius-md, 3. Label/Small | `px-2 py-1 gap-1.5 rounded-md text-label-sm` |
| Inactive label Tabs/inactive-label; hover and active content-primary | `text-(--tabs-inactive-label)`, `hover:text-foreground` |
| Active (default): Tabs/active-fill, Tabs/active-border, Shadow/SM | `data-active:bg-(--tabs-active-fill) border-(--tabs-active-border) shadow-sm` |
| Active (line): 2px content-primary indicator | `after:h-0.5 after:bg-foreground` on the tab's bottom edge |
| Content Label · Icon | The children: text, or one icon. See [Icon-only tabs](#icon-only-tabs) |
| Focus: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |
| Content: 4. Paragraph/Small | `text-paragraph-sm` |

## Icon-only tabs

For a row of familiar icons where labels don't fit, such as the categories in the [Emoji Picker](emoji-picker.md). A tab with only an icon is 34 wide, with the same padding and states as a tab with a label. Up to nine fit in a row.

An icon alone doesn't say what it opens, so every tab needs its name twice: `aria-label` for screen readers, and a [Tooltip](tooltip.md) for everyone else.

```tsx
<TooltipProvider>
  <Tabs defaultValue="profile">
    <TabsList aria-label="Settings">
      <Tooltip>
        <TooltipTrigger render={<TabsTrigger value="profile" aria-label="Profile" />}>
          <UserIcon />
        </TooltipTrigger>
        <TooltipContent>Profile</TooltipContent>
      </Tooltip>
      …
    </TabsList>
    <TabsContent value="profile">…</TabsContent>
  </Tabs>
</TooltipProvider>
```

- **Fill the width** (Figma's Fill): `className="w-full"` on the list, and the tabs share it. On a line list, add `gap-0 px-0`.
- **Nine tabs in a narrow space:** add `min-w-0 px-0` to each tab, so they can go below 34. In 288 they're 32 each.
- Use labels when there's room. They're quicker to read than icons with tooltips.

## How it was checked

Checked against Figma: 0 mismatches, with two differences flagged. In Figma, the inactive label adds 60% paint opacity on top of Tabs/inactive-label, and the dark active tab sets Tabs/active-border to 0% opacity. Code uses the tokens as they are, as with other components.
