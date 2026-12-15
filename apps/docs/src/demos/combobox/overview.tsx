"use client"

import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"

const countries = [
  "Botswana", "Egypt", "Ethiopia", "Ghana", "Kenya", "Morocco", "Namibia",
  "Nigeria", "Rwanda", "Senegal", "South Africa", "Tanzania", "Uganda", "Zambia",
]

export default function ComboboxOverview() {
  return (
    <Combobox items={countries}>
      <ComboboxInput className="w-64" placeholder="Search countries" aria-label="Country" />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}
