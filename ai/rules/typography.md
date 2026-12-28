# Typography

- Every text element uses a Wright text style, labels and annotations included. Never raw font settings.
- Font: **Host Grotesk** for text and **Geist Mono** for numbers. Both are free on Google Fonts. Don't substitute another font.
- Load Host Grotesk as a variable font. Bold (Display, Heading and Label Strong) is 700, Label is 500 and Paragraph is 440, the same in Figma and in code. In Figma the paragraph weight comes from the variable `font-weight/paragraph-axis`, because the named style "Regular" can only draw 400.
- Host Grotesk has no stylistic sets, so don't add `font-feature-settings`.
- **Strong styles sparingly.** Default to the regular Label and Paragraph styles. Keep `Label Strong` for the rare figure that must stand out. Don't bold prices, table values or toggles.
- **Numbers shown as data use the Mono Label styles:** prices, quantities, totals, volumes.
- **Thousands separators always:** `$10,000`, not `$10000`.
- Style groups hold one weight. A weight variant gets its own numbered sibling group (`3. Label/Large` and `3.1 Label Strong/Large`), never "Large Strong" inside `3. Label`. The same goes for a new weight of any group (`4.1 Paragraph Strong`). Regroup by renaming styles, never by recreating them, so their ids and bindings survive.
