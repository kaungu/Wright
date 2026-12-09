import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, CopyIcon, PlusIcon, SearchIcon } from "lucide-react"

import { Kbd } from "../../../registry/base/kbd/kbd"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
} from "../../../registry/base/input-group/input-group"
import { Grid, figmaUrl } from "./grid"

const addons = ["inline-start", "inline-end", "inline-both", "block-end"] as const
const states = ["Default", "Focus", "Disabled", "Invalid"] as const
const pseudo = { focusVisible: '[data-force="focus"] [data-slot="input-group-control"]' }

function Example({ addon, state }: { addon: (typeof addons)[number]; state: (typeof states)[number] }) {
  const control = { disabled: state === "Disabled", "aria-invalid": state === "Invalid" || undefined }
  return (
    <InputGroup className="w-80" data-disabled={state === "Disabled" ? "true" : undefined}>
      {addon === "block-end" ? (
        <>
          <InputGroupTextarea placeholder="Ask, search or chat…" {...control} />
          <InputGroupAddon align="block-end">
            <InputGroupText>0 / 280</InputGroupText>
          </InputGroupAddon>
        </>
      ) : (
        <>
          <InputGroupInput placeholder={addon === "inline-both" ? "100" : "Search…"} {...control} />
          {addon === "inline-start" && (
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
          )}
          {addon === "inline-end" && (
            <InputGroupAddon align="inline-end">
              <InputGroupText>12 results</InputGroupText>
            </InputGroupAddon>
          )}
          {addon === "inline-both" && (
            <>
              <InputGroupAddon>
                <InputGroupText>$</InputGroupText>
              </InputGroupAddon>
              <InputGroupAddon align="inline-end">
                <InputGroupButton>USD</InputGroupButton>
              </InputGroupAddon>
            </>
          )}
        </>
      )}
    </InputGroup>
  )
}

const meta = {
  title: "Components/Input Group",
  component: InputGroup,
  parameters: {
    design: { type: "figma", url: figmaUrl("2207:1964") },
    docs: {
      description: {
        component: `shadcn's Input Group in Wright's Input look (Input groups page, set 2207:1964): icons, text, buttons or a Kbd as inline or block addons around an Input or Textarea, with one focus and invalid ring for the whole group. Install with \`npx shadcn add kaungu/Wright/input-group\`. [Open in Figma](${figmaUrl("2207:1964")})`,
      },
    },
  },
} satisfies Meta<typeof InputGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Playground: StoryObj<{ addon: (typeof addons)[number]; state: (typeof states)[number] }> = {
  args: { addon: "inline-start", state: "Default" },
  argTypes: { addon: { control: "inline-radio", options: addons }, state: { control: "inline-radio", options: states } },
  render: (args) => <Example {...args} />,
}

/** Every addon layout in every state, like the Figma grid. Focus is forced with the pseudo-states addon. */
export const States: Story = {
  parameters: { pseudo },
  render: () => (
    <Grid
      rowLabel="Addon"
      rows={addons}
      columnLabel="State"
      columns={states}
      force={(state) => (state === "Focus" ? "focus" : undefined)}
      cell={(addon, state) => <Example addon={addon} state={state} />}
    />
  ),
}

/** InputGroup.Button sizes (xs with its 12px icon, sm, icon-xs, icon-sm), a Kbd hint and a block-start addon. */
export const Addons: Story = {
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <InputGroup>
        <InputGroupInput placeholder="https://wright.dev" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton size="icon-xs" aria-label="Copy">
            <CopyIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search…" />
        <InputGroupAddon align="inline-end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupTextarea placeholder="Ask, search or chat…" />
        <InputGroupAddon align="block-end">
          <InputGroupButton size="icon-sm" aria-label="Add">
            <PlusIcon />
          </InputGroupButton>
          <InputGroupButton size="sm" className="ml-auto">
            Auto
          </InputGroupButton>
          <InputGroupButton size="icon-xs" variant="default" aria-label="Send">
            <ArrowUpIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon align="block-start">
          <InputGroupText>script.js</InputGroupText>
          <InputGroupButton size="xs" className="ml-auto">
            <CopyIcon />
            Copy
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupTextarea placeholder="console.log('hello')" />
      </InputGroup>
    </div>
  ),
}
