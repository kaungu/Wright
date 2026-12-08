# Avatar

The Avatar from the Figma kit (Avatars page, `Avatar` set `102:41` and `Avatar group` `102:87` in the Alpha file): shadcn's Base UI Avatar at the kit's sizes, with a status badge and a group.

```bash
npx shadcn add kaungu/Wright/avatar
```

```tsx
import { Avatar, AvatarBadge, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from "@/components/ui/avatar"

<Avatar size="md">
  <AvatarImage src="/ryan.jpg" alt="Ryan" />
  <AvatarFallback>RK</AvatarFallback>
  <AvatarBadge data-intent="success" />
</Avatar>
```

## Figma to code

| Figma | Code |
|---|---|
| Size xs 28 · sm 36 · md 48 · lg 56 | `size="xs"` · `"sm"` (default) · `"md"` · `"lg"`. `size="default"` is sm |
| Type initials | `<AvatarFallback>CN</AvatarFallback>` |
| Type icon | `<AvatarFallback><UserIcon /></AvatarFallback>` |
| Type image | `<AvatarImage src alt />` plus a fallback, shown while it loads or if it fails |
| Type mesh | Not in the component: it is the generated placeholder artwork. Pass an image |
| Badge | `<AvatarBadge />`; its colour is the Intent (`data-intent="success"` for online) |
| Avatar group, Count, Show count | `<AvatarGroup>` with Avatars and an `<AvatarGroupCount>+3</AvatarGroupCount>` |

## Values

| | Figma | Code |
|---|---|---|
| Fallback | background-tertiary, content-secondary | `bg-muted text-muted-foreground` |
| Initials | Label/X Small (xs), Paragraph/Small · Medium · Large | `text-label-xs`, `text-paragraph-sm` · `-md` · `-lg` |
| Icon | 14 · 16 · 20 · 24 | `size-3.5` · `4` · `5` · `6` |
| Badge | 8 · 10 · 12 · 14, Intent/solid, 2px background-primary ring, bottom right | `size-2` … `size-3.5`, `bg-intent-solid ring-2 ring-background` |
| Group | overlap 8, 2px background-primary ring | `-space-x-2`, `ring-2 ring-background` |

## Differences from shadcn

shadcn's sizes are sm 24, default 32 and lg 40; Wright's are the kit's four, so a shadcn `size="sm"` avatar is bigger here. shadcn draws a hairline border over the avatar with `after:`; the kit has none. Figma's icons keep a 1.33px stroke at every size, while lucide's stroke scales with the icon (1.17 at 14, 1.67 at 20); the difference is under half a pixel.

Checked against Figma with 196 automated checks (size, radius, fill, ring, text style and colour, light and dark): 0 mismatches.
