import type { Meta, StoryObj } from "@storybook/react-vite"

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../../registry/base/resizable/resizable"
import { figmaUrl } from "./grid"

type Layout = "Horizontal" | "Vertical" | "Nested"

function Pane({ label }: { label: string }) {
  return (
    <div className="flex h-full items-center justify-center p-6">
      <span className="text-label-md text-foreground">{label}</span>
    </div>
  )
}

/** Figma's Resizable.PanelGroup layouts, built like shadcn's docs examples. The group fills its parent
 *  (react-resizable-panels sets height: 100%), so the 384 × 200 frame sets the size. */
function Example(props: { layout: Layout; withHandle: boolean }) {
  return (
    <div className="h-50 w-96">
      <Group {...props} />
    </div>
  )
}

function Group({ layout, withHandle }: { layout: Layout; withHandle: boolean }) {
  if (layout === "Vertical")
    return (
      <ResizablePanelGroup orientation="vertical" className="rounded-lg border border-border">
        <ResizablePanel defaultSize="25%">
          <Pane label="Header" />
        </ResizablePanel>
        <ResizableHandle withHandle={withHandle} />
        <ResizablePanel defaultSize="75%">
          <Pane label="Content" />
        </ResizablePanel>
      </ResizablePanelGroup>
    )
  if (layout === "Nested")
    return (
      <ResizablePanelGroup orientation="horizontal" className="rounded-lg border border-border">
        <ResizablePanel defaultSize="50%">
          <Pane label="One" />
        </ResizablePanel>
        <ResizableHandle withHandle={withHandle} />
        <ResizablePanel defaultSize="50%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="25%">
              <Pane label="Two" />
            </ResizablePanel>
            <ResizableHandle withHandle={withHandle} />
            <ResizablePanel defaultSize="75%">
              <Pane label="Three" />
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    )
  return (
    <ResizablePanelGroup orientation="horizontal" className="rounded-lg border border-border">
      <ResizablePanel defaultSize="25%">
        <Pane label="Sidebar" />
      </ResizablePanel>
      <ResizableHandle withHandle={withHandle} />
      <ResizablePanel defaultSize="75%">
        <Pane label="Content" />
      </ResizablePanel>
    </ResizablePanelGroup>
  )
}

const meta = {
  title: "Components/Resizable",
  component: Example,
  parameters: {
    design: { type: "figma", url: figmaUrl("2512:2590") },
    docs: {
      description: {
        component: `shadcn's Resizable (react-resizable-panels) from the Figma kit (Resizables page, PanelGroup 2512:2590): a 1px border-opaque handle with a 4px hit area and an optional 4 × 24 grip, and a 1px border-focus ring when the handle has keyboard focus (use the arrow keys). Upstream already uses Wright's tokens, so the code is shadcn's. Install with \`npx shadcn add kaungu/Wright/resizable\`. [Open in Figma](${figmaUrl("2512:2590")})`,
      },
    },
  },
  args: { layout: "Horizontal", withHandle: true },
  argTypes: {
    layout: { control: "inline-radio", options: ["Horizontal", "Vertical", "Nested"], description: "Figma Layout" },
    withHandle: { control: "boolean", description: "Figma With handle" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Drag the handle, or focus it with Tab and use the arrow keys. */
export const Playground: Story = {}

/** Figma's three layouts, with and without the grip. */
export const Layouts: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-6">
      {(["Horizontal", "Vertical", "Nested"] as const).map((layout) => (
        <div key={layout} className="flex w-96 flex-col gap-3">
          <p className="text-label-sm-strong text-foreground">{layout}</p>
          <Example layout={layout} withHandle />
          <Example layout={layout} withHandle={false} />
        </div>
      ))}
    </div>
  ),
}

/** Light and dark side by side. */
export const LightAndDark: Story = {
  render: () => (
    <div className="flex gap-6">
      {(["light", "dark"] as const).map((mode) => (
        <div key={mode} className={`${mode} w-104 rounded-xl bg-background p-4`}>
          <Example layout="Nested" withHandle />
        </div>
      ))}
    </div>
  ),
}
