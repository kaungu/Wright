# Tokens (`@wright-ui/tokens`)

Wright's design tokens (colour, spacing, size, radius, border, type, the brand colour modes, glass) exported from the Figma kit as code, in light and dark:

- `tokens.json`: the raw export from Figma, kept in the repo so every change shows in a pull request
- a CSS file with the tokens as CSS variables
- a Tailwind theme, so `bg-content-primary` or `rounded-xl` give the Wright value

Figma is the source of truth. These files are generated from it and never edited by hand.

Package: `@wright-ui/tokens`. Empty until Step 2 of the roadmap, and not published to npm yet (`"private": true` until launch).
