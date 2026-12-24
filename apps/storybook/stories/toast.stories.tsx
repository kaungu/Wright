import type { Meta, StoryObj } from "@storybook/react-vite"
import { useEffect } from "react"

import { FancyButton } from "@/fancy-button/fancy-button"

import { Toaster, createToastManager, toast } from "../../../registry/base/toast/toast"
import { figmaUrl } from "./grid"

type Type = "default" | "success" | "info" | "warning" | "error" | "loading"
type Args = { type: Type; title: string; description: string; showAction: boolean }

function Example({ type, title, description, showAction }: Args) {
  function show() {
    const id = toast.add({
      type: type === "default" ? undefined : type,
      title,
      description,
      actionProps: showAction ? { children: "Undo", onClick: () => toast.close(id) } : undefined,
    })
  }
  return (
    <Toaster>
      <FancyButton variant="outline" onClick={show}>
        Show Toast
      </FancyButton>
    </Toaster>
  )
}

/** Every Figma Type at once, kept open and spread out (the viewport expands on hover in use). */
function AllTypes({ showAction }: { showAction: boolean }) {
  const manager = createToastManager()
  useEffect(() => {
    const types: Type[] = ["loading", "error", "warning", "info", "success", "default"]
    for (const type of types) {
      manager.add({
        type: type === "default" ? undefined : type,
        title: "Event created",
        description: "Sunday, December 3 at 9:00 AM",
        timeout: 0,
        actionProps: showAction ? { children: "Undo" } : undefined,
      })
    }
  }, [manager, showAction])
  return <Toaster toastManager={manager} limit={6} />
}

const meta = {
  title: "Components/Toast",
  component: Example,
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: figmaUrl("2449:1922") },
    docs: {
      description: {
        component: `The Toast from the Figma kit (Toasts page: Toast 2449:1922, Viewport 2449:1993): shadcn's Base UI Toast (shadcn's Base docs use it instead of Sonner) with Wright tokens. A 384 background-elevated card, radius-2xl, Shadow/LG and a border-opaque border, 16 padding and 12 gap, a Label/Small title over a Paragraph/Small description, a 16 icon per Type (content-negative for error, spinning for loading), an optional outline action and a ghost 36 close button. Toasts stack bottom right, 12 apart when expanded. Add \`<Toaster>\` once and call \`toast.add({ title, description, type })\`. Install with \`npx shadcn add kaungu/Wright/toast\`. [Open in Figma](${figmaUrl("2449:1922")})`,
      },
    },
  },
  args: { type: "default", title: "Event created", description: "Sunday, December 3 at 9:00 AM", showAction: true },
  argTypes: {
    type: { control: "select", options: ["default", "success", "info", "warning", "error", "loading"], description: "Figma Type" },
    title: { control: "text", description: "Figma Title" },
    description: { control: "text", description: "Figma Description" },
    showAction: { control: "boolean", description: "Figma Show action" },
  },
} satisfies Meta<typeof Example>

export default meta
type Story = StoryObj<typeof meta>

/** Click the button to add a toast. */
export const Playground: Story = {
  render: (args) => (
    <div className="flex min-h-[28rem] items-start justify-center pt-8">
      <Example {...args} />
    </div>
  ),
}

/** The six Figma Types, stacked. Hover the stack to expand it, as Figma's Viewport Expanded. */
export const Types: Story = {
  render: (args) => (
    <div className="min-h-[40rem]">
      <AllTypes showAction={args.showAction} />
    </div>
  ),
}
