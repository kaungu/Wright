# Scripting Figma

Lessons from building the Wright kit through the Figma Plugin API (the Figma connector's `use_figma`). Read them before any script that writes to a Wright file. The design rules are in [figma.md](figma.md).

**Running scripts**
- Batch work into few calls: Figma limits calls per minute and per day. Split page-wide scripts by section, because a call times out after about 60 seconds.
- A call that throws rolls back everything it did. Fix the script and run the whole call again.
- Keep reusable scripts in the Wright repo's `scripts/figma/`.
- Check a write with a fresh read-only script and a screenshot. A screenshot of a large grid can be a stale render, so check the changed card on its own.

**Layout**
- `resize()` resets auto-layout sizing to FIXED, even when it was already set to hug. Set hug (`primaryAxisSizingMode = 'AUTO'`) after resizing.
- `figma.createComponent()` sets `strokesIncludedInLayout = true`, so a 1px stroke makes the component 2px bigger. Set it to `false` on new components.
- A component set can't hold text. Grid labels go in the parent grid frame.
- The relabel script sizes every column to the widest variant. Lay out a set with very different widths by hand, or swap its row and column properties, to stay within 1440.
- Do and don't stages in the doc template are a fixed 306 tall. Grow both when an example is taller.

**Colour**
- A paint returned by `setBoundVariableForPaint` is frozen: setting `opacity` on it afterwards does nothing, silently. Put `opacity` in the paint you pass in, then check it.
- Relabelling or moving variants can leave a set's bound fill drawing black. Bind it again from a white base colour: `setBoundVariableForPaint({ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }, 'color', variable)`.

**Text**
- Labels bound to one text property share their styling. Setting a text style or `textDecoration` on one spreads to every bound label, and binding the property again resets it. Draw a look that belongs to one state (the link Button's hover underline) as its own layer. Afterwards, check that every variant kept its text style.
- After a font or a text style changes, text inside instances keeps its old drawing and width until it is touched. Run `scripts/figma/refresh-instance-text.js`.
- A `fontWeight` that isn't one of the font's named styles (Paragraph's 440) only holds when a number variable is bound to `fontWeight`. With a `fontStyle` variable bound, Figma goes back to the named weight.
- Component descriptions read back HTML-escaped, so writing one back escapes it twice. Write descriptions from clean strings, without `<`, `>` or straight quotes.

**Instances and properties**
- `createInstance()` is for a single component. For a set, pick a variant first.
- Layers hidden by a boolean property don't exist in instances yet. Turn the boolean on, set the nested properties, then set the final value.
- Set `isExposedInstance` only once the nested instance is inside its component.
- A script can't remove a layer inside an instance, though a designer can in the editor. Hide it (`visible = false`); auto-layout closes the gap the same way.
- `findAllWithCriteria` can throw "not a function" on freshly cloned nodes. Use `findAll` there.

**Slots**
- For a slot on every variant of a set, build each variant with a plain auto-layout frame, combine them, add the property once on the set (`set.addComponentProperty(name, 'SLOT', '')`), then set `componentPropertyReferences = { slotContentId, visible }` on each variant's frame. `visible` points at a boolean property, if the slot can be hidden.
- Binding turns the frame into a SLOT node and gives it the property's name. Renaming the frame later renames the property. Find it by `type === 'SLOT'`.
- `variant.createSlot()` works too, but adds its own SLOT property to the set each time, and `editComponentProperty` can't rename it. Point the slot at the set's property and delete the extra one.
- Slots don't survive cloning a variant: they become plain frames and lose every property reference. Rebuild each one on the clone.
- Boolean and text defaults are shared by all variants, so copy that differs per variant goes in exposed nested instances.
- Text in a nested instance's slot can't be bound to the parent's text property. Describe that content in the component description instead.

**Cloning pages**
- `page.clone()` duplicates component sets, and instances on the copy point at the duplicates. Standalone components become instances of the originals instead. Rebuild or delete every cloned component and instance before handing off, so the library never publishes duplicates.

**Checking what a file links to**
- Check styles, variables and explicit modes as well as component instances: a current instance can still carry overrides from an older library.
- Relink main components and their own layers first, then only the layers in an instance's `overrides`. Writing to every nested layer creates overrides nobody asked for.
- For text, read `getStyledTextSegments`. A text node's own `boundVariables` can list old links that no character uses.
