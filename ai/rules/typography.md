# Typography

- Every text element uses a Wright text style, labels and annotations included. Never raw font settings.
- Font: **Host Grotesk** for text and **Geist Mono** for numbers. Both are free on Google Fonts. Don't substitute another font.
- Load Host Grotesk as a variable font. Bold (Display and Heading) is 700, Label is 500 and Paragraph is 400, the same in Figma and in code.
- Host Grotesk has no stylistic sets, so don't add `font-feature-settings`.
- **One weight per role, no exceptions.** Display and Heading are bold, Label is medium, Paragraph is regular. Labels have no bold version: `Label Strong` and its `text-label-*-strong` classes are gone. Don't add a bold weight to a label, price, table value or toggle, and don't make a new style to fit one design. When text has to stand out, use a Heading style, or colour and position.
- **Numbers shown as data use the Mono Label styles:** prices, quantities, totals, volumes.
- **Thousands separators always:** `$10,000`, not `$10000`.
- **Style groups hold one weight.** Never add a second weight to a group, or a sibling group for it (`3.1 Label Strong`, `4.1 Paragraph Strong`). Regroup by renaming styles, never by recreating them, so their ids and bindings survive.
