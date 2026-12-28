"use client"

// Wright Date Picker: the DatePicker from the Figma kit (Date pickers page, DatePicker 2507:7970,
// Type Single | Range × State empty | filled | open). shadcn has no Date Picker component, only examples
// (date-picker-demo, date-picker-range) that put a Calendar in a Popover; this item packages those two examples.
// Source: shadcn-ui/ui@c666d3c (main, 8 Dec 2026) apps/v4/examples/base/date-picker-demo.tsx and
//   date-picker-range.tsx.
// Wright changes:
//   trigger    the Select trigger's outline look instead of shadcn's outline Button (Figma uses Select.Trigger):
//              36 tall, padding 12, gap 8, radius-lg, background-primary + border-secondary with the Skeuo inset,
//              Paragraph/Small, placeholder content-secondary, border-focus + the focus ring while open.
//              Single ends with the chevron (content-primary at 50%), Range starts with a calendar icon.
//   width      212 for Single, as in the example, and 256 for Range, as in Figma: shadcn's 240 cuts off the
//              longest dates in Host Grotesk (set className to change it)
//   popup      the Wright Popover with no padding, so the Calendar (no border of its own) fills it
//   format     "PPP" (December 15th, 2026) for one date and "LLL dd, y" for each end of a range, as shadcn
import * as React from "react"
import { format } from "date-fns"
import { CalendarIcon, ChevronDownIcon } from "lucide-react"
import { type DateRange } from "react-day-picker"

import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { selectTriggerVariants } from "@/components/ui/select"

type TriggerProps = Omit<React.ComponentProps<"button">, "value" | "defaultValue"> & {
  placeholder?: string
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

function useControllable<T>(value: T | undefined, defaultValue: T | undefined, onChange?: (v: T | undefined) => void) {
  const [inner, setInner] = React.useState<T | undefined>(defaultValue)
  const controlled = value !== undefined
  const current = controlled ? value : inner
  const set = React.useCallback(
    (v: T | undefined) => {
      if (!controlled) setInner(v)
      onChange?.(v)
    },
    [controlled, onChange]
  )
  return [current, set] as const
}

function DatePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  open,
  onOpenChange,
  className,
  ...props
}: TriggerProps & {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
}) {
  const [date, setDate] = useControllable(value, defaultValue, onValueChange)

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        data-slot="date-picker-trigger"
        data-size="default"
        data-placeholder={date ? undefined : ""}
        className={cn(selectTriggerVariants({ variant: "outline" }), "w-53", className)}
        {...props}
      >
        <span data-slot="select-value" className="flex flex-1 text-left">
          {date ? format(date, "PPP") : placeholder}
        </span>
        <ChevronDownIcon className="text-foreground size-4 opacity-50 pointer-events-none" />
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar mode="single" selected={date} onSelect={setDate} defaultMonth={date} />
      </PopoverContent>
    </Popover>
  )
}

function DateRangePicker({
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick a date",
  numberOfMonths = 2,
  open,
  onOpenChange,
  className,
  ...props
}: TriggerProps & {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  numberOfMonths?: number
}) {
  const [range, setRange] = useControllable(value, defaultValue, onValueChange)

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        data-slot="date-picker-trigger"
        data-size="default"
        data-placeholder={range?.from ? undefined : ""}
        className={cn(selectTriggerVariants({ variant: "outline" }), "w-64 justify-start", className)}
        {...props}
      >
        <CalendarIcon className="text-foreground size-4 pointer-events-none" />
        <span data-slot="select-value" className="flex flex-1 text-left">
          {range?.from
            ? range.to
              ? `${format(range.from, "LLL dd, y")} - ${format(range.to, "LLL dd, y")}`
              : format(range.from, "LLL dd, y")
            : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="range"
          defaultMonth={range?.from}
          selected={range}
          onSelect={setRange}
          numberOfMonths={numberOfMonths}
        />
      </PopoverContent>
    </Popover>
  )
}

export { DatePicker, DateRangePicker }
