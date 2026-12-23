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

Motion tokens are being added (roadmap phase 2). Until then, use the project's interim `--motion-*` variables and flag any new duration or easing.
