import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowRight, Check, Plus } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { FancyButton } from "@/fancy-button/fancy-button"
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
}: ComponentProps<typeof FancyButton> & { state: State; children: ReactNode }) {
  return (
    <FancyButton
      {...props}
      disabled={state === "Disabled" || state === "Loading"}
      aria-invalid={state === "Error" || undefined}
    >
      {state === "Loading" && <Spinner />}
      {children}
    </FancyButton>
  )
}

type PlaygroundArgs = ComponentProps<typeof FancyButton> & {
  label: string
  loading: boolean
  error: boolean
  iconStart: keyof typeof icons
  iconEnd: keyof typeof icons
}

const meta = {
  title: "Components/Fancy button",
  component: FancyButton,
  parameters: {
    design: { type: "figma", url: figmaUrl("49:182") },
    docs: {
      description: {
        component: `The Fancy button from the Figma kit (Buttons page, set 49:182), the raised button with gradients and bevels, built on Base UI. It was called Button until kit v0.32.0. Install with \`npx shadcn add kaungu/Wright/fancy-button\`. [Open in Figma](${figmaUrl("49:182")})\n\nUse the **Theme** and **Brand** switches in the toolbar to check light, dark and every brand colour.`,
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
} satisfies Meta<typeof FancyButton>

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
    <FancyButton {...props} disabled={disabled || loading} aria-invalid={error || undefined}>
      {loading ? <Spinner /> : icons[iconStart]}
      {!props.size?.startsWith("icon") && label}
      {props.size?.startsWith("icon") && !loading && !icons[iconStart] && <Plus />}
      {icons[iconEnd]}
    </FancyButton>
  ),
}

/** Every variant in every state, at Small Rectangle, like the Figma Buttons page. */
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
            <FancyButton variant={variant} size={iconSize[size]} shape={shape === "Circle" ? "pill" : "rectangle"} aria-label="Add">
              <Plus />
            </FancyButton>
          )
        return (
          <FancyButton variant={variant} size={size} shape={shape === "Pill" ? "pill" : "rectangle"}>
            {shape === "With icons" && <Plus />}
            {sizeNames[size]}
            {shape === "With icons" && <ArrowRight />}
          </FancyButton>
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
      <FancyButton variant={variant} size="docked">
        Continue
      </FancyButton>
      <StatefulButton variant={variant} size="docked" state="Loading">
        Continue
      </StatefulButton>
    </div>
  ),
}

/** The glow in the top left keeps its size, and a faint trail runs along the rest of a wide button. */
export const Widths: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["default", "brand"] as const).map((variant) => (
        <div key={variant} className="flex flex-wrap items-center gap-4">
          <FancyButton variant={variant} size="md">
            Continue
          </FancyButton>
          <FancyButton variant={variant} size="md" className="w-80">
            Continue
          </FancyButton>
          <FancyButton variant={variant} size="md" className="w-160">
            Continue
          </FancyButton>
        </div>
      ))}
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
          <FancyButton variant={variant} size={iconSize[size]} disabled aria-label="Loading">
            <Spinner />
          </FancyButton>
        </div>
      )}
    />
  ),
}
