# Typography

- Every text element uses a Wright text style, labels and annotations included. Never raw font settings.
- Font: **Satoshi Variable**. Don't substitute another font. If it fails to load in Figma, stop and ask the design owner to upload it.
- **Satoshi Bold is 701 in Figma and 700 in code.** Figma draws Satoshi Bold at exactly 700 as Black, because the font file names its Black master "Bold". The Bold text styles use 701, which draws as real Bold. This covers the 14 Bold styles (Display, Heading and Label Strong). Never set Bold text in Figma to exactly 700, and never copy 701 into code: browsers draw 700 correctly.
- **Strong styles sparingly.** Default to the regular Label and Paragraph styles. Keep `Label Strong` for the rare figure that must stand out. Don't bold prices, table values or toggles.
- **Numbers shown as data use the Mono Label styles:** prices, quantities, totals, volumes.
- **Thousands separators always:** `$10,000`, not `$10000`.
- Style groups hold one weight. A weight variant gets its own numbered sibling group (`3. Label/Large` and `3.1 Label Strong/Large`), never "Large Strong" inside `3. Label`. The same goes for a new weight of any group (`4.1 Paragraph Strong`). Regroup by renaming styles, never by recreating them, so their ids and bindings survive.
