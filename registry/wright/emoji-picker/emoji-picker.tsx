"use client"

// Wright Emoji picker: a popup for picking an emoji or a GIF. Not in shadcn; a Wright addition.
// Figma: Wright UI Kit — Alpha, Emoji pickers page, kit v0.31.0 (EmojiPicker 2764:24607 Variant × View,
//   EmojiPicker.Item 2764:20861, .Category 2764:21678, .Gif 2764:22727, .Gifs 2764:22728,
//   .Header 2764:23578, .Footer 2764:22756, .SkinTones 2764:22757, .Empty 2764:22783).
// Built from Wright's Popover (a Drawer on phones), Tabs, Input group, Tooltip and Skeleton.
//
// Figma → code
//   Variant   Default                → no header
//             With header            → <EmojiPickerHeader title description>
//   View      Emojis · GIFs          → view / defaultView, switched by <EmojiPickerView>. The GIF view is
//                                      there once the picker has loadGifs (giphy.ts is ready to use)
//   Show footer off                  → leave <EmojiPickerFooter> out
//   Footer Show skin tone off        → <EmojiPickerFooter> with only the parts you want
//   Footer Source                    → <EmojiPickerSource>, with GIPHY's official mark as children
//   Item      State selected         → value, the emojis already in use
//   On a phone                       → a Drawer at the bottom of the screen, still 9 columns
//
// Not tokens in Figma either: a GIF is 96 tall, the footer 52, and the category tabs share the row (32 each
// for nine, 36 for eight). The emoji itself is a glyph in the device's own emoji font: 20px type draws about
// 24px of picture, which is Figma's size.
import * as React from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import {
  CarIcon,
  ClockIcon,
  CoffeeIcon,
  FlagIcon,
  FrownIcon,
  HeartIcon,
  LaughIcon,
  LightbulbIcon,
  PartyPopperIcon,
  PawPrintIcon,
  SearchIcon,
  SmileIcon,
  ThumbsUpIcon,
  TrendingUpIcon,
  TvIcon,
  VolleyballIcon,
  XIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import { useIsMobile } from "@/hooks/use-mobile"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { FancyButton } from "@/components/ui/fancy-button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ScrollBar } from "@/components/ui/scroll-area"
import { Skeleton } from "@/components/ui/skeleton"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

import type { EmojiRow } from "./emoji-picker-data"

/* -------------------------------------------------------------------------------------------------
 * Types and lists
 * -----------------------------------------------------------------------------------------------*/

type EmojiPickerViewName = "emojis" | "gifs"

/** 0 is the plain yellow, 1 the lightest and 5 the darkest. */
type EmojiPickerSkinToneValue = 0 | 1 | 2 | 3 | 4 | 5

type EmojiPickerEmoji = {
  /** The emoji to insert, in the chosen skin tone. */
  emoji: string
  /** Unicode's name in sentence case, such as "Face with tongue". */
  name: string
}

type EmojiPickerGif = {
  id: string
  /** Says what the GIF shows. Screen readers read it out. */
  title: string
  src: string
  /** A still frame, shown when people ask for reduced motion. The GIF plays on hover or focus. */
  stillSrc?: string
  width: number
  height: number
  /** The GIF's own page or file, whichever your product sends. */
  url?: string
}

/** Finds GIFs. `search` is what was typed or the category's word, and empty for trending GIFs. */
type EmojiPickerLoadGifs = (query: {
  search: string
  signal: AbortSignal
}) => Promise<EmojiPickerGif[]>

type Icon = React.ComponentType<{ className?: string }>

const EMOJI_CATEGORIES: { id: string; label: string; icon: Icon }[] = [
  { id: "recent", label: "Recent", icon: ClockIcon },
  { id: "smileys", label: "Smileys & people", icon: SmileIcon },
  { id: "animals", label: "Animals & nature", icon: PawPrintIcon },
  { id: "food", label: "Food & drink", icon: CoffeeIcon },
  { id: "activity", label: "Activity", icon: VolleyballIcon },
  { id: "travel", label: "Travel & places", icon: CarIcon },
  { id: "objects", label: "Objects", icon: LightbulbIcon },
  { id: "symbols", label: "Symbols", icon: HeartIcon },
  { id: "flags", label: "Flags", icon: FlagIcon },
]

/** `search` is what the category asks the GIF provider for. */
const GIF_CATEGORIES: { id: string; label: string; icon: Icon; search: string }[] = [
  { id: "trending", label: "Trending", icon: TrendingUpIcon, search: "" },
  { id: "funny", label: "Funny", icon: LaughIcon, search: "funny" },
  { id: "sad", label: "Sad", icon: FrownIcon, search: "sad" },
  { id: "love", label: "Love", icon: HeartIcon, search: "love" },
  { id: "agree", label: "Agree", icon: ThumbsUpIcon, search: "thumbs up" },
  { id: "celebrate", label: "Celebrate", icon: PartyPopperIcon, search: "celebrate" },
  { id: "sports", label: "Sports", icon: VolleyballIcon, search: "sports" },
  { id: "tv", label: "TV", icon: TvIcon, search: "tv" },
]

const SKIN_TONES: { value: EmojiPickerSkinToneValue; label: string; modifier: string }[] = [
  { value: 0, label: "Default", modifier: "" },
  { value: 1, label: "Light", modifier: "\u{1F3FB}" },
  { value: 2, label: "Medium-light", modifier: "\u{1F3FC}" },
  { value: 3, label: "Medium", modifier: "\u{1F3FD}" },
  { value: 4, label: "Medium-dark", modifier: "\u{1F3FE}" },
  { value: 5, label: "Dark", modifier: "\u{1F3FF}" },
]

const COLUMNS = 9
/** Two rows of recent emojis, as in Figma. */
const MAX_RECENT = COLUMNS * 2

/* -------------------------------------------------------------------------------------------------
 * Emoji data
 * -----------------------------------------------------------------------------------------------*/

type Emoji = {
  emoji: string
  name: string
  /** Lower-case name, and the name plus the extra search words. */
  match: string
  words: string
  skinTones: boolean
}

type EmojiSet = {
  categories: { id: string; emojis: Emoji[] }[]
  byEmoji: Map<string, Emoji>
}

// The list is 126 kB (38 kB zipped), so it loads the first time a picker is about to open.
let emojiSet: EmojiSet | undefined
let emojiSetPromise: Promise<EmojiSet> | undefined

function loadEmojis() {
  emojiSetPromise ??= import("./emoji-picker-data").then(
    ({ emojiData }) => (emojiSet = prepareEmojis(emojiData)),
    (error) => {
      // Try again the next time a picker opens.
      emojiSetPromise = undefined
      throw error
    }
  )
  return emojiSetPromise
}

function preloadEmojis() {
  loadEmojis().catch(() => {})
}

function prepareEmojis(data: Record<string, EmojiRow[]>): EmojiSet {
  const canShow = emojiSupport()
  const byEmoji = new Map<string, Emoji>()
  const categories = Object.entries(data).map(([id, rows]) => ({
    id,
    emojis: rows.filter(canShow).map(([emoji, name, keywords, skinTones]) => {
      const match = name.toLowerCase()
      const entry = { emoji, name, match, words: ` ${match} ${keywords}`, skinTones: skinTones === 1 }
      byEmoji.set(emoji, entry)
      return entry
    }),
  }))
  return { categories, byEmoji }
}

/**
 * Leaves out emojis this device can't draw: versions newer than its emoji font, and country flags on
 * Windows, which shows them as two letters. An emoji font ignores the text colour, so an emoji that comes
 * out different in two colours, or as two pictures side by side, isn't supported.
 */
function emojiSupport(): (row: EmojiRow) => boolean {
  const canvas = document.createElement("canvas")
  canvas.width = canvas.height = 20
  const context = canvas.getContext("2d", { willReadFrequently: true })
  if (!context) return () => true
  context.textBaseline = "top"
  context.font = "16px 'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji', sans-serif"

  const draw = (emoji: string, color: string) => {
    context.clearRect(0, 0, 20, 20)
    context.fillStyle = color
    context.fillText(emoji, 0, 0)
    return context.getImageData(0, 0, 20, 20).data.join()
  }
  const width = (emoji: string) => context.measureText(emoji).width
  const isDrawn = (emoji: string) =>
    draw(emoji, "#000") === draw(emoji, "#f00") && width(emoji) < width("😀") * 1.5

  // Some browsers blur canvas reads to stop tracking. Then the test says nothing, so show everything.
  if (!isDrawn("😀")) return () => true

  const flags = isDrawn("🇺🇸")
  const versions = new Map<number, boolean>()
  return ([emoji, name, , , version]) => {
    if (name.startsWith("Flag: ")) return flags
    if (version < 12) return true
    if (!versions.has(version)) versions.set(version, isDrawn(emoji))
    return versions.get(version)!
  }
}

function useEmojis() {
  const [set, setSet] = React.useState(emojiSet)
  React.useEffect(() => {
    if (set) return
    let current = true
    loadEmojis().then(
      (loaded) => current && setSet(loaded),
      () => {}
    )
    return () => {
      current = false
    }
  }, [set])
  return set
}

function searchEmojis({ categories }: EmojiSet, query: string) {
  const text = query.trim().toLowerCase()
  const terms = text.split(/\s+/)
  const ranked: [Emoji, number][] = []
  for (const { emojis } of categories) {
    for (const entry of emojis) {
      // Every word typed has to start one of the emoji's words.
      if (entry.emoji !== text && !terms.every((term) => entry.words.includes(` ${term}`))) continue
      const name = ` ${entry.match} `
      ranked.push([entry, name.includes(` ${text} `) ? 0 : name.includes(` ${text}`) ? 1 : 2])
    }
  }
  // Names first, then the extra search words. The shortest name is usually the plain one: "Red heart" comes
  // before "Smiling face with hearts".
  return ranked
    .sort(([a, rankA], [b, rankB]) => rankA - rankB || (rankA < 2 ? a.name.length - b.name.length : 0))
    .map(([entry]) => entry)
}

// Must stay the same as withSkinTone in scripts/emoji-data.mjs, which decides which emojis have tones.
function withSkinTone({ emoji, skinTones }: Pick<Emoji, "emoji" | "skinTones">, tone: EmojiPickerSkinToneValue) {
  if (!tone || !skinTones) return emoji
  return emoji.replace(/(\p{Emoji_Modifier_Base})\uFE0F?/gu, `$1${SKIN_TONES[tone].modifier}`)
}

/* -------------------------------------------------------------------------------------------------
 * State
 * -----------------------------------------------------------------------------------------------*/

const STORAGE_KEY = "wright-emoji-picker"

type Remembered = { skinTone?: EmojiPickerSkinToneValue; recent?: string[] }

function readRemembered(): Remembered {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}")
  } catch {
    return {}
  }
}

function remember(change: Remembered) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readRemembered(), ...change }))
  } catch {
    // Storage is full or turned off: the choice lasts until the page closes.
  }
}

type EmojiPickerContextValue = {
  isMobile: boolean
  setOpen: (open: boolean) => void
  /** True from picking something until the picker opens again. */
  picked: React.RefObject<boolean>
  view: EmojiPickerViewName
  setView: (view: EmojiPickerViewName) => void
  query: string
  setQuery: (query: string) => void
  /** The category in view. Null: the first one. */
  category: string | null
  setCategory: (category: string | null) => void
  jump: { category: string } | null
  setJump: (jump: { category: string } | null) => void
  skinTone: EmojiPickerSkinToneValue
  setSkinTone: (skinTone: EmojiPickerSkinToneValue) => void
  recent: string[]
  restore: () => void
  value: string[]
  loadGifs?: EmojiPickerLoadGifs
  selectEmoji: (emoji: string) => void
  selectGif: (gif: EmojiPickerGif) => void
  searchRef: React.RefObject<HTMLInputElement | null>
  listRef: React.RefObject<HTMLDivElement | null>
}

const EmojiPickerContext = React.createContext<EmojiPickerContextValue | null>(null)

/** Where the parts are showing, which decides how the header names the popup. */
const SurfaceContext = React.createContext<"popover" | "drawer" | "inline">("inline")

function useEmojiPicker() {
  const context = React.useContext(EmojiPickerContext)
  if (!context) throw new Error("Emoji picker parts must be used within an EmojiPicker.")
  return context
}

function useControlled<T>(controlled: T | undefined, initial: T, onChange?: (value: T) => void) {
  const [own, setOwn] = React.useState(initial)
  const set = (next: T) => {
    setOwn(next)
    onChange?.(next)
  }
  return [controlled ?? own, set, setOwn] as const
}

type EmojiPickerProps = {
  children?: React.ReactNode
  onEmojiSelect?: (emoji: EmojiPickerEmoji) => void
  onGifSelect?: (gif: EmojiPickerGif) => void
  /** Finds GIFs. Without it the picker has emojis only. `giphy(apiKey)` from lib/giphy is ready to use. */
  loadGifs?: EmojiPickerLoadGifs
  /** The emoji or emojis already in use, shown as selected. */
  value?: string | string[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Close after a pick. Default: true. */
  closeOnSelect?: boolean
  view?: EmojiPickerViewName
  defaultView?: EmojiPickerViewName
  onViewChange?: (view: EmojiPickerViewName) => void
  /** The skin tone. Without it, the picker remembers the choice in this browser (localStorage). */
  skinTone?: EmojiPickerSkinToneValue
  onSkinToneChange?: (skinTone: EmojiPickerSkinToneValue) => void
  /** Recent emojis, newest first. Without it, the picker remembers them in this browser (localStorage). */
  recent?: string[]
  onRecentChange?: (recent: string[]) => void
}

function EmojiPicker({
  children,
  onEmojiSelect,
  onGifSelect,
  loadGifs,
  value,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  closeOnSelect = true,
  view: viewProp,
  defaultView = "emojis",
  onViewChange,
  skinTone: skinToneProp,
  onSkinToneChange,
  recent: recentProp,
  onRecentChange,
}: EmojiPickerProps) {
  const isMobile = useIsMobile()
  const [open, changeOpen] = useControlled(openProp, defaultOpen, onOpenChange)
  const [viewChoice, changeView] = useControlled(viewProp, defaultView, onViewChange)
  const [skinTone, changeSkinTone, setOwnSkinTone] = useControlled(skinToneProp, 0, onSkinToneChange)
  const [recent, changeRecent, setOwnRecent] = useControlled(recentProp, [], onRecentChange)
  const [query, setQueryState] = React.useState("")
  const [category, setCategory] = React.useState<string | null>(null)
  const [jump, setJump] = React.useState<{ category: string } | null>(null)
  const picked = React.useRef(false)
  const searchRef = React.useRef<HTMLInputElement>(null)
  const listRef = React.useRef<HTMLDivElement>(null)

  const setQuery = (next: string) => {
    setQueryState(next)
    setCategory(null)
    setJump(null)
  }

  const setOpen = (next: boolean) => {
    if (next) {
      picked.current = false
      setQuery("")
    }
    changeOpen(next)
  }

  const finish = () => {
    picked.current = true
    if (closeOnSelect) setOpen(false)
  }

  const context: EmojiPickerContextValue = {
    isMobile,
    setOpen,
    picked,
    view: loadGifs ? viewChoice : "emojis",
    setView: (next) => {
      setCategory(null)
      setJump(null)
      changeView(next)
    },
    query,
    setQuery,
    category,
    setCategory,
    jump,
    setJump,
    skinTone,
    setSkinTone: (next) => {
      if (skinToneProp === undefined) remember({ skinTone: next })
      changeSkinTone(next)
    },
    recent,
    restore: React.useCallback(() => {
      const { skinTone, recent } = readRemembered()
      if (skinTone && SKIN_TONES[skinTone]) setOwnSkinTone(skinTone)
      if (Array.isArray(recent)) setOwnRecent(recent)
    }, [setOwnSkinTone, setOwnRecent]),
    value: value === undefined ? [] : [value].flat(),
    loadGifs,
    selectEmoji: (emoji) => {
      const entry = emojiSet?.byEmoji.get(emoji)
      if (!entry) return
      const next = [emoji, ...recent.filter((other) => other !== emoji)].slice(0, MAX_RECENT)
      if (recentProp === undefined) remember({ recent: next })
      changeRecent(next)
      onEmojiSelect?.({ emoji: withSkinTone(entry, skinTone), name: entry.name })
      finish()
    },
    selectGif: (gif) => {
      onGifSelect?.(gif)
      finish()
    },
    searchRef,
    listRef,
  }

  const Root = isMobile ? Drawer : Popover
  return (
    <EmojiPickerContext.Provider value={context}>
      <Root open={open} onOpenChange={(next: boolean) => setOpen(next)}>
        {children}
      </Root>
    </EmojiPickerContext.Provider>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Popup
 * -----------------------------------------------------------------------------------------------*/

function EmojiPickerTrigger(props: React.ComponentProps<typeof PopoverTrigger>) {
  const { isMobile } = useEmojiPicker()
  const preload = { onPointerEnter: preloadEmojis, onFocus: preloadEmojis }
  return isMobile ? (
    <DrawerTrigger {...preload} {...(props as React.ComponentProps<typeof DrawerTrigger>)} />
  ) : (
    <PopoverTrigger {...preload} {...props} />
  )
}

// Figma draws the 1px line inside the edge, so the popup is exactly 320 wide with nine 32px emojis in 288.
const surface =
  "relative w-80 gap-0 overflow-hidden rounded-md border-0 bg-popover p-0 text-popover-foreground shadow-md after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-border"

type EmojiPickerContentProps = React.ComponentProps<typeof PopoverContent>

function EmojiPickerContent({
  className,
  children,
  finalFocus,
  ...props
}: EmojiPickerContentProps & {
  /** Where focus goes after a pick, usually the message box. Closing without a pick goes back to the trigger. */
  finalFocus?: EmojiPickerContentProps["finalFocus"]
}) {
  const { isMobile, picked, searchRef, listRef } = useEmojiPicker()

  const focus = {
    // On touch the list takes focus instead of the search field, so the keyboard doesn't cover the emojis.
    initialFocus: (type: string) => (type === "touch" ? listRef.current : searchRef.current),
    finalFocus: ((type) => {
      if (!picked.current || finalFocus === undefined) return true
      if (typeof finalFocus === "function") return finalFocus(type)
      return typeof finalFocus === "object" ? finalFocus?.current : finalFocus
    }) as Extract<EmojiPickerContentProps["finalFocus"], (...args: never[]) => unknown>,
  }

  if (isMobile) {
    return (
      <SurfaceContext.Provider value="drawer">
        <DrawerContent aria-label="Emoji picker" className={className as string | undefined} {...focus}>
          <TooltipProvider>
            <div data-slot="emoji-picker" className="flex min-h-0 flex-col">
              {children}
            </div>
          </TooltipProvider>
        </DrawerContent>
      </SurfaceContext.Provider>
    )
  }

  return (
    <SurfaceContext.Provider value="popover">
      <PopoverContent
        data-slot="emoji-picker"
        aria-label="Emoji picker"
        className={cn(surface, className as string | undefined)}
        {...focus}
        {...props}
      >
        <TooltipProvider>{children}</TooltipProvider>
      </PopoverContent>
    </SurfaceContext.Provider>
  )
}

/** The picker without a popup, for a panel that stays open or a popup of your own. */
function EmojiPickerPanel({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="emoji-picker"
      role="group"
      aria-label="Emoji picker"
      className={cn("flex flex-col text-paragraph-sm", surface, className)}
      {...props}
    >
      <TooltipProvider>{children}</TooltipProvider>
    </div>
  )
}

function EmojiPickerHeader({
  title,
  description,
  showCloseButton = false,
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "title" | "children"> & {
  title: React.ReactNode
  description?: React.ReactNode
  /** For a picker that stays open until someone closes it. */
  showCloseButton?: boolean
}) {
  const { setOpen } = useEmojiPicker()
  const inside = React.useContext(SurfaceContext)
  const Title = inside === "popover" ? PopoverTitle : inside === "drawer" ? DrawerTitle : "h2"
  const Description =
    inside === "popover" ? PopoverDescription : inside === "drawer" ? DrawerDescription : "p"

  return (
    <div
      data-slot="emoji-picker-header"
      className={cn("flex items-start gap-3 px-4 pt-4", className)}
      {...props}
    >
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Title className="text-label-sm text-foreground">{title}</Title>
        {description && (
          <Description className="text-paragraph-sm text-muted-foreground">{description}</Description>
        )}
      </div>
      {showCloseButton && (
        <FancyButton variant="ghost" size="icon-xs" aria-label="Close" onClick={() => setOpen(false)}>
          <XIcon />
        </FancyButton>
      )}
    </div>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Search and categories
 * -----------------------------------------------------------------------------------------------*/

function EmojiPickerSearch({
  className,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "value" | "defaultValue" | "onChange">) {
  const { view, query, setQuery, searchRef, listRef } = useEmojiPicker()
  const label = view === "gifs" ? "Search GIFs" : "Search emoji"

  return (
    <div data-slot="emoji-picker-search" className={cn("px-4 pt-3", className)}>
      <InputGroup>
        <InputGroupAddon>
          <SearchIcon className="text-foreground" />
        </InputGroupAddon>
        <InputGroupInput
          ref={searchRef}
          aria-label={label}
          placeholder={label}
          autoComplete="off"
          spellCheck={false}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            onKeyDown?.(event)
            if (event.key !== "ArrowDown") return
            event.preventDefault()
            listRef.current?.querySelector<HTMLElement>("[role=option]")?.focus()
          }}
          {...props}
        />
      </InputGroup>
    </div>
  )
}

/** An icon-only tab with its name in a tooltip and for screen readers. */
function IconTab({
  value,
  label,
  icon: Icon,
  className,
}: {
  value: string
  label: string
  icon: Icon
  className?: string
}) {
  return (
    <Tooltip>
      <TooltipTrigger render={<TabsTrigger value={value} aria-label={label} className={className} />}>
        <Icon />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

function EmojiPickerCategories({ className, ...props }: React.ComponentProps<"div">) {
  const { view, query, setQuery, category, setCategory, setJump, recent } = useEmojiPicker()
  const categories =
    view === "gifs" ? GIF_CATEGORIES : EMOJI_CATEGORIES.filter(({ id }) => id !== "recent" || recent.length > 0)

  return (
    <div
      data-slot="emoji-picker-categories"
      className={cn("border-b border-border px-4 pt-1", className)}
      {...props}
    >
      <Tabs
        // Search results come from every category, so none is marked.
        value={query.trim() ? null : (category ?? categories[0].id)}
        onValueChange={(next: string) => {
          setQuery("")
          setCategory(next)
          if (view === "emojis") setJump({ category: next })
        }}
      >
        <TabsList
          variant="line"
          aria-label={view === "gifs" ? "GIF categories" : "Emoji categories"}
          // The line under the row runs the full width of the picker, so the list leaves its own out.
          className="w-full gap-0 px-0 data-[variant=line]:shadow-none"
        >
          {categories.map(({ id, label, icon }) => (
            // The tabs share the row, so nine of them are 32 wide.
            <IconTab key={`${view}-${id}`} value={id} label={label} icon={icon} className="min-w-0 px-0" />
          ))}
        </TabsList>
      </Tabs>
    </div>
  )
}

/* -------------------------------------------------------------------------------------------------
 * List
 * -----------------------------------------------------------------------------------------------*/

/** The device's own emojis. 20px of type draws about 24px of picture. */
function EmojiGlyph({ children }: { children: string }) {
  return (
    <span
      aria-hidden="true"
      className="font-['Apple_Color_Emoji','Segoe_UI_Emoji','Noto_Color_Emoji',sans-serif] text-[length:--spacing(5)] leading-none"
    >
      {children}
    </span>
  )
}

const itemClasses =
  "flex size-8 shrink-0 cursor-default items-center justify-center rounded-md border border-transparent transition-colors duration-fast ease-fade outline-none select-none [-webkit-touch-callout:none] hover:bg-accent focus-visible:border-ring focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-border-focus-ring aria-selected:border-foreground aria-selected:bg-muted"

function EmojiPickerItem({
  emoji,
  name,
  selected = false,
  className,
  ...props
}: Omit<React.ComponentProps<"button">, "children"> & {
  emoji: string
  name: string
  selected?: boolean
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      aria-label={name}
      // The list keeps one option in the Tab order and moves it with the arrow keys.
      tabIndex={-1}
      data-slot="emoji-picker-item"
      className={cn(itemClasses, className)}
      {...props}
    >
      <EmojiGlyph>{emoji}</EmojiGlyph>
    </button>
  )
}

const EmojiSection = React.memo(function EmojiSection({
  id,
  label,
  emojis,
  skinTone,
  value,
}: {
  id: string
  label: string
  emojis: Emoji[]
  skinTone: EmojiPickerSkinToneValue
  /** The selected emojis, joined, so the section only draws again when they change. */
  value: string
}) {
  const labelId = React.useId()
  const selected = value.split(" ")
  // Sections out of view aren't drawn. Their height is known: 16 label, 8 gap, 32 a row.
  const height = `calc(var(--spacing) * ${6 + Math.ceil(emojis.length / COLUMNS) * 8})`

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      data-slot="emoji-picker-category"
      data-category={id}
      style={{ containIntrinsicHeight: height }}
      className="flex flex-col gap-2 px-4 pb-4 [content-visibility:auto]"
    >
      <div id={labelId} className="text-label-xs text-muted-foreground">
        {label}
      </div>
      <div role="presentation" className="grid grid-cols-[repeat(9,--spacing(8))] justify-between">
        {emojis.map((entry) => {
          const toned = withSkinTone(entry, skinTone)
          return (
            <EmojiPickerItem
              key={entry.emoji}
              emoji={toned}
              name={entry.name}
              selected={selected.includes(toned) || selected.includes(entry.emoji)}
              data-emoji={entry.emoji}
            />
          )
        })}
      </div>
    </div>
  )
})

/** Moves focus between a listbox's options. Returns false when the key isn't an arrow, Home or End. */
function moveFocus(event: React.KeyboardEvent<HTMLElement>, onLeaveTop?: () => void) {
  const options = [...event.currentTarget.querySelectorAll<HTMLElement>("[role=option]")]
  const index = options.indexOf((event.target as HTMLElement).closest("[role=option]")!)
  if (index < 0) return
  const box = (element: HTMLElement) => element.getBoundingClientRect()

  // The nearest option in the row above or below. Rows are short, so this looks at a few options only.
  const vertical = (step: 1 | -1) => {
    const from = box(options[index])
    const center = from.left + from.width / 2
    let best: HTMLElement | undefined
    let row: number | undefined
    let distance = Infinity
    for (let i = index + step; options[i]; i += step) {
      const to = box(options[i])
      if (Math.abs(to.top - from.top) < 1) continue
      row ??= to.top
      if (Math.abs(to.top - row) >= 1) break
      const away = Math.abs(to.left + to.width / 2 - center)
      if (away < distance) [best, distance] = [options[i], away]
    }
    return best
  }

  const moves: Record<string, () => HTMLElement | undefined> = {
    ArrowRight: () => options[index + 1],
    ArrowLeft: () => options[index - 1],
    ArrowDown: () => vertical(1),
    ArrowUp: () => vertical(-1),
    Home: () => options[0],
    End: () => options[options.length - 1],
  }
  const move = moves[event.key]
  if (!move) return
  event.preventDefault()
  const next = move()
  if (next) next.focus()
  else if (event.key === "ArrowUp") onLeaveTop?.()
}

/** Keeps one option in the Tab order: the one that had focus last, or the first. */
function setTabStop(list: HTMLElement | null, option?: Element | null) {
  if (!list) return
  const current = list.querySelector("[role=option][tabindex='0']")
  const next = option ?? current ?? list.querySelector("[role=option]")
  if (next === current) return
  current?.setAttribute("tabindex", "-1")
  next?.setAttribute("tabindex", "0")
}

const LONG_PRESS = 500

/**
 * One tooltip for the whole grid: it follows the pointer, the arrow keys, or a long press on touch screens.
 * `scope` says what the list is showing. When that changes, the tooltip closes.
 */
function useNameTooltip(scope: string) {
  const [tip, setTip] = React.useState<{ element: HTMLElement; by: "pointer" | "keyboard"; scope: string } | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined)
  const pressed = React.useRef(false)
  React.useEffect(() => () => clearTimeout(timer.current), [])

  const option = (event: { target: EventTarget }) =>
    (event.target as Element).closest<HTMLElement>("[data-slot=emoji-picker-item]")
  const show = (element: HTMLElement | null, by: "pointer" | "keyboard") => {
    if (element) setTip({ element, by, scope })
    setIsOpen(element != null)
  }
  const close = () => {
    clearTimeout(timer.current)
    setIsOpen(false)
  }

  return {
    tip,
    open: isOpen && tip?.scope === scope,
    close,
    /** Scrolling moves the emojis away from the pointer, but follows the arrow keys. */
    onScroll: () => {
      if (tip?.by === "pointer") close()
    },
    /** True once after a long press, whose click should pick nothing. */
    wasLongPress: () => {
      const was = pressed.current
      pressed.current = false
      return was
    },
    handlers: {
      // Move, not over: after scrolling, the pointer can already be on the emoji it moves across.
      onPointerMove: (event: React.PointerEvent) => {
        if (event.pointerType === "touch") return
        const element = option(event)
        if (element !== tip?.element || !isOpen) show(element, "pointer")
      },
      onPointerLeave: (event: React.PointerEvent) => {
        if (event.pointerType !== "touch") close()
      },
      onPointerDown: (event: React.PointerEvent) => {
        pressed.current = false
        if (event.pointerType !== "touch") return
        const element = option(event)
        timer.current = setTimeout(() => {
          pressed.current = true
          show(element, "pointer")
        }, LONG_PRESS)
      },
      onPointerUp: (event: React.PointerEvent) => {
        if (event.pointerType === "touch") close()
      },
      onPointerCancel: close,
      onFocus: (event: React.FocusEvent) => {
        if ((event.target as Element).matches(":focus-visible")) show(option(event), "keyboard")
      },
      onBlur: close,
    },
  }
}

function EmojiPickerList({ className, ...props }: React.ComponentProps<typeof ScrollAreaPrimitive.Root>) {
  const picker = useEmojiPicker()
  const { view, query, category, setCategory, jump, skinTone, recent, restore, value, listRef, searchRef } = picker
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const emojis = useEmojis()
  const typed = React.useDeferredValue(query.trim())
  const gifCategory = GIF_CATEGORIES.find(({ id }) => id === category) ?? GIF_CATEGORIES[0]
  const gifs = useGifs(view === "gifs" ? picker.loadGifs : undefined, query.trim(), gifCategory.search)

  const results = React.useMemo(
    () => (emojis && typed ? searchEmojis(emojis, typed) : undefined),
    [emojis, typed]
  )
  const recentEmojis = React.useMemo(
    () => recent.flatMap((emoji) => emojis?.byEmoji.get(emoji) ?? []),
    [emojis, recent]
  )

  // What the list is showing. It scrolls back to the top when this changes.
  const showing = view === "gifs" ? `gifs ${gifs.request}` : `emojis ${typed}`
  const tooltip = useNameTooltip(`${showing} ${skinTone}`)

  React.useEffect(restore, [restore])
  React.useEffect(() => setTabStop(listRef.current))

  const handledJump = React.useRef<typeof jump>(null)
  React.useLayoutEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0
  }, [showing])
  React.useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!jump || jump === handledJump.current || !viewport) return
    const section = viewport.querySelector(`[data-category=${jump.category}]`)
    if (!section) return
    handledJump.current = jump
    viewport.scrollTop += section.getBoundingClientRect().top - viewport.getBoundingClientRect().top - 12
  })

  const onScroll = () => {
    tooltip.onScroll()
    const viewport = viewportRef.current
    if (!viewport || view !== "emojis" || typed) return
    // A category is in view once its heading reaches the top. The last ones can be too short to get there.
    const top = viewport.getBoundingClientRect().top
    const sections = [...viewport.querySelectorAll<HTMLElement>("[data-category]")]
    const atEnd = viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 1
    const current = atEnd
      ? sections.at(-1)
      : sections.filter((section) => section.getBoundingClientRect().top - top <= 16).at(-1)
    setCategory(current?.dataset.category ?? null)
  }

  const count = view === "gifs" ? gifs.gifs?.length : results?.length
  const noun = view === "gifs" ? "GIF" : "emoji"
  const status =
    !query.trim() || count === undefined
      ? ""
      : count === 0
        ? view === "gifs"
          ? "No GIFs found"
          : "No emoji found"
        : `${count.toLocaleString("en-US")} ${noun}${count === 1 ? "" : "s"} found`

  return (
    <ScrollAreaPrimitive.Root
      data-slot="emoji-picker-list"
      className={cn("relative h-64", className)}
      {...props}
    >
      {/* Wright's ScrollArea makes its viewport a Tab stop. Here the emojis inside are the stop. */}
      <ScrollAreaPrimitive.Viewport
        ref={viewportRef}
        tabIndex={-1}
        data-slot="scroll-area-viewport"
        className="size-full overscroll-contain outline-none"
        onScroll={onScroll}
      >
        <ScrollAreaPrimitive.Content>
          <div
            ref={listRef}
            role="listbox"
            tabIndex={-1}
            aria-label={view === "gifs" ? "GIFs" : "Emojis"}
            aria-busy={view === "gifs" ? gifs.status === "loading" : !emojis}
            className="flex flex-col pt-3 outline-none"
            onKeyDown={(event) => moveFocus(event, () => searchRef.current?.focus())}
            onClick={(event) => {
              const option = (event.target as Element).closest<HTMLElement>("[role=option]")
              if (!option || tooltip.wasLongPress()) return
              tooltip.close()
              const { emoji, gif } = option.dataset
              if (emoji) picker.selectEmoji(emoji)
              const picked = gifs.gifs?.find(({ id }) => id === gif)
              if (picked) picker.selectGif(picked)
            }}
            {...tooltip.handlers}
            onFocus={(event) => {
              setTabStop(event.currentTarget, event.target.closest("[role=option]"))
              tooltip.handlers.onFocus(event)
            }}
          >
            {view === "gifs" ? (
              <GifList {...gifs} />
            ) : results ? (
              results.length > 0 ? (
                <EmojiSection
                  id="results"
                  label="Results"
                  emojis={results}
                  skinTone={skinTone}
                  value={value.join(" ")}
                />
              ) : (
                <EmojiPickerEmpty />
              )
            ) : (
              emojis &&
              EMOJI_CATEGORIES.map(({ id, label }) => {
                const list =
                  id === "recent" ? recentEmojis : emojis.categories.find((each) => each.id === id)?.emojis
                return list && list.length > 0 ? (
                  <EmojiSection
                    key={id}
                    id={id}
                    label={label}
                    emojis={list}
                    skinTone={skinTone}
                    value={value.join(" ")}
                  />
                ) : null
              })
            )}
          </div>
        </ScrollAreaPrimitive.Content>
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar />
      <div role="status" className="sr-only">
        {status}
      </div>
      <Tooltip
        open={tooltip.open}
        onOpenChange={(open) => {
          if (!open) tooltip.close()
        }}
        disableHoverablePopup
      >
        <TooltipContent
          anchor={tooltip.tip?.element}
          collisionBoundary={tooltip.tip?.element.closest("[data-slot=emoji-picker]") ?? undefined}
        >
          {tooltip.tip?.element.getAttribute("aria-label")}
        </TooltipContent>
      </Tooltip>
    </ScrollAreaPrimitive.Root>
  )
}

function EmojiPickerEmpty({
  emoji = "🧐",
  title = "No emoji found",
  description = "Try another word, or browse the categories.",
  className,
  children,
  ...props
}: Omit<React.ComponentProps<"div">, "title"> & {
  emoji?: string
  title?: React.ReactNode
  description?: React.ReactNode
}) {
  return (
    <div
      data-slot="emoji-picker-empty"
      className={cn("mx-4 flex flex-col items-center gap-1 px-4 py-10 text-center", className)}
      {...props}
    >
      <span className="flex size-6 items-center justify-center">
        <EmojiGlyph>{emoji}</EmojiGlyph>
      </span>
      <div className="text-label-sm text-foreground">{title}</div>
      <div className="text-paragraph-sm text-muted-foreground">{description}</div>
      {children}
    </div>
  )
}

/* -------------------------------------------------------------------------------------------------
 * GIFs
 * -----------------------------------------------------------------------------------------------*/

const SEARCH_DELAY = 300

type GifState = {
  /** Changes with every new search, category or retry. */
  request: string
  status: "loading" | "ready" | "error"
  gifs?: EmojiPickerGif[]
  retry: () => void
}

function useGifs(loadGifs: EmojiPickerLoadGifs | undefined, typed: string, categorySearch: string): GifState {
  const [attempt, setAttempt] = React.useState(0)
  const [answer, setAnswer] = React.useState<{ request: string; gifs?: EmojiPickerGif[] }>()
  const search = typed || categorySearch
  const request = `${attempt} ${search}`
  const enabled = loadGifs != null

  // loadGifs is often written inline, so a new function must not load again.
  const load = React.useRef(loadGifs)
  React.useEffect(() => {
    load.current = loadGifs
  })

  React.useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    const timer = setTimeout(
      () => {
        load.current?.({ search, signal: controller.signal }).then(
          (gifs) => !controller.signal.aborted && setAnswer({ request, gifs }),
          () => !controller.signal.aborted && setAnswer({ request })
        )
      },
      typed ? SEARCH_DELAY : 0
    )
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [enabled, request, search, typed])

  const current = answer?.request === request ? answer : undefined
  return {
    request,
    status: !current ? "loading" : current.gifs ? "ready" : "error",
    gifs: current?.gifs,
    retry: () => setAttempt((count) => count + 1),
  }
}

/** Fills rows of 96px-tall GIFs. A row's GIFs then stretch a little to share its full width. */
function toRows(gifs: EmojiPickerGif[]) {
  const rows: EmojiPickerGif[][] = []
  let filled = Infinity
  for (const gif of gifs) {
    if (filled > 232) {
      rows.push([])
      filled = 0
    }
    rows[rows.length - 1].push(gif)
    filled += (96 * gif.width) / gif.height + 8
  }
  return rows
}

function GifList({ status, gifs, retry }: GifState) {
  if (status === "error") {
    return (
      <EmojiPickerEmpty
        emoji="😵"
        title="GIFs didn’t load"
        description="Check your connection and try again."
      >
        <FancyButton variant="outline" size="sm" className="mt-3" onClick={retry}>
          Try again
        </FancyButton>
      </EmojiPickerEmpty>
    )
  }
  if (gifs?.length === 0) return <EmojiPickerEmpty title="No GIFs found" />

  return (
    <div role="presentation" className="flex flex-col gap-2 px-4 pb-4">
      {gifs
        ? toRows(gifs).map((row) => (
            <div key={row[0].id} role="presentation" className="flex h-24 gap-2">
              {row.map((gif) => (
                <GifItem key={gif.id} gif={gif} />
              ))}
            </div>
          ))
        : // Figma's three sample rows.
          [[164, 116], [116, 164], [140, 140]].map((row, index) => (
            <div key={index} className="flex gap-2">
              {row.map((width, cell) => (
                <Skeleton key={cell} shape="block" className="h-24" style={{ flex: `${width} 1 0%` }} />
              ))}
            </div>
          ))}
    </div>
  )
}

function GifItem({ gif }: { gif: EmojiPickerGif }) {
  const image = "size-full object-cover"
  return (
    <button
      type="button"
      role="option"
      aria-selected={false}
      aria-label={gif.title}
      tabIndex={-1}
      data-slot="emoji-picker-gif"
      data-gif={gif.id}
      style={{ flex: `${gif.width / gif.height} 1 0%` }}
      className="group/gif relative min-w-0 cursor-default overflow-hidden rounded-md bg-muted outline-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-transparent after:transition-colors after:duration-fast hover:after:bg-background-overlay focus-visible:ring-3 focus-visible:ring-border-focus-ring focus-visible:after:border-ring"
    >
      {/* With reduced motion the still shows, and the GIF plays on hover or focus. Hidden lazy images don't load. */}
      <img
        src={gif.src}
        alt=""
        loading="lazy"
        draggable={false}
        className={cn(
          image,
          gif.stillSrc &&
            "motion-reduce:hidden motion-reduce:group-hover/gif:block motion-reduce:group-focus-visible/gif:block"
        )}
      />
      {gif.stillSrc && (
        <img
          src={gif.stillSrc}
          alt=""
          loading="lazy"
          draggable={false}
          className={cn(
            image,
            "hidden motion-reduce:block motion-reduce:group-hover/gif:hidden motion-reduce:group-focus-visible/gif:hidden"
          )}
        />
      )}
    </button>
  )
}

/* -------------------------------------------------------------------------------------------------
 * Footer
 * -----------------------------------------------------------------------------------------------*/

function EmojiPickerFooter({ className, children, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="emoji-picker-footer"
      className={cn(
        "flex min-h-13 items-center gap-2 px-4 py-2 shadow-[inset_0_1px_0_0_var(--border)]",
        className
      )}
      {...props}
    >
      {children ?? (
        <>
          <EmojiPickerView />
          <EmojiPickerSkinTone />
          <EmojiPickerSource />
        </>
      )}
    </div>
  )
}

// Lucide has no GIF icon. This one is drawn for Wright (Figma Icon/gif 2829:16411) in Lucide's style.
function GifIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M5.83335 5.66667H4.66669C4.31306 5.66667 3.97393 5.80714 3.72388 6.05719C3.47383 6.30724 3.33335 6.64638 3.33335 7V9C3.33335 9.35362 3.47383 9.69276 3.72388 9.94281C3.97393 10.1929 4.31306 10.3333 4.66669 10.3333H5.83335V8.33333M8.16669 5.66667V10.3333M10.5 10.3333V8M10.5 8V5.66667H12.6667M10.5 8H12.1667M2.66669 2H13.3334C14.4379 2 15.3334 2.89543 15.3334 4V12C15.3334 13.1046 14.4379 14 13.3334 14H2.66669C1.56212 14 0.666687 13.1046 0.666687 12V4C0.666687 2.89543 1.56212 2 2.66669 2Z" />
    </svg>
  )
}

/** The switch between Emojis and GIFs. Shows nothing when the picker has no loadGifs. */
function EmojiPickerView({ className, ...props }: Omit<React.ComponentProps<typeof TabsList>, "variant">) {
  const { view, setView, loadGifs } = useEmojiPicker()
  if (!loadGifs) return null
  return (
    <Tabs value={view} onValueChange={(next: EmojiPickerViewName) => setView(next)}>
      <TabsList aria-label="Emojis or GIFs" className={className} {...props}>
        <IconTab value="emojis" label="Emojis" icon={SmileIcon} />
        <IconTab value="gifs" label="GIFs" icon={GifIcon} />
      </TabsList>
    </Tabs>
  )
}

const HAND = { emoji: "✋", skinTones: true }

/** The hand that opens the six skin tones. Shows in the emoji view only. */
function EmojiPickerSkinTone({ className, ...props }: Omit<React.ComponentProps<"button">, "children">) {
  const { view, skinTone, setSkinTone } = useEmojiPicker()
  const [open, setOpen] = React.useState(false)
  const listRef = React.useRef<HTMLDivElement>(null)
  if (view !== "emojis") return null

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        data-slot="emoji-picker-skin-tone"
        aria-label={`Skin tone: ${SKIN_TONES[skinTone].label}`}
        className={cn(itemClasses, "ml-auto data-popup-open:bg-accent", className)}
        {...props}
      >
        <EmojiGlyph>{withSkinTone(HAND, skinTone)}</EmojiGlyph>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        aria-label="Skin tones"
        className={cn(surface, "w-auto overflow-visible p-1")}
        initialFocus={() => listRef.current?.querySelector<HTMLElement>("[aria-selected=true]") ?? true}
      >
        <div
          ref={listRef}
          role="listbox"
          tabIndex={-1}
          aria-label="Skin tones"
          aria-orientation="horizontal"
          className="flex outline-none"
          onKeyDown={(event) => moveFocus(event)}
        >
          {SKIN_TONES.map(({ value, label }) => (
            <Tooltip key={value}>
              <TooltipTrigger
                render={
                  <EmojiPickerItem
                    emoji={withSkinTone(HAND, value)}
                    name={label}
                    selected={value === skinTone}
                    tabIndex={value === skinTone ? 0 : -1}
                    onClick={() => {
                      setSkinTone(value)
                      setOpen(false)
                    }}
                  />
                }
              />
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  )
}

/**
 * The GIF provider's credit, in the GIF view only. GIPHY requires its official "Powered By GIPHY" mark, so
 * pass that as children before you launch: https://media.giphy.com/giphy-attribution-marks.zip
 */
function EmojiPickerSource({ className, children = "Powered by GIPHY", ...props }: React.ComponentProps<"span">) {
  const { view } = useEmojiPicker()
  if (view !== "gifs") return null
  return (
    <span
      data-slot="emoji-picker-source"
      className={cn("ml-auto text-label-xs text-muted-foreground", className)}
      {...props}
    >
      {children}
    </span>
  )
}

export {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerContent,
  EmojiPickerEmpty,
  EmojiPickerFooter,
  EmojiPickerHeader,
  EmojiPickerItem,
  EmojiPickerList,
  EmojiPickerPanel,
  EmojiPickerSearch,
  EmojiPickerSkinTone,
  EmojiPickerSource,
  EmojiPickerTrigger,
  EmojiPickerView,
  type EmojiPickerEmoji,
  type EmojiPickerGif,
  type EmojiPickerLoadGifs,
  type EmojiPickerProps,
  type EmojiPickerSkinToneValue,
}
