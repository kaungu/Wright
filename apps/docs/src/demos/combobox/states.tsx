"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox"

const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]

function Example(props: { label: string; disabled?: boolean; invalid?: boolean; value?: string; clear?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-xs text-muted-foreground">{props.label}</span>
      <Combobox items={frameworks} disabled={props.disabled} defaultValue={props.value}>
        <ComboboxInput
          className="w-56"
          placeholder="Select a framework"
          aria-label={props.label}
          disabled={props.disabled}
          aria-invalid={props.invalid || undefined}
          showClear={props.clear}
        />
        <ComboboxContent>
          <ComboboxEmpty>No items found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

export default function ComboboxStates() {
  return (
    <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
      <Example label="Placeholder" />
      <Example label="Filled, with clear" value="Next.js" clear />
      <Example label="Invalid" invalid />
      <Example label="Disabled" disabled />
    </div>
  )
}
