# Command

shadcn's Command (built on cmdk) in Wright's look, from the Figma kit (Commands page in the Alpha file: `Command` `2458:2123`, `Command.Item` `2458:1871`, `Command.Input` `2458:1825`, `Command.Group` `2458:1875`, `Command.Separator` `2458:1872`, `Command.Empty` `2458:1873`). A searchable list of actions, inline or as a command palette.

```bash
npx shadcn add kaungu/Wright/command
```

Installs `dialog` and `input-group` too.

```tsx
<Command className="max-w-sm ring-1 ring-inset ring-border">
  <CommandInput placeholder="Type a command or search..." />
  <CommandList>
    <CommandEmpty>No results found.</CommandEmpty>
    <CommandGroup heading="Suggestions">
      <CommandItem><Calendar /><span>Calendar</span></CommandItem>
    </CommandGroup>
    <CommandSeparator />
    <CommandGroup heading="Settings">
      <CommandItem>
        <User /><span>Profile</span>
        <CommandShortcut>⌘P</CommandShortcut>
      </CommandItem>
    </CommandGroup>
  </CommandList>
</Command>

// as a palette: put the same Command inside
<CommandDialog open={open} onOpenChange={setOpen}>
  <Command>…</Command>
</CommandDialog>
```

| Figma | Code |
|---|---|
| Command Context Inline: 384, background-elevated, radius-xl, 1px border-opaque inside | `Command`; the line is up to you, as in shadcn (`ring-1 ring-inset ring-border` keeps it inside the edge) |
| Command Context Dialog: 448, Shadow/LG | `CommandDialog` (the Wright Dialog, no close button) |
| Command.Input: 32 tall, radius-lg, border-secondary at 30%, search icon at 50%, 8 between icon and text, 4. Paragraph/Small | `CommandInput` |
| Command.Group: 4 × 8 padding, a 28 heading in 3. Label/X Small, content-secondary | `CommandGroup heading` |
| Command.Item State default / selected (background-tertiary) / disabled: 32 tall, 8 padding and gap, 3. Label/Small, radius-sm (radius-lg in the dialog) | `CommandItem`; the arrow keys move the selection |
| Command.Shortcut: 4. Paragraph/X Small with 10% tracking | `CommandShortcut` |
| Command.Separator: border-opaque, edge to edge | `CommandSeparator` |
| Command.Empty: 24 padding, 4. Paragraph/Small, centred | `CommandEmpty` |

Command is the one Wright item not built on Base UI: shadcn's Base UI build uses cmdk, which brings a few Radix packages with it. Checked against Figma in Storybook: 0 mismatches.
