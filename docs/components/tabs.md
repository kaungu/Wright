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
| Focus: border-focus + 3px border-focus-ring | `focus-visible:border-ring ring-3 ring-border-focus-ring` |
| Content: 4. Paragraph/Small | `text-paragraph-sm` |

Checked against Figma: 0 mismatches, with two differences flagged. In Figma, the inactive label adds 60% paint opacity on top of Tabs/inactive-label, and the dark active tab sets Tabs/active-border to 0% opacity. Code uses the tokens as they are, as with other components.
