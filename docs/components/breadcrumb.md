# Breadcrumb

shadcn's Base UI Breadcrumb with Wright's text style, from the Figma kit (Breadcrumbs page, `Breadcrumb` `2114:1052` and its parts in the Alpha file).

```bash
npx shadcn add kaungu/Wright/breadcrumb
```

Use it as in the [shadcn docs](https://ui.shadcn.com/docs/components/breadcrumb). `BreadcrumbLink` takes `render={<Link href="/" />}` for your router's link.

## Figma to code

| Figma | Code |
|---|---|
| Breadcrumb, Breakpoint base · sm | `<Breadcrumb><BreadcrumbList>`. Gap 6, and 10 from the `sm` breakpoint (640px) up |
| Breadcrumb.Item Type link · page · ellipsis | `<BreadcrumbItem>` holding a `BreadcrumbLink`, `BreadcrumbPage` or `BreadcrumbEllipsis` |
| Breadcrumb.Link State default · hover | content-secondary, content-primary on hover |
| Breadcrumb.Page | content-primary |
| Breadcrumb.Separator | `<BreadcrumbSeparator />`: a 14px chevron. Pass children for another icon |
| Show ellipsis, Show item 3 | add or remove items |

One change from shadcn: the list uses `text-label-sm` (Label/Small, the kit's breadcrumb rule) instead of `text-sm`, and the page drops `font-normal` so it matches the links. Checked against Figma: 0 mismatches.
