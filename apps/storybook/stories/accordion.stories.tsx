import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../registry/base/accordion/accordion"
import { Grid, figmaUrl } from "./grid"

const items = [
  { value: "a", title: "Is it accessible?", body: "Yes. It adheres to the WAI-ARIA design pattern." },
  { value: "b", title: "Is it styled?", body: "Yes. It comes with default styles that match the other components' aesthetic." },
  { value: "c", title: "Is it animated?", body: "Yes. It's animated by default, but you can disable it if you prefer." },
]

function Example({ multiple, defaultValue }: { multiple?: boolean; defaultValue?: string[] }) {
  return (
    <Accordion className="w-md" multiple={multiple} defaultValue={defaultValue}>
      {items.map((item) => (
        <AccordionItem key={item.value} value={item.value}>
          <AccordionTrigger>{item.title}</AccordionTrigger>
          <AccordionContent>{item.body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}

const pseudo = {
  hover: '[data-force="hover"] [data-slot="accordion-trigger"]',
  focusVisible: '[data-force="focus"] [data-slot="accordion-trigger"]',
}

const meta = {
  title: "Components/Accordion",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2428:2029") },
    docs: {
      description: {
        component: `The Accordion from the Figma kit (Accordions page: Accordion 2428:2029, Accordion.Item 2428:2028, Accordion.Trigger 2428:2011): shadcn's Base UI Accordion with Wright tokens. 48px triggers in 3. Label/Small with a content-secondary chevron (down closed, up open), underlined on hover, the Wright focus ring, a border-opaque line between items and 4. Paragraph/Small panels. Install with \`npx shadcn add kaungu/Wright/accordion\`. [Open in Figma](${figmaUrl("2428:2029")})`,
      },
    },
  },
  args: { multiple: false, defaultValue: ["a"] },
  argTypes: {
    multiple: { control: "boolean", description: "Let more than one item open at a time" },
    defaultValue: { control: "object", description: "Items open at first" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: Story = {}

/** Accordion.Trigger: Open down the side, State across, like the Figma grid. Hover and focus are forced. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Open"
      rows={["false", "true"] as const}
      columnLabel="State"
      columns={["default", "hover", "focus-visible", "disabled"] as const}
      force={(state) => (state === "hover" ? "hover" : state === "focus-visible" ? "focus" : undefined)}
      cell={(open, state) => (
        <Accordion className="w-64" defaultValue={open === "true" ? ["x"] : []}>
          <AccordionItem value="x" disabled={state === "disabled"}>
            <AccordionTrigger>Is it accessible?</AccordionTrigger>
            <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
          </AccordionItem>
        </Accordion>
      )}
    />
  ),
}

/** Several items open at once. */
export const Multiple: Story = { args: { multiple: true, defaultValue: ["a", "b"] } }
