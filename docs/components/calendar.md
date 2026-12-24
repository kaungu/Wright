# Calendar

shadcn's Calendar (built on `react-day-picker` 9, vega) in the kit's look, from the Figma kit (Calendars page in the Alpha file: `Calendar` `2506:4240` Type Single | Range | Dropdown with Show border, `Calendar.Month` `2506:3605`, `Calendar.Caption` `2506:2681`, `Calendar.Nav` `2506:2605`, `Calendar.Weekday` `2506:2497`, `Calendar.Day` `2506:2486`).

```bash
npx shadcn add kaungu/Wright/calendar
```

```tsx
const [date, setDate] = React.useState<Date | undefined>(new Date())

<Calendar mode="single" selected={date} onSelect={setDate} className="rounded-lg border border-border" />
```

| Figma | Code |
|---|---|
| Type Single / Range / Dropdown | `mode="single"`, `mode="range"` with `numberOfMonths={2}`, `captionLayout="dropdown"` |
| Show border | the docs example's `className="rounded-lg border border-border"` |
| Padding 12, months 16 apart, rows 8 apart | `p-3`, `gap-4`, `mt-2` (upstream) |
| Caption: 3. Label/Small between two 32 nav buttons (radius-md, background-hover on hover) | `text-label-sm`; the Wright ghost Fancy button at `size-8 rounded-md` |
| Dropdowns: 32 tall, the Input look, Label/Small with a 16px content-secondary chevron, 6 apart | `dropdown_root` and `caption_label` classes |
| Weekday: 4. Paragraph/X Small, content-secondary | `text-paragraph-xs text-muted-foreground` |
| Day: 32, radius-md, 4. Paragraph/Small | `CalendarDayButton` (`text-paragraph-sm`) |
| Day hover / today | background-hover / background-tertiary (`bg-accent` / `bg-muted`) |
| Day selected, range start, range end | background-inverse-primary with content-inverse-primary (`bg-primary text-primary-foreground`) |
| Day range middle | the background-tertiary band, **square at week edges** (Ryan, 15 Dec; shadcn rounds the band's ends at the start and end of a week) |
| Day outside / disabled | content-secondary / content-secondary at 50% |
| Focus | the Wright focus ring on the focused day and the dropdowns |

Week numbers, booked dates and time inputs (shadcn examples) work in code but are not in the kit yet (Ryan, 15 Dec).

Checked against Figma in Storybook: 0 mismatches.
