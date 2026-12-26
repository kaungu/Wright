import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRight, Check, Plus } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { Button } from "@/button/button"
import { Spinner } from "@/spinner/spinner"

import { Grid, figmaUrl } from "./grid"

const variants = ["default", "brand", "secondary", "outline", "ghost", "destructive", "link"] as const
const states = ["Default", "Hover", "Pressed", "Focus", "Disabled", "Loading", "Error"] as const
const sizes = ["xs", "sm", "md", "lg"] as const
const sizeNames = { xs: "X Small", sm: "Small", md: "Medium", lg: "Large" } as const
const iconSize = { xs: "icon-xs", sm: "icon-sm", md: "icon-md", lg: "icon-lg" } as const
const brands = ["blue", "red", "orange", "yellow", "green", "purple"] as const
const icons = { none: null, plus: <Plus />, check: <Check />, "arrow-right": <ArrowRight /> }

type State = (typeof states)[number]
const sizeName = (value: string) =>
  value in sizeNames ? `${sizeNames[value as keyof typeof sizeNames]} · ${value}` : value

// Hover, Pressed (:active) and Focus (:focus-visible) are forced with the pseudo-states addon, one
// state per column as on the Figma page. In a browser a pressed button is also hovered.
const forceState = (state: State) =>
  state === "Hover" ? "hover" : state === "Pressed" ? "active" : state === "Focus" ? "focus" : undefined
const button = (state: string) => `[data-force="${state}"] [data-slot="button"]`
const pseudo = {
  hover: button("hover"),
  active: button("active"),
  focusVisible: button("focus"),
}

function StatefulButton({
  state,
  children,
  ...props
}: ComponentProps<typeof Button> & { state: State; children: ReactNode }) {
  return (
    <Button
      {...props}
      disabled={state === "Disabled" || state === "Loading"}
      aria-invalid={state === "Error" || undefined}
    >
      {state === "Loading" && <Spinner />}
      {children}
    </Button>
  )
}

type PlaygroundArgs = ComponentProps<typeof Button> & {
  label: string
  loading: boolean
  error: boolean
  iconStart: keyof typeof icons
  iconEnd: keyof typeof icons
}

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    design: { type: "figma", url: figmaUrl("2863:8792") },
    docs: {
      description: {
        component: `The standard, flat Button from the Figma kit (Buttons page, set 2863:8792), built on Base UI. Install with \`npx shadcn add kaungu/Wright/button\`. [Open in Figma](${figmaUrl("2863:8792")})\n\nUse the **Theme** and **Brand** switches in the toolbar to check light, dark and every brand colour.`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "docked", "icon-xs", "icon-sm", "icon-md", "icon-lg"],
    },
    shape: { control: "inline-radio", options: ["rectangle", "pill"] },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

/** Change every prop live in the Controls panel. Loading and Error are the Figma states of the same names. */
export const Playground: StoryObj<PlaygroundArgs> = {
  args: {
    variant: "default",
    size: "sm",
    shape: "rectangle",
    label: "Button",
    disabled: false,
    loading: false,
    error: false,
    iconStart: "none",
    iconEnd: "none",
  },
  parameters: {
    controls: {
      include: ["variant", "size", "shape", "label", "disabled", "loading", "error", "iconStart", "iconEnd"],
    },
  },
  argTypes: {
    label: { control: "text" },
    loading: { control: "boolean", description: "Spinner before the label, button disabled" },
    error: { control: "boolean", description: "Sets aria-invalid: the red error ring" },
    iconStart: { control: "select", options: Object.keys(icons) },
    iconEnd: { control: "select", options: Object.keys(icons) },
  },
  render: ({ label, loading, error, iconStart, iconEnd, disabled, ...props }) => (
    <Button {...props} disabled={disabled || loading} aria-invalid={error || undefined}>
      {loading ? <Spinner /> : icons[iconStart]}
      {!props.size?.startsWith("icon") && label}
      {props.size?.startsWith("icon") && !loading && !icons[iconStart] && <Plus />}
      {icons[iconEnd]}
    </Button>
  ),
}

/** Every variant in every state (Figma calls default neutral), at Small Rectangle, like the Figma Buttons page. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="State"
      columns={states}
      force={forceState}
      cell={(variant, state) => (
        <StatefulButton variant={variant} state={state}>
          Button
        </StatefulButton>
      )}
    />
  ),
}

/** Every size in every shape. Square and Circle are the icon sizes. Pick the variant in Controls. */
export const SizesAndShapes: Story = {
  args: { variant: "default" },
  render: ({ variant }) => (
    <Grid
      rowLabel="Size"
      rows={sizes}
      columnLabel="Shape"
      columns={["Rectangle", "Pill", "Square", "Circle", "With icons"] as const}
      name={sizeName}
      cell={(size, shape) => {
        if (shape === "Square" || shape === "Circle")
          return (
            <Button variant={variant} size={iconSize[size]} shape={shape === "Circle" ? "pill" : "rectangle"} aria-label="Add">
              <Plus />
            </Button>
          )
        return (
          <Button variant={variant} size={size} shape={shape === "Pill" ? "pill" : "rectangle"}>
            {shape === "With icons" && <Plus />}
            {sizeNames[size]}
            {shape === "With icons" && <ArrowRight />}
          </Button>
        )
      }}
    />
  ),
}

/** The Docked size fills its container. */
export const Docked: Story = {
  args: { variant: "brand" },
  render: ({ variant }) => (
    <div className="flex max-w-sm flex-col gap-4">
      <Button variant={variant} size="docked">
        Continue
      </Button>
      <StatefulButton variant={variant} size="docked" state="Loading">
        Continue
      </StatefulButton>
    </div>
  ),
}

/** The brand variant in all six brand colours (Figma collection 8. Brand colour). */
export const BrandColours: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Brand colour"
      rows={brands}
      columnLabel="State"
      columns={states}
      force={forceState}
      cell={(brand, state) => (
        <div data-brand={brand}>
          <StatefulButton variant="brand" state={state}>
            Button
          </StatefulButton>
        </div>
      )}
    />
  ),
}

/**
 * Default and secondary are pinned to Neutral and destructive to Danger, so a parent's Intent doesn't change
 * them. Set data-intent on the button itself to recolour default and secondary.
 */
export const Intent: Story = {
  render: () => (
    <Grid
      rowLabel="data-intent on"
      rows={["Parent", "Button"] as const}
      columnLabel="Variant"
      columns={["default", "secondary", "destructive"] as const}
      cell={(where, variant) =>
        where === "Parent" ? (
          <div data-intent="success">
            <Button variant={variant}>Button</Button>
          </div>
        ) : (
          <Button variant={variant} data-intent={variant === "destructive" ? "danger" : "success"}>
            Button
          </Button>
        )
      }
    />
  ),
}

/** Loading in every size: the spinner takes the label colour and the button's icon size. */
export const Loading: Story = {
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={variants}
      columnLabel="Size"
      columns={sizes}
      name={sizeName}
      cell={(variant, size) => (
        <div className="flex gap-3">
          <StatefulButton variant={variant} size={size} state="Loading">
            {sizeNames[size]}
          </StatefulButton>
          <Button variant={variant} size={iconSize[size]} disabled aria-label="Loading">
            <Spinner />
          </Button>
        </div>
      )}
    />
  ),
}
