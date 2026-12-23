# Tokens

- **Code matches the Figma kit.** Figma is the source of truth: every value in code is the value of the Wright token in Figma. Never fall back to a shadcn or Tailwind default where Wright has a token, even when the default looks close (shadcn's `secondary-foreground` is neutral-900; Wright's is neutral-950). If code and Figma disagree, Figma wins: fix the code, or flag it to the design owner if Figma looks wrong.
- Every padding, gap, radius, border width, colour, size and duration is a Wright token. No raw numbers or hex values, in Figma or code.
- Size elements with padding and hug (auto-layout in Figma, flex/padding in code), not fixed heights or x/y offsets.
- If no token fits, flag the value. Don't invent a token or leave a silent raw value.
- **Multiples of 4 only.** Every size, padding, gap and icon size sits on the 4-step scale: 4, 8, 12, 16, 20, 24, then usually 32, sometimes 36, then 40. Never odd or off-scale values (3, 5, 7, 9, 10, 14, 18 …), even where shadcn uses them: map shadcn's value to the nearest Wright token instead of accepting the difference. Applies in Figma and in code.
- **Allowed exceptions**, and only these: spacing `xxs` 2 and spacing `sm` 6, border widths 1 and 2, and the 1px scrollbar padding.
- **Inherited from shadcn, allowed for now** (Ryan, 7 Dec 2026): Badge (xs height 22, padding-x 10 and 14, small icon 14), `spacing-md-lg` 10, and icon-button padding `control-padding-icon` (Small 10, Medium 14). Changing them now is too costly; they may move onto the 4 scale later. Use the tokens as they are, and don't copy these values to other components.
- **Radius is exempt for now.** Radius tokens stay on shadcn's scale (4, 6, 8, 10, 14, 18). Always use a radius token, never a raw value.

## Scales

| Scale | Tokens |
|---|---|
| Spacing | none 0 · xxs 2 · xs 4 · sm 6 · md 8 · md-lg 10 · lg 12 · lg-xl 16 · xl 16 · 2xl 20 · 3xl 24 · 4xl 32 · 5xl 40 · 6xl 48 · 7xl 64 |
| Radius | xs 4 · sm 6 · md 8 · lg 10 · xl 14 · 2xl 18 · full |
| Border width | sm 1 · md 2 · lg 4 |

- `spacing-lg-xl` is 16, the same as `xl`. It keeps its own name so existing bindings (Sidebar sub-menu inset and trigger) survive.
- `border-width-lg` (4) is the main divider between sections. Use it instead of a hard-coded 4px border.
- Radius follows shadcn's scale. Kit v0.15.1 briefly moved it onto multiples of 4; v0.15.4 reverted that because it was too costly across existing products. Don't use 12, 16, 20 or 24 as radius values.

## Colour

- Light and dark share one layout. Dark is a colour mode, not a separate design.
- **Roles before the ramp.** In code, `brand-50` to `brand-950` are Tailwind classes from the Wright theme (`bg-brand-500`). Don't redefine them in a project. They don't change with dark mode or the brand colour, so use a role (`bg-background-brand`, `text-content-brand`) unless none fits.
- Trailing chevrons use **content-secondary**, never content-primary.
- **Glass uses tokens, not opacity.** A frosted panel is `background-secondary-translucent` fill + 1px `border-opaque-translucent` stroke + the `Glass/Panel` effect. A well inside it is `background-primary-translucent` + `border-opaque-translucent` + `Glass/Inset`; dividers inside the panel use `border-opaque-translucent` too, and inputs on glass use `border-secondary-translucent`. Never lower a fill's opacity by hand, and never use `background-overlay` or `background-overlay-dark` for glass (they are scrims: `background-overlay`, black 10% with the `overlay-blur` backdrop blur, is the Dialog's). Text and icons on glass may use `content-primary-translucent` (80%) and `content-secondary-translucent` (56%, still 4.5:1 on plain surfaces) so the backdrop tints them. In code use `.glass` and `.glass-inset`.

## Motion

The timings are shadcn's, so a component moves the same whether it uses the token or shadcn's own class. The tokens add one thing: they follow the person's reduced motion setting.

| Token | Default | Reduced | Use it for | In Tailwind |
|---|---|---|---|---|
| `--motion-duration-quick` | 100ms | 100ms | Menus, popovers, selects, hover cards and dialogs, opening and closing | `duration-quick` |
| `--motion-duration-fast` | 150ms | 150ms | Hover, press and focus, tooltips, the overlay behind a sheet | `duration-fast` |
| `--motion-duration-base` | 200ms | 150ms | Sheets, accordions, collapsibles, the sidebar | `duration-base` |
| `--motion-duration-slow` | 350ms | 150ms | The navigation menu panel | `duration-slow` |
| `--motion-duration-slower` | 450ms | 150ms | Drawers | `duration-slower` |
| `--motion-ease-popup` | (0.25, 0.1, 0.25, 1) | the same | Menus, popovers, tooltips and dialogs | `ease-popup` |
| `--motion-ease-glide` | (0.22, 1, 0.36, 1) | the fade curve | Things that travel far: navigation menu, drawer, toast | `ease-glide` |
| `--motion-ease-fade` | (0.4, 0, 0.2, 1) | the same | Hover, press and colour changes, sheets | `ease-fade` |
| `--motion-slide` | 8px | 0 | How far a popup slides from its trigger | `slide-in-from-top-[length:var(--motion-slide)]` |
| `--motion-zoom` | 0.95 | 1 | The size a popup or dialog grows from | `zoom-in-[var(--motion-zoom)]` |

- **Use the tokens in anything new.** Wright's own components still carry shadcn's classes (`duration-100`, `zoom-in-95`), which are the same values but don't follow reduced motion (Skeleton does, with its own rule). Don't slow them down or add travel.
- **Reduced motion is already handled.** `tokens.css` switches the values under `prefers-reduced-motion: reduce`, so a popup built from the tokens fades in place. Anything that crosses the screen (a drawer, a sheet, a toast) needs its own `motion-reduce:` rule to stop the travel, because its distance is its own size.
- **Some numbers belong to one component** and are not tokens: Toast's 500ms and 250ms, the navigation menu chevron's 300ms, the sheet's 40px slide, the sidebar's linear curve. Don't copy them to other components.
- No bounce, no springs, and nothing moves while idle except loading states.
- In Figma the same tokens are variables in **9. Motion**, with the modes Default and Reduced. `motion-zoom` is a percentage there (95).
- If no token fits, use the nearest one and flag the gap.
