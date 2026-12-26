# Component gap audit

_7 Dec 2026 · Wright UI Kit — Alpha (Figma `tP5K2hUBcRXSfm27ghPOFY`) against the shadcn component index (66 components, Base UI variant)._

**Summary:** 37 of shadcn's 66 components are designed in Wright (Card, Dialog and Accordion added 9 Dec, kit v0.19.0). 29 have no Wright design yet, and 27 of those need one. Wright adds its own components and styles too (brand button colours, skeuomorphic switch, comments, featured icons, glass). The trading-specific ones (market activity rows, outcome and one-tap buttons) should stay out of the public registry.

Code status: rows marked **in registry** install with `npx shadcn add kaungu/Wright/<name>` (Accordion, Alert, Alert Dialog, Avatar, Badge, Breadcrumb, Button, Button Group, Card, Chart, Checkbox, Collapsible, Combobox, Command, Comment, Context Menu, Dialog, Drawer, Dropdown Menu, Empty, Featured icon, Field, Hover Card, Input, Input Group, Item, Kbd, Label, Menubar, Navigation Menu, Pagination, Popover, Progress, Radio Group, Scroll Area, Select, Separator, Sheet, Sidebar, Skeleton, Slider, Spinner, Switch, Table, Tabs, Textarea, Toast, Toggle, Toggle Group and Tooltip since 8 Dec; Message, Message Scroller, Bubble, Attachment, Marker, Code Block, Trace, Questionnaire and the 21 AI elements since 25 Dec); every other row is not in the registry yet.

## 1. In Wright Figma and in shadcn (37)

| shadcn | Wright Figma page | Wright parts / extras |
|---|---|---|
| Accordion | Accordions | Accordion, Accordion.Item (Open, Divider), Accordion.Trigger (hover underline, focus ring, disabled); **in registry** |
| Alert | Alerts | outline and subtle variants; colour from Intent; **in registry** |
| Avatar | Avatars | Avatar, Avatar group; status badge from Intent; **in registry** |
| Badge | Badges | colour from Intent; **in registry** |
| Breadcrumb | Breadcrumbs | Breadcrumb.Link, Breadcrumb.Page …; **in registry** |
| Button | Buttons | flat since kit v0.32.0; variants default (neutral in Figma), secondary, outline, ghost, destructive, link, **brand**; sizes incl. X Small (web) and Docked (mobile); shapes Rectangle, Pill, Square, Circle; states incl. loading and error; **in registry** |
| Button Group | Button groups | **in registry** |
| Card | Cards | Card (Size Default / Small, Media None / Image), Card.Header with an Action slot, Title, Description, Content and Footer slots; **in registry** |
| Chart | Charts | Area chart (Neutral / Gain / Loss), Chart tooltip; **in registry** |
| Checkbox | Checkboxes | **in registry** |
| Dialog | Dialogs | Dialog.Content (Desktop 448 / Mobile), Header, Title, Description, Overlay (background-overlay + 4px blur), Footer and close button; **in registry** |
| Dropdown Menu | Menus | Menu.Popup, Item, CheckboxItem, GroupLabel, Separator, Trigger (Base UI `Menu`); **in registry** |
| Field | Inputs | Field; **in registry** |
| Hover Card | Hover cards | HoverCard.Popup with content slot (Base UI `PreviewCard`); **in registry** |
| Input | Inputs | **in registry** |
| Input Group | Input groups | **in registry** |
| Kbd | Kbd | **in registry**; Kbd.Group, and the tooltip look inside a Tooltip |
| Label | Labels | **in registry** |
| Menubar | Menubars | **in registry** |
| Navigation Menu | Navigation menus | **in registry** |
| Pagination | Pagination | **in registry** |
| Popover | Popovers | Popover.Title, Popup slot; **in registry** |
| Progress | Progress indicators | **in registry** |
| Radio Group | Radio groups | **in registry** |
| Scroll Area | Scroll areas | **in registry** |
| Select | Select | Select.Trigger, Item, Popup, GroupLabel, Separator; **in registry** |
| Separator | Separators | **in registry** |
| Sidebar | Sidebars | Sidebar + MenuButton, MenuBadge, MenuSub, MenuSubButton, GroupLabel, Trigger; **in registry** |
| Skeleton | Progress indicators | **in registry** |
| Slider | Sliders | **in registry** |
| Spinner | Progress indicators | **in registry**; colours itself and sizes to the Button in its loading state |
| Switch | Switches | **skeuomorphic** style, oval thumb, brand type; **in registry** |
| Tabs | Tabs | labels or icons only (up to nine); **in registry** |
| Textarea | Inputs | **in registry** |
| Toggle | Toggles | **in registry** |
| Toggle Group | Toggle groups | **in registry** |
| Tooltip | Tooltips | **in registry**; Shortcut (a Kbd after the label) |

_(Field, Skeleton, Spinner, Textarea share a page with a sibling; under the one-component-per-page rule they may each need their own page.)_

## 2. Wright-only (custom)

| Component | Page | Recommendation |
|---|---|---|
| Fancy button | Buttons | The raised button, same props as Button; **in registry** as `fancy-button` |
| Banner | Banners | Not in shadcn; the reference is AlignUI. solid, subtle, outline and white, colour from Intent; **in registry** as `banner` |
| Fancy banner | Banners | The boxed banner, colour from the brand colour mode; **in registry** as `fancy-banner` |
| Emoji picker | Emoji pickers | Emojis and GIFs, with an optional header; a Drawer on phones; **in registry** as `emoji-picker` |
| Brand button (6 colours) | Buttons | In the registry as Button and Fancy button `variant="brand"`. The colour comes from `data-brand` (the "8. Brand colour" mode in Figma) |
| Switch skeuomorphic / oval | Switches | Ship as a Switch style prop |
| Social button | Buttons | Ship (sign-in with Google etc.) |
| Featured icons | Featured icons | Ship; **in registry** |
| Comment, Comment input, Comment menu, Comment list | Comments | Ship as a block built on shadcn Item; **in registry** |
| PnL chart card | Charts | Ship as a chart block (Card + Area chart) |
| Title menu | Menus | Ship if generic; review |
| Market activity (Holder / Position / Trade rows and lists) | Shared assets | **Keep private** (trading product) |
| Outcome buttons, One-tap buy button, Result dot | Shared assets | **Keep private** (trading product) |
| Glass effects, Prism Dark gradients | Foundations | Ship as tokens / effect styles |

## 3. In shadcn, missing from Wright Figma (29)

Grouped by priority for a general-purpose design system.

**P1: core, most products need these.** All eleven are designed in Figma since kit v0.21.0 (10 Dec 2026) and are moving to code in batches.

| Component | Notes |
|---|---|
| Alert Dialog | Designed in Figma v0.20.0 (Alert dialogs page). **in registry** |
| Sheet | Designed in Figma v0.20.0 (Sheets page); the code shipped first for the Sidebar's mobile drawer and was matched to the page on 14 Dec. **in registry** |
| Drawer | Mobile counterpart of Sheet. Designed in Figma v0.21.0 (Drawers page); swipe handle on touch screens only. **in registry** |
| Collapsible | Designed in Figma v0.21.0 (Collapsibles page). **in registry** |
| Table | Designed in Figma v0.20.0 (Tables page). **in registry** |
| Toast (Sonner) | shadcn's Base docs list Base UI Toast; designed in Figma v0.20.0 (Toasts page). **in registry** |
| Empty | Designed in Figma v0.21.0 (Empty states page). **in registry** |
| Context Menu | Reuses the Menu parts; designed in Figma v0.21.0 (Context menus page). **in registry** |
| Combobox | Base UI has a native Combobox; designed in Figma v0.21.0 (Comboboxes page). **in registry** |
| Command | Designed in Figma v0.20.0 (Commands page). **in registry**. Wright gap: built on cmdk, which brings a few Radix packages, because Base UI has no command palette (accepted by Ryan, 14 Dec) |
| Item | Designed in Figma v0.21.0 (Items page); Item Group Size added v0.22.0. **in registry** |

**P2: common.** All eight are designed in Figma since kit v0.23.0 (15 Dec 2026); Ryan's review answers are in v0.24.0, and all eight are in the registry (PRs #28, #29, #30).

| Component | Notes |
|---|---|
| Data Table | Composition of Table + Pagination; designed in Figma v0.23.0 (Data tables page), Pagination Full variant v0.24.0; shadcn's guide parts packaged as one item. **in registry** |
| Calendar | Designed in Figma v0.23.0 (Calendars page). **in registry** |
| Date Picker | Calendar + Popover; designed in Figma v0.23.0 (Date pickers page); shadcn's examples packaged as `DatePicker` and `DateRangePicker`. **in registry** |
| Input OTP | Designed in Figma v0.23.0 (Input OTP page). **in registry** |
| Native Select | Designed in Figma v0.23.0 (Native selects page). **in registry** |
| Carousel | Designed in Figma v0.23.0 (Carousels page). **in registry** |
| Resizable | Designed in Figma v0.23.0 (Resizables page). **in registry** |
| Aspect Ratio | Utility, minimal design; designed in Figma v0.23.0 (Aspect ratios page). **in registry** |

**P3: AI and chat set (newer in shadcn)**

| Component | Notes |
|---|---|
| Message | Designed in Figma v0.27.0 (Messages page). **in registry** |
| Message Scroller | Designed in Figma v0.27.0 (Message scroller page). **in registry** |
| Bubble | Designed in Figma v0.27.0 (Bubbles page). **in registry** |
| Attachment | Designed in Figma v0.27.0 (Attachments page). **in registry** |
| Marker | Designed in Figma v0.27.0 (Markers page). **in registry** |
| Code Block | Designed in Figma v0.27.0 (Code blocks page). **in registry** |
| Trace | Designed in Figma v0.27.0 (Trace page). **in registry** |
| Questionnaire | Designed in Figma v0.27.0 (Questionnaire page). **in registry** |

**AI elements (23 Dec, kit v0.27.0)**

shadcn ships these as examples to copy, so they aren't in its count of 66 components. Wright has all 21, each with its own Figma page and its own registry item in `registry/ai`: AI Message, Chain of Thought, Chat, Checkpoint, Confirmation, Context, File Tree, Inline Citation, Model Selector, Plan, Prompt Input, Queue, Reasoning, Sources, Stack Trace, Subagent, Suggestion, Task, Terminal, Test Results and Tool; **in registry**.

Wright gaps found while building them:

- No syntax colours in the kit. Code block uses Shiki's GitHub themes.
- No hover colour for muted, tinted and destructive bubbles used as buttons. They rely on the cursor and the focus ring.
- No stop button on Prompt input for a reply that is still coming.
- Secondary text on background-tertiary is 4.3:1, under AA.
- The smallest pill is 28 tall, so a line of text with an Inline citation grows. A 24 one would fit better.

**No Figma page needed**

| Component | Why |
|---|---|
| Typography | Covered by Wright text styles |
| Direction | RTL utility, no visual design |

## Next steps

1. Ryan picks which P1 gaps to design first (Todoist: "Design missing Figma components").
2. Registry starts with components in section 1, Button first.
3. Re-run this audit when shadcn adds components; the weekly upstream diff Action (phase 4) will flag them.
