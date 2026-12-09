import type { Meta, StoryObj } from "@storybook/react-vite"

import { Label } from "../../../registry/base/label/label"
import { Switch } from "../../../registry/wright/switch/switch"
import { Grid, figmaUrl } from "./grid"

const styles = ["classic", "skeuomorphic"] as const
const thumbs = ["circle", "oval"] as const
const sizes = ["default", "sm"] as const
const rows = styles.flatMap((style) => thumbs.flatMap((thumb) => sizes.map((size) => `${style} · ${thumb} · ${size}` as const)))
const states = ["Off", "On", "Focus", "Disabled off", "Disabled on"] as const
const brands = ["blue", "red", "orange", "yellow", "green", "purple"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="switch"]' }
const sizeName = (size: string) => (size === "sm" ? "X Small · sm" : "Small · default")

function Cell({ row, state, theme = "default" }: { row: string; state: (typeof states)[number]; theme?: "default" | "brand" }) {
  const [variant, thumb, size] = row.split(" · ") as [(typeof styles)[number], (typeof thumbs)[number], (typeof sizes)[number]]
  return (
    <Switch
      variant={variant}
      thumb={thumb}
      size={size}
      theme={theme}
      defaultChecked={state === "On" || state === "Disabled on"}
      disabled={state.startsWith("Disabled")}
      aria-label={`${row} ${state}`}
    />
  )
}

const meta = {
  title: "Components/Switch",
  component: Switch,
  parameters: {
    design: { type: "figma", url: figmaUrl("113:50") },
    docs: {
      description: {
        component: `shadcn's Switch (Base UI) with the Figma kit's four properties (Switches page, set 113:50): **theme** default or brand (Type), **variant** classic or skeuomorphic (Style), **thumb** circle or oval, **size** default (Small) or sm (X Small). Colours come from the Switch tokens (collection 7. Switch); brand follows the Brand switch in the toolbar. Install with \`npx shadcn add kaungu/Wright/switch\`. [Open in Figma](${figmaUrl("113:50")})`,
      },
    },
  },
  argTypes: {
    variant: { control: "inline-radio", options: styles },
    thumb: { control: "inline-radio", options: thumbs },
    size: { control: "inline-radio", options: sizes },
    theme: { control: "inline-radio", options: ["default", "brand"] },
  },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

/** One switch with its label. */
export const Playground: Story = {
  args: { variant: "classic", thumb: "circle", size: "default", theme: "default", defaultChecked: true, disabled: false },
  render: (args) => (
    <div className="flex items-center gap-2">
      <Switch id="playground" {...args} />
      <Label htmlFor="playground">Airplane mode</Label>
    </div>
  ),
}

/** Style, thumb and size down the side, states across (Type default). Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Style · Thumb · Size"
      rows={rows}
      columnLabel="State"
      columns={states}
      name={(value) => (value.includes(" · ") ? value.replace(/(default|sm)$/, (s) => sizeName(s)) : value)}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(row, state) => <Cell row={row} state={state === "Focus" ? "On" : state} />}
    />
  ),
}

/** The same grid with Type brand: the on track takes the brand colour from the toolbar. */
export const Brand: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Style · Thumb · Size"
      rows={rows}
      columnLabel="State"
      columns={states}
      name={(value) => (value.includes(" · ") ? value.replace(/(default|sm)$/, (s) => sizeName(s)) : value)}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(row, state) => <Cell row={row} state={state === "Focus" ? "On" : state} theme="brand" />}
    />
  ),
}

/** Type brand, checked, in all six brand colours (Figma collection 8. Brand colour). */
export const BrandColours: Story = {
  render: () => (
    <Grid
      rowLabel="Brand colour"
      rows={brands}
      columnLabel="Style"
      columns={styles}
      cell={(brand, style) => (
        <div data-brand={brand}>
          <Switch theme="brand" variant={style} defaultChecked aria-label={`${brand} ${style}`} />
        </div>
      )}
    />
  ),
}
