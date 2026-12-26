import * as React from "react"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { ArrowUpIcon, SmileIcon } from "lucide-react"
import { userEvent, waitFor } from "storybook/test"

import { Button } from "@/button/button"
import { FancyButton } from "@/fancy-button/fancy-button"

import {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerContent,
  EmojiPickerFooter,
  EmojiPickerHeader,
  EmojiPickerItem,
  EmojiPickerList,
  EmojiPickerPanel,
  EmojiPickerSearch,
  EmojiPickerTrigger,
  type EmojiPickerGif,
  type EmojiPickerLoadGifs,
  type EmojiPickerProps,
} from "../../../registry/wright/emoji-picker/emoji-picker"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "../../../registry/base/input-group/input-group"
import { Grid, figmaUrl } from "./grid"

const recent = ["😂", "❤️", "🥹", "🥳", "🥰", "💦", "💗", "⚡", "🌸", "🌹", "🤓", "🥲", "👀", "🙌", "👍", "🔥", "🎉", "🙏"]

const gifs: EmojiPickerGif[] = [
  { id: "owls", title: "Two young owls on a branch", src: new URL("./gifs/owls.jpg", import.meta.url).href, width: 328, height: 192 },
  { id: "puffin", title: "Puffin looking to the side", src: new URL("./gifs/puffin.jpg", import.meta.url).href, width: 232, height: 192 },
  { id: "marmot", title: "Marmot looking up", src: new URL("./gifs/marmot.jpg", import.meta.url).href, width: 232, height: 192 },
  { id: "penguins", title: "Two penguins on a rock", src: new URL("./gifs/penguins.jpg", import.meta.url).href, width: 328, height: 192 },
  { id: "squirrel", title: "Red squirrel eating", src: new URL("./gifs/squirrel.jpg", import.meta.url).href, width: 280, height: 192 },
  { id: "cat", title: "Black and white cat in the grass", src: new URL("./gifs/cat.jpg", import.meta.url).href, width: 280, height: 192 },
]

/** Stands in for GIPHY: the six photos for everything, and nothing for "qwerty". */
const loadGifs: EmojiPickerLoadGifs = async ({ search }) => (search === "qwerty" ? [] : gifs)

const meta = {
  title: "Components/Emoji Picker",
  component: EmojiPicker,
  parameters: {
    design: { type: "figma", url: figmaUrl("2764:24607") },
    docs: {
      description: {
        component: `The Emoji picker from the Figma kit (Emoji pickers page, EmojiPicker 2764:24607), a Wright addition: shadcn has none. 320 wide, with search and icon-only category tabs on top, a 256-tall list, and a footer that switches between Emojis and GIFs and holds the skin tone. The emojis are the device's own, so they look different from Figma's. The GIFs here are six photos standing in for GIPHY. Install with \`npx shadcn add kaungu/Wright/emoji-picker\`. [Open in Figma](${figmaUrl("2764:24607")})\n\nThe popup opens in a layer above the page, so check it with the Theme switch on **Light** or **Dark**. On a screen under 768 wide it opens as a Drawer.`,
      },
    },
  },
} satisfies Meta<typeof EmojiPicker>

export default meta
type Story = StoryObj<typeof meta>

/** The emoji list loads on first use, so wait for it before a visual test takes its picture. */
const ready = () =>
  waitFor(() => {
    if (!document.querySelector("[data-slot=emoji-picker-item]")) throw new Error("Emojis are still loading")
  })

function Panel({ header, ...props }: EmojiPickerProps & { header?: boolean }) {
  return (
    <EmojiPicker recent={recent} loadGifs={loadGifs} {...props}>
      <EmojiPickerPanel>
        {header && (
          <EmojiPickerHeader title="Update your status" description="Pick an emoji to show by your name." />
        )}
        <EmojiPickerSearch />
        <EmojiPickerCategories />
        <EmojiPickerList />
        <EmojiPickerFooter />
      </EmojiPickerPanel>
    </EmojiPicker>
  )
}

function MessageBox({ defaultOpen, onEmojiSelect, ...props }: EmojiPickerProps) {
  const [text, setText] = React.useState("That’s great news")
  const bar = React.useRef<HTMLDivElement>(null)
  const input = React.useRef<HTMLInputElement>(null)
  return (
    <div ref={bar} className="flex w-80 gap-2">
      <InputGroup>
        <InputGroupAddon>
          <EmojiPicker
            loadGifs={loadGifs}
            defaultOpen={defaultOpen}
            onEmojiSelect={(picked) => {
              setText((current) => `${current} ${picked.emoji}`)
              onEmojiSelect?.(picked)
            }}
            {...props}
          >
            <EmojiPickerTrigger
              render={<InputGroupButton size="icon-xs" aria-label="Add an emoji or a GIF" />}
            >
              <SmileIcon />
            </EmojiPickerTrigger>
            {/* Lined up with the whole bar, 12 above it, and the same width. */}
            <EmojiPickerContent anchor={bar} side="top" align="start" sideOffset={12} finalFocus={input}>
              <EmojiPickerSearch />
              <EmojiPickerCategories />
              <EmojiPickerList />
              <EmojiPickerFooter />
            </EmojiPickerContent>
          </EmojiPicker>
        </InputGroupAddon>
        <InputGroupInput
          ref={input}
          aria-label="Message"
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
      </InputGroup>
      <FancyButton size="icon-sm" aria-label="Send">
        <ArrowUpIcon />
      </FancyButton>
    </div>
  )
}

/** In a message box. The smiley opens the picker, picking adds the emoji and puts the cursor back in the message. Your recent emojis and skin tone are remembered in this browser. */
export const Playground: Story = {
  parameters: { chromatic: { disableSnapshot: true } },
  render: (args) => (
    <div className="flex min-h-[500px] items-end justify-center">
      <MessageBox {...args} />
    </div>
  ),
}

/** Variant down the side, View across, like the Figma page. These are shown without the popup, with EmojiPickerPanel. */
export const Variants: Story = {
  play: ready,
  render: () => (
    <Grid
      rowLabel="Variant"
      rows={["Default", "With header"]}
      columnLabel="View"
      columns={["Emojis", "GIFs"]}
      cell={(variant, view) => (
        <Panel header={variant === "With header"} defaultView={view === "GIFs" ? "gifs" : "emojis"} />
      )}
    />
  ),
}

/** One emoji in each state. Hover and focus are forced with the pseudo-states addon. */
export const ItemStates: Story = {
  parameters: {
    design: { type: "figma", url: figmaUrl("2764:20861") },
    pseudo: {
      hover: '[data-force="hover"] [data-slot="emoji-picker-item"]',
      focusVisible: '[data-force="focus"] [data-slot="emoji-picker-item"]',
    },
  },
  render: () => (
    <Grid
      rowLabel="Item"
      rows={["Emoji"]}
      columnLabel="State"
      columns={["Default", "Hover", "Selected", "Focus"]}
      force={(state) => (state === "Hover" ? "hover" : state === "Focus" ? "focus" : undefined)}
      cell={(_, state) => (
        <div role="listbox" aria-label={state}>
          <EmojiPickerItem emoji="😀" name="Grinning face" selected={state === "Selected"} />
        </div>
      )}
    />
  ),
}

const type = (text: string) => async () => {
  const input = document.querySelector<HTMLInputElement>("[data-slot=emoji-picker-search] input")!
  await userEvent.type(input, text)
}

/** Searching looks in every category, so no category is marked. */
export const SearchResults: Story = {
  play: async () => {
    await type("heart")()
    await waitFor(() => {
      if (!document.querySelector("[data-category=results]")) throw new Error("No results yet")
    })
  },
  render: () => <Panel />,
}

/** A search that finds nothing. */
export const NothingFound: Story = {
  play: async () => {
    await type("qwerty")()
    await waitFor(() => {
      if (!document.querySelector("[data-slot=emoji-picker-empty]")) throw new Error("Still searching")
    })
  },
  render: () => <Panel />,
}

/** While GIFs load. The list keeps its height, so nothing jumps. */
export const GifsLoading: Story = {
  render: () => <Panel defaultView="gifs" loadGifs={() => new Promise(() => {})} />,
}

/** When the GIFs can't be loaded. Not in Figma yet. */
export const GifsFailed: Story = {
  render: () => <Panel defaultView="gifs" loadGifs={() => Promise.reject(new Error("Offline"))} />,
}

/** The hand in the footer opens the six skin tones. The choice changes every hand and person in the grid. */
export const SkinTones: Story = {
  parameters: { design: { type: "figma", url: figmaUrl("2764:22757") } },
  play: async () => {
    await ready()
    await userEvent.click(document.querySelector("[data-slot=emoji-picker-skin-tone]")!)
  },
  render: () => <Panel defaultView="emojis" skinTone={3} />,
}

/** Without loadGifs the picker has emojis only, and the switch goes away. */
export const EmojisOnly: Story = {
  play: ready,
  render: () => <Panel loadGifs={undefined} value="❤️" />,
}

function Status() {
  const [status, setStatus] = React.useState<string>()
  return (
    <EmojiPicker value={status} onEmojiSelect={({ emoji }) => setStatus(emoji)} defaultOpen recent={recent}>
      <EmojiPickerTrigger render={<Button variant="outline" />}>
        {status ? <span aria-hidden="true">{status}</span> : <SmileIcon />}
        Set a status
      </EmojiPickerTrigger>
      <EmojiPickerContent align="start">
        <EmojiPickerHeader title="Update your status" description="Pick an emoji to show by your name." />
        <EmojiPickerSearch />
        <EmojiPickerCategories />
        <EmojiPickerList />
        <EmojiPickerFooter />
      </EmojiPickerContent>
    </EmojiPicker>
  )
}

/** With a header, for a status. The emoji in use is selected. */
export const SetAStatus: Story = {
  play: ready,
  render: () => (
    <div className="flex min-h-[520px] items-start justify-center">
      <Status />
    </div>
  ),
}

/** On a phone the picker opens as a Drawer. Open this story in a window under 768 wide. */
export const Phone: Story = {
  globals: { viewport: { value: "mobile1" } },
  parameters: { chromatic: { disableSnapshot: true } },
  render: () => (
    <div className="flex min-h-[500px] items-end justify-center">
      <MessageBox />
    </div>
  ),
}
