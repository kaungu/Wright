// The site's navigation: the sidebar, the search, and the previous/next links all read this list.
// Sections and names follow the pages in the Wright Figma kit: Foundations, Base components, AI elements,
// A to Z in each. A page marked `soon` shows in the sidebar but isn't linked until its page is written.

export type NavItem = {
  title: string
  href: string
  description?: string
  /** Other names people search for. */
  keywords?: string
  soon?: boolean
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export type NavSection = {
  title: string
  /** Draws the items on a line from the section title, instead of as rows with icons. */
  lines?: boolean
  groups: NavGroup[]
}

const component = (title: string, slug: string, description: string, keywords: string): NavItem => ({
  title,
  href: `/components/${slug}/`,
  description,
  keywords,
})

const element = (title: string, slug: string): NavItem => ({ title, href: `/ai-elements/${slug}/`, soon: true })

export const nav: NavSection[] = [
  {
    title: "Get started",
    groups: [
      {
        title: "",
        items: [
          { title: "Introduction", href: "/", description: "What Wright is and how it fits together." },
          {
            title: "Installation",
            href: "/get-started/installation/",
            description: "Add the Wright theme and components to a project.",
          },
          {
            title: "Principles",
            href: "/get-started/principles/",
            description: "The beliefs behind every Wright decision.",
          },
        ],
      },
    ],
  },
  {
    title: "Foundations",
    groups: [
      {
        title: "",
        items: [
          {
            title: "Colour",
            href: "/foundations/colour/",
            description: "Roles, intents and the brand colour.",
            keywords: "Color, palette, tokens",
          },
          {
            title: "Elevation",
            href: "/foundations/elevation/",
            description: "Bevel, Skeuo and glass surfaces.",
            keywords: "Shadow, effect styles, depth",
          },
          {
            title: "Iconography",
            href: "/foundations/iconography/",
            description: "Lucide icons at Wright sizes.",
            keywords: "Icons, lucide",
          },
          {
            title: "Radius",
            href: "/foundations/radius/",
            description: "Corner radius, from xs to 2xl.",
            keywords: "Rounded corners",
          },
          {
            title: "Spacing",
            href: "/foundations/spacing/",
            description: "The multiples-of-4 spacing scale.",
            keywords: "Padding, gap, sizes",
          },
          {
            title: "Typography",
            href: "/foundations/typography/",
            description: "Host Grotesk and Geist Mono, the type scale.",
            keywords: "Fonts, text styles",
          },
        ],
      },
    ],
  },
  {
    title: "Base components",
    lines: true,
    groups: [
      {
        title: "",
        items: [
          component("Accordion", "accordion", "Sections that open and close.", "Expandable sections, disclosure group, FAQ list"),
          component("Alert", "alert", "A message about the page or a task.", "Banner, callout, inline message, notice"),
          component("Alert dialog", "alert-dialog", "Asks people to confirm before something important.", "Confirmation dialog, confirm modal, are-you-sure"),
          component("Aspect ratio", "aspect-ratio", "Keeps media at a fixed shape.", "Ratio box, media frame"),
          component("Avatar", "avatar", "A person or an organisation, as a picture or initials.", "Profile picture, user image, persona"),
          component("Badge", "badge", "A short label for status or a count.", "Tag, pill, chip, status label, lozenge"),
          component("Breadcrumb", "breadcrumb", "Where the page sits in the hierarchy.", "Breadcrumbs, crumb trail, path, location"),
          component("Button", "button", "Lets people take an action, confirm a choice or move forward.", "Action, call to action, CTA, fancy button, raised button"),
          component("Button group", "button-group", "Related buttons joined into one control.", "Segmented buttons, split button, toolbar group"),
          component("Calendar", "calendar", "Picks a date or a range on a month grid.", "Date grid, month view, day picker"),
          component("Card", "card", "A surface that groups related content.", "Panel, tile, container, surface"),
          component("Carousel", "carousel", "Slides that scroll sideways.", "Slider, slideshow, gallery"),
          component("Chart", "chart", "Line, area and bar charts in Wright colours.", "Graph, plot, visualisation"),
          component("Checkbox", "checkbox", "Turns an option on or off, alone or in a list.", "Check box, tick box"),
          component("Collapsible", "collapsible", "One section that opens and closes.", "Disclosure, show more, expander"),
          component("Combobox", "combobox", "A select you can type in to filter.", "Autocomplete, typeahead, searchable select, multi-select"),
          component("Command", "command", "Search and run commands from the keyboard.", "Command palette, command menu, quick search, launcher, ⌘K"),
          component("Comment", "comment", "A message in a discussion thread.", "Discussion, thread, reply, feedback"),
          component("Context menu", "context-menu", "Actions opened with a right-click.", "Right-click menu, shortcut menu, long-press menu"),
          component("Data table", "data-table", "A table with sorting, filters and pages.", "Data grid, table view, list view"),
          component("Date picker", "date-picker", "A field that opens a calendar.", "Date input, date field, range picker"),
          component("Dialog", "dialog", "A window over the page for a focused task.", "Modal, modal window, lightbox, popup"),
          component("Drawer", "drawer", "A panel that slides up, made for touch.", "Bottom sheet, action sheet, swipeable panel"),
          component("Dropdown menu", "dropdown-menu", "A list of actions opened from a button.", "Menu, overflow menu, kebab menu, action menu, more menu"),
          component("Empty", "empty", "What to show when there's nothing yet.", "Empty state, zero state, blank slate, no results"),
          component("Featured icon", "featured-icon", "An icon on a bevelled tile, to lead a section.", "Icon tile, icon badge, feature icon"),
          component("Field", "field", "Label, control, help text and error as one unit.", "Form field, form item, form control"),
          component("Hover card", "hover-card", "A preview that opens on hover.", "Preview card, link preview, profile card, hover preview"),
          component("Input", "input", "A single line of text.", "Text field, text box"),
          component("Input group", "input-group", "An input with icons, text or buttons attached.", "Input adornment, input with addon, affix"),
          component("Input OTP", "input-otp", "A one-time code, one box per character.", "One-time password, verification code, PIN input"),
          component("Item", "item", "A row of media, text and actions.", "List item, row, cell"),
          component("Kbd", "kbd", "A key or a shortcut.", "Keyboard key, shortcut, keycap, hotkey"),
          component("Label", "label", "Names a form control.", "Form label, field name"),
          component("Menubar", "menubar", "A desktop-style bar of menus.", "Application menu, menu bar, toolbar menus"),
          component("Native select", "native-select", "The browser's own select, styled.", "HTML select, system select"),
          component("Navigation menu", "navigation-menu", "A site's main links, with menus.", "Mega menu, site navigation, header navigation, nav bar"),
          component("Pagination", "pagination", "Moves between pages of results.", "Pager, page numbers, paging"),
          component("Popover", "popover", "Rich content in a bubble, opened on click.", "Popup, flyout, bubble, overlay panel"),
          component("Progress", "progress", "How far along a task is.", "Progress bar, meter, loading bar"),
          component("Radio group", "radio-group", "One choice from a short list.", "Radio buttons, option buttons"),
          component("Resizable", "resizable", "Panels people can resize.", "Split view, split pane, panel group"),
          component("Scroll area", "scroll-area", "A scrolling region with Wright scrollbars.", "Scroll container, scroll view, overflow region"),
          component("Select", "select", "One choice from a list in a popup.", "Dropdown, picker, select menu"),
          component("Separator", "separator", "A line between groups of content.", "Divider, rule, hairline"),
          component("Sheet", "sheet", "A panel that slides in from an edge.", "Side panel, slide-over, flyout, off-canvas"),
          component("Sidebar", "sidebar", "An app's main navigation, at the side.", "Side navigation, side nav, nav rail, app shell"),
          component("Skeleton", "skeleton", "A placeholder while content loads.", "Placeholder, shimmer, loading state, ghost"),
          component("Slider", "slider", "Picks a value or a range by dragging.", "Range slider, range input"),
          component("Spinner", "spinner", "Something is loading.", "Loader, loading indicator, activity indicator, throbber"),
          component("Switch", "switch", "Turns a setting on or off right away.", "Toggle switch, on/off switch"),
          component("Table", "table", "Rows and columns of data.", "Data grid, list view"),
          component("Tabs", "tabs", "Switches between views of the same content.", "Tab bar, segmented views, tab list"),
          component("Textarea", "textarea", "Several lines of text.", "Multi-line input, text area"),
          component("Toast", "toast", "A brief message that comes and goes.", "Snackbar, notification, flash message, Sonner"),
          component("Toggle", "toggle", "A button that switches between on and off.", "Toggle button, icon toggle"),
          component("Toggle group", "toggle-group", "A set of toggles where one or more can be on.", "Segmented control, button toggle group"),
          component("Tooltip", "tooltip", "A short hint on hover or focus.", "Hint, info tip, label, title"),
        ],
      },
    ],
  },
  {
    title: "AI elements",
    lines: true,
    groups: [
      {
        title: "",
        items: [
          element("AI message", "ai-message"),
          element("Chain of thought", "chain-of-thought"),
          element("Chat", "chat"),
          element("Checkpoint", "checkpoint"),
          element("Confirmation", "confirmation"),
          element("Context", "context"),
          element("File tree", "file-tree"),
          element("Inline citation", "inline-citation"),
          element("Model selector", "model-selector"),
          element("Plan", "plan"),
          element("Prompt input", "prompt-input"),
          element("Queue", "queue"),
          element("Reasoning", "reasoning"),
          element("Sources", "sources"),
          element("Stack trace", "stack-trace"),
          element("Subagent", "subagent"),
          element("Suggestion", "suggestion"),
          element("Task", "task"),
          element("Terminal", "terminal"),
          element("Test results", "test-results"),
          element("Tool", "tool"),
        ],
      },
    ],
  },
]

/** Every linked page, in sidebar order, for previous/next. */
export const pages: (NavItem & { section: string; group: string })[] = nav.flatMap((section) =>
  section.groups.flatMap((group) =>
    group.items.filter((item) => !item.soon).map((item) => ({ ...item, section: section.title, group: group.title }))
  )
)

export function findPage(pathname: string) {
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`
  return pages.findIndex((page) => page.href === path)
}
