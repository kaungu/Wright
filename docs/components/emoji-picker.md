# Emoji Picker

A popup for picking an emoji or a GIF, from the Figma kit (Emoji pickers page, `EmojiPicker` `2764:24607` in the Alpha file, kit v0.31.0). shadcn has none, so this is a Wright addition, built from Wright's own [Popover](popover.md), [Tabs](tabs.md), [Input Group](input-group.md), [Tooltip](tooltip.md) and [Skeleton](skeleton.md).

```bash
npx shadcn add kaungu/Wright/emoji-picker
```

This adds `emoji-picker.tsx`, the emoji list next to it (`emoji-picker-data.ts`) and a GIPHY helper (`lib/giphy.ts`).

## In a message box

```tsx
const input = React.useRef<HTMLInputElement>(null)

<EmojiPicker onEmojiSelect={({ emoji }) => setMessage(message + emoji)}>
  <InputGroup>
    <InputGroupAddon>
      <EmojiPickerTrigger render={<InputGroupButton size="icon-xs" aria-label="Add an emoji" />}>
        <SmileIcon />
      </EmojiPickerTrigger>
    </InputGroupAddon>
    <InputGroupInput ref={input} value={message} onChange={…} />
  </InputGroup>
  <EmojiPickerContent side="top" align="start" finalFocus={input}>
    <EmojiPickerSearch />
    <EmojiPickerCategories />
    <EmojiPickerList />
    <EmojiPickerFooter />
  </EmojiPickerContent>
</EmojiPicker>
```

- The emoji button goes **inside** the message bar, at the start. Send stays outside.
- `finalFocus` puts the cursor back in the message after a pick. Closing without a pick returns to the emoji button.
- To line the picker up with the whole bar instead of the button, pass the bar to `anchor` on `EmojiPickerContent`.

## With a header

For a picker that needs a word of explanation, such as setting a status. Add the header above the search:

```tsx
<EmojiPickerHeader title="Set a status" description="Pick an emoji that says how you're doing." />
```

`showCloseButton` adds a close button, for a picker that stays open.

## GIFs

Give the picker `loadGifs` and the footer gets a switch between Emojis and GIFs. Without it, the picker has emojis only.

```tsx
import { giphy } from "@/lib/giphy"

const loadGifs = giphy("your API key")

<EmojiPicker loadGifs={loadGifs} onGifSelect={(gif) => send(gif.url)} onEmojiSelect={…}>
```

To use GIPHY:

1. Make a key at [developers.giphy.com](https://developers.giphy.com). A new key is a beta key, with 100 calls an hour. Ask GIPHY for a production key before you launch.
2. Download GIPHY's [official marks](https://media.giphy.com/giphy-attribution-marks.zip) and show the "Powered By GIPHY" one. GIPHY requires the mark itself; the plain text in the picker only holds its place.

```tsx
<EmojiPickerFooter>
  <EmojiPickerView />
  <EmojiPickerSkinTone />
  <EmojiPickerSource>
    <img src="/powered-by-giphy.png" alt="Powered By GIPHY" className="h-4" />
  </EmojiPickerSource>
</EmojiPickerFooter>
```

GIPHY also asks that calls come straight from the person's browser, and that results aren't cached, filtered or reordered. The helper follows that, so the key is visible in the browser, as GIPHY expects.

**The helper hasn't been run with a real key yet.** It was written from GIPHY's API docs and the picker was tested with stand-in pictures, so try it with your key first.

For another provider, write `loadGifs` yourself. It gets the search words (empty for trending) and an abort signal, and returns `{ id, title, src, stillSrc?, width, height, url? }` for each GIF.

## Props

| `EmojiPicker` | |
|---|---|
| `onEmojiSelect` | Gets `{ emoji, name }`, in the chosen skin tone |
| `onGifSelect`, `loadGifs` | See [GIFs](#gifs) |
| `value` | The emoji, or emojis, already in use. Shown as selected |
| `closeOnSelect` | `true`. Set `false` to pick several |
| `open`, `defaultOpen`, `onOpenChange` | As on Popover |
| `view`, `defaultView`, `onViewChange` | `"emojis"` or `"gifs"` |
| `skinTone`, `onSkinToneChange` | `0` (yellow) to `5` (dark) |
| `recent`, `onRecentChange` | Emojis, newest first, 18 at most |

Skin tone and recent emojis are remembered in the browser (localStorage, `wright-emoji-picker`). To keep them on a person's account instead, pass `skinTone` and `recent` with their change handlers. The Recent tab appears after the first pick.

`EmojiPickerPanel` takes the place of `EmojiPickerContent` when the picker is part of the page and not a popup.

## Figma to code

| Figma | Code |
|---|---|
| Variant Default · With header | Without or with `EmojiPickerHeader` |
| View Emojis · GIFs | `view`, switched in the footer |
| Show footer | Leave `EmojiPickerFooter` out |
| Footer: Show skin tone, Source | `EmojiPickerSkinTone`, `EmojiPickerSource` as the footer's children |
| EmojiPicker.Item State default · hover · focus · selected | pointer hover, keyboard focus, `value` |
| EmojiPicker.Category | A labelled section in `EmojiPickerList` |
| EmojiPicker.Gif, .Gifs | GIFs in rows 96 tall |
| EmojiPicker.SkinTones | Opens from the hand in the footer |
| EmojiPicker.Empty | `EmojiPickerEmpty`, shown when a search finds nothing |
| Popup: 320 wide, radius-md, background-elevated, border-opaque, Shadow/MD | `w-80 rounded-md bg-popover shadow-md`, with the 1px line drawn inside |
| Search 36, tabs 36, list 256, emoji 32, footer 52 | `h-9`, `h-9`, `h-64`, `size-8`, `min-h-13` |

## Keyboard, touch and screen readers

- The picker opens with focus in the search. Arrow down goes to the emojis, arrow keys move between them, Home and End go to the first and last, and arrow up from the top row goes back to the search. The whole grid is one Tab stop.
- An emoji's name shows in a tooltip on hover and on keyboard focus.
- Under 768 wide, the picker is a [Drawer](drawer.md) at the bottom of the screen. There the search doesn't take focus, so the keyboard doesn't cover the emojis. Hold an emoji to see its name.
- Each emoji is an option with its Unicode name, and the number of results is read out after a search.
- With reduced motion, GIFs show a still frame and play on hover or focus. This needs `stillSrc`, which the GIPHY helper sets.

## The emojis

All 1,923 emojis in Unicode's list, with its English names and search words, from [emojibase](https://emojibase.dev) (MIT). The list is 38 kB zipped and loads when someone is about to open the picker. `scripts/emoji-data.mjs` in the Wright repo writes it again when a new Emoji version comes out.

The pictures come from the person's own device, so they match the emojis in the rest of their apps and look different from Figma's, which are Microsoft's Fluent set. Emojis the device can't draw are left out: new ones on older systems, and country flags on Windows, which has none.

## Wright gaps

- **"GIFs didn't load"** has no design in Figma. The code uses the Empty part with a Try again button.
- **No token fits** the emoji's type size (20px, which draws about 24px of picture), the 96px GIF height or the 52px footer. The numbers are Figma's own. The emoji font isn't a Wright text style, because the emojis are the device's.
- **Lucide has no GIF icon.** The one here is Wright's own `Icon/gif` from the kit.

## How it was checked

Measured in Chrome against the Figma nodes: the popup (320 × 397, and 453 with a header), search, category tabs, list, emojis, footer, view switch and GIF widths all match. Light and dark were compared by eye. Keyboard, focus, search, skin tone, recent emojis and the GIF view were run through in a script, and the phone version with touch in an emulated iPhone 13, not on a real one.
