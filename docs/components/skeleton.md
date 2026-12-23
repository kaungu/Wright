# Skeleton

shadcn's Skeleton with the Figma kit's shapes (Progress indicators page, `Skeleton` `2141:1177` in the Alpha file, Shape line · block · circle).

```bash
npx shadcn add kaungu/Wright/skeleton
```

```tsx
<Skeleton className="w-40" />
<Skeleton shape="block" className="w-80" />
<Skeleton shape="circle" />
```

| Figma | Code |
|---|---|
| Shape line: 16 tall, radius-md (8) | `shape="line"` (default) |
| Shape block: 128 tall, radius-lg (10) | `shape="block"` |
| Shape circle: 36, fully round | `shape="circle"` |
| Fill background-tertiary | `bg-muted`, with shadcn's `animate-pulse` |

Two things are built in that shadcn's Skeleton doesn't do, both from the Figma page's Accessibility frame:

- **Hidden from screen readers** (`aria-hidden="true"`). A skeleton is decorative. Put `aria-busy="true"` and a label on the loading region instead.
- **No pulse under reduced motion** (`motion-reduce:animate-none`).

Width comes from `className`, and any size can be overridden there (`<Skeleton className="h-12 w-12 rounded-full" />` still works as in shadcn). It lives in `registry/wright` because of the `shape` prop. Checked against Figma: 0 mismatches.
