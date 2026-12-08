# Badge

The Badge from the Figma kit (Badges page, `Badge` set `95:14` and `Status dot` `499:369` in the Alpha file).

```bash
npx shadcn add kaungu/Wright/badge
```

```tsx
import { Badge, BadgeDot } from "@/components/ui/badge"

<Badge variant="subtle" data-intent="warning">
  <BadgeDot />
  Pending
</Badge>
```

## Figma to code

| Figma | Code |
|---|---|
| Variant subtle · solid · outline | `variant="subtle"` (default) · `"solid"` · `"outline"` |
| Intent (variable mode) | `data-intent="neutral"` · `"brand"` · `"success"` · `"warning"` · `"danger"`, on the badge or any parent. Neutral when unset |
| Size X Small · Small · Medium · Large | `size="xs"` (default) · `"sm"` · `"md"` · `"lg"` |
| Label | the children |
| Icon start, Icon end | an icon before or after the label |
| Show dot | `<BadgeDot />` before the label. Give it its own `data-intent` for a different colour (a red Live dot on a neutral badge) |

shadcn's names still work: `default` is solid, `secondary` is subtle, `destructive` is subtle with the Danger intent. shadcn's `ghost` and `link` badges aren't in the kit, so they're not here. Use `render={<a href="…" />}` for a badge that is a link.

## Values

| Size | Height | Padding x | Gap | Icon | Dot | Text |
|---|---|---|---|---|---|---|
| xs | 22 | 8 | 4 | 12 | 6 | Label/X Small |
| sm | 24 | 10 | 4 | 14 | 6 | Label/Small |
| md | 28 | 12 | 6 | 16 | 8 | Label/Medium |
| lg | 32 | 14 | 6 | 20 | 8 | Label/Large |

All from the Badge tokens (22, 10 and 14 are on the inherited-from-shadcn list in `packages/tokens/REPORT.md`). Radius full, 2px padding top and bottom, a 1px border: transparent on subtle and solid, Intent/border on outline. Fill and text: Intent/subtle + subtle-foreground, Intent/solid + solid-foreground, or no fill + subtle-foreground. In a solid badge the dot takes the badge's text colour.

Checked against Figma with 864 automated checks (every variant, size and intent, light and dark): 0 mismatches.
