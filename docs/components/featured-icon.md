# Featured icon

The Wright Featured icon, from the Figma kit (Featured icons page, `Featured icon` `336:220` in the Alpha file): a glyph on a tile for empty states, feature lists and notifications. Wright-only, so it has no shadcn counterpart.

```bash
npx shadcn add kaungu/Wright/featured-icon
```

```tsx
<FeaturedIcon data-intent="brand" variant="solid" size="md">
  <SparklesIcon />
</FeaturedIcon>
<FeaturedIcon variant="subtle"><InboxIcon /></FeaturedIcon>   {/* neutral, Small */}
```

| Figma | Code |
|---|---|
| Color Brand · Neutral | `data-intent="brand" \| "neutral"` (neutral when unset), as on Badge and Alert |
| Variant outline · subtle · solid | `variant` (subtle by default) |
| Size X Small · Small · Medium · Large | `size="xs" \| "sm" \| "md" \| "lg"`: 28, 36, 48, 56 (the Button scale) |
| Radius radius-md · radius-lg · radius-xl · radius-xl | `rounded-md`, `rounded-lg`, `rounded-xl` |
| Icon 16 · 20 · 24 · 28 | any lucide icon as the child; it is sized for you |
| outline: 1px Featured icon/&lt;Color&gt;/border, icon in Featured icon/&lt;Color&gt;/foreground | `border-(--fi-border) text-(--fi-foreground)` |
| subtle: Featured icon/&lt;Color&gt;/subtle fill | `bg-(--fi-subtle)` |
| solid: Sheen/&lt;Color&gt; at 135° (30% → 80%), a top-left Featured icon/glint, a 1.5px hairline at 45%, Bevel/Brand featured or Bevel/Neutral, icon in content-on-color | the gradients in `background`, `featured-icon-hairline` (this item's CSS), `shadow-bevel-brand-featured` / `shadow-bevel-neutral` |

The tile is decorative and renders `aria-hidden`, so put its meaning in the text next to it. Brand follows the 8. Brand colour mode, so a `data-brand` wrapper changes it. Checked against Figma: 0 mismatches.

Figma's coin colours (Bitcoin, Ethereum, Solana, Tether) are trading-only and stay in Prometheus, like their tokens.
