# Wright — agent rules

You are working in a project that uses **Wright, the right design system**. Wright is the single source of truth for UI. Follow these rules whenever you write, change or review UI code or Figma files.

## Always

1. **Use a Wright component when one exists.** Never hand-build UI, add custom styling or copy UI from older prototypes when Wright has a component for it. Check `docs/component-gap-audit.md` and the registry first.
2. **Code matches the Figma kit.** Figma is the source of truth. Use the value of the Wright token, never a shadcn or Tailwind default that looks close. If code and Figma disagree, Figma wins.
3. **Use Wright tokens, never raw values.** Every colour, padding, gap, radius, border width, size and duration comes from a Wright token, and sizes and spacing are multiples of 4 (radius and the few other exceptions are in `ai/rules/tokens.md`). If no token fits, say so and ask. Don't invent one.
4. **Use Wright text styles.** Never set font family, size, weight or line height by hand.
5. **Colour comes from Intent.** Components with an Intent or Appearance prop (Badge, Alert, Avatar status …) take their colour from it: Neutral, Brand, Success, Warning, Danger. Never override fills or add colour classes.
6. **Base UI only.** Wright components are built on Base UI primitives. Don't add Radix or another primitive library. (One exception: Command uses cmdk, which brings a few Radix packages; see `ai/rules/components.md`.)
7. **Keep shadcn names.** Component and part names match shadcn and Base UI (`Breadcrumb.Link`, `Select.Trigger`), so Figma and code line up.
8. **Check every interaction state:** default, hover, focus-visible, active, disabled, loading and error, in light and dark.
9. **Flag gaps, don't fill them quietly.** If Wright has no component or token for what you need, report it as a "Wright gap" with what you used instead.

## Detailed rules

| Topic | File |
|---|---|
| Tokens: colour, spacing, radius, borders, motion | [ai/rules/tokens.md](ai/rules/tokens.md) |
| Typography | [ai/rules/typography.md](ai/rules/typography.md) |
| Components and variants | [ai/rules/components.md](ai/rules/components.md) |
| Working in the Figma kit | [ai/rules/figma.md](ai/rules/figma.md) |
| Scripting Figma through the Plugin API | [ai/rules/figma-plugin-api.md](ai/rules/figma-plugin-api.md) |
| QA checklist before handoff | [ai/rules/qa.md](ai/rules/qa.md) |

Project-specific rules (product conventions, file layouts) live in the consuming project, not here. If a project rule conflicts with Wright, flag it to the design owner instead of picking one.
