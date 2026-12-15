# Date Picker

The Date Picker from the Figma kit (Date pickers page in the Alpha file: `DatePicker` `2507:7970`, Type Single | Range × State empty | filled | open). shadcn has no Date Picker component, only examples that put a Calendar in a Popover; Wright packages its `date-picker-demo` and `date-picker-range` examples as `DatePicker` and `DateRangePicker`. It installs Calendar, Popover and Select with it.

```bash
npx shadcn add kaungu/Wright/date-picker
```

```tsx
<DatePicker value={date} onValueChange={setDate} />
<DateRangePicker value={range} onValueChange={setRange} />
```

Both work controlled (`value` / `onValueChange`) or uncontrolled (`defaultValue`), take `placeholder` ("Pick a date"), `open` / `onOpenChange`, and pass other props to the trigger button. `DateRangePicker` also takes `numberOfMonths` (2).

| Figma | Code |
|---|---|
| Type Single: 212 wide, chevron at the end | `DatePicker` (`w-53`) |
| Type Range: 240 wide, calendar icon first, two months | `DateRangePicker` (`w-60`) |
| Field: Select.Trigger outline (36, padding 12, gap 8, radius-lg, the Skeuo inset, Paragraph/Small) | `selectTriggerVariants({ variant: "outline" })` from Select. shadcn's example uses an outline Button; Figma uses the Select field, so code does too |
| State empty: placeholder in content-secondary | `data-placeholder` |
| State filled: "December 15th, 2026" / "Dec 18, 2026 - Jan 07, 2027" | date-fns `format(date, "PPP")` / `"LLL dd, y"`, as shadcn |
| State open: border-focus + focus ring; Popover.Popup with no padding, 4 below the field | `data-popup-open`; `PopoverContent className="w-auto p-0" align="start"` |
| Calendar inside, with no border of its own | the Calendar turns transparent inside a popover |

A typed date input (shadcn's `date-picker-input` example) comes later (Ryan, 15 Dec).

Checked against Figma in Storybook: 0 mismatches.
