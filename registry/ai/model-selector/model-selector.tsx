"use client"

// Model Selector from shadcn's AI Elements, built from Wright's components.
// Figma: Wright UI Kit — Alpha, Model selector page (ModelSelector 2712:3432, ModelSelector.Menu 2712:3302).
// Source: shadcn-ui/ui@3f0c4ac (main, 24 Dec 2026) apps/v4/examples/base/model-selector-demo.tsx.
// shadcn ships this as an example to copy. Wright packs it as a component with the Figma names and props:
//   groups   one group per provider, with a line between them; one group is enough for effort
//   label    a word before the value in content-secondary, such as Effort
import * as React from "react"
import { ChevronDownIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { FancyButton } from "@/components/ui/fancy-button"

type ModelSelectorGroup = {
  label: string
  options: { value: string; label: string; disabled?: boolean }[]
}

function ModelSelector({
  groups,
  value,
  defaultValue,
  onValueChange,
  label,
  open,
  defaultOpen,
  onOpenChange,
  side,
  align = "start",
  "aria-label": ariaLabel = label ?? "Model",
  ...props
}: Omit<React.ComponentProps<typeof FancyButton>, "value" | "defaultValue"> &
  Pick<
    React.ComponentProps<typeof DropdownMenu>,
    "open" | "defaultOpen" | "onOpenChange"
  > &
  Pick<React.ComponentProps<typeof DropdownMenuContent>, "side" | "align"> & {
    groups: ModelSelectorGroup[]
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    label?: string
  }) {
  const [ownValue, setOwnValue] = React.useState(
    defaultValue ?? groups[0]?.options[0]?.value
  )
  const current = value ?? ownValue
  const currentLabel = groups
    .flatMap((group) => group.options)
    .find((option) => option.value === current)?.label

  return (
    <DropdownMenu
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
    >
      <DropdownMenuTrigger
        render={
          <FancyButton
            variant="outline"
            size="xs"
            shape="pill"
            aria-label={`${ariaLabel}: ${currentLabel ?? "none"}`}
            {...props}
          />
        }
      >
        <span>
          {label && <span className="text-muted-foreground">{label} </span>}
          {currentLabel}
        </span>
        <ChevronDownIcon />
      </DropdownMenuTrigger>
      <DropdownMenuContent side={side} align={align} className="w-64">
        <DropdownMenuRadioGroup
          value={current}
          onValueChange={(nextValue: string) => {
            setOwnValue(nextValue)
            onValueChange?.(nextValue)
          }}
        >
          {groups.map((group, index) => (
            <React.Fragment key={group.label}>
              {index > 0 && <DropdownMenuSeparator />}
              <DropdownMenuGroup>
                <DropdownMenuLabel>{group.label}</DropdownMenuLabel>
                {group.options.map((option) => (
                  <DropdownMenuRadioItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                    closeOnClick
                  >
                    {option.label}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuGroup>
            </React.Fragment>
          ))}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ModelSelector, type ModelSelectorGroup }
