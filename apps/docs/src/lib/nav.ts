// The site's navigation: the sidebar, the search, and the previous/next links all read this list.
// A page marked `soon` shows in the sidebar but isn't linked until its page is written.

export type NavItem = {
  title: string
  href: string
  description?: string
  soon?: boolean
}

export type NavGroup = {
  title: string
  items: NavItem[]
}

export type NavSection = {
  title: string
  groups: NavGroup[]
}

const c = (title: string, slug: string, description: string, soon = true): NavItem => ({
  title,
  href: `/components/${slug}/`,
  description,
  soon,
})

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
          { title: "Colour", href: "/foundations/colour/", description: "Roles, intents and the brand colour." },
          { title: "Typography", href: "/foundations/typography/", description: "Satoshi and Geist Mono, the type scale." },
          { title: "Spacing", href: "/foundations/spacing/", description: "The multiples-of-4 spacing scale." },
          { title: "Radius", href: "/foundations/radius/", description: "Corner radius, from xs to 2xl." },
          { title: "Elevation", href: "/foundations/elevation/", description: "Bevel, Skeuo and glass surfaces." },
          { title: "Iconography", href: "/foundations/iconography/", description: "Lucide icons at Wright sizes." },
        ],
      },
    ],
  },
  {
    title: "Components",
    groups: [
      {
        title: "Actions",
        items: [
          c("Button", "button", "Lets people take an action, confirm a choice or move forward.", false),
          c("Button group", "button-group", "Related buttons joined into one control.", false),
          c("Toggle", "toggle", "A button that switches between on and off.", false),
          c("Toggle group", "toggle-group", "A set of toggles where one or more can be on.", false),
        ],
      },
      {
        title: "Inputs and forms",
        items: [
          c("Field", "field", "Label, control, help text and error as one unit.", false),
          c("Label", "label", "Names a form control.", false),
          c("Input", "input", "A single line of text.", false),
          c("Textarea", "textarea", "Several lines of text.", false),
          c("Input group", "input-group", "An input with icons, text or buttons attached.", false),
          c("Input OTP", "input-otp", "A one-time code, one box per character.", false),
          c("Checkbox", "checkbox", "Turns an option on or off, alone or in a list.", false),
          c("Radio group", "radio-group", "One choice from a short list.", false),
          c("Switch", "switch", "Turns a setting on or off right away.", false),
          c("Slider", "slider", "Picks a value or a range by dragging.", false),
          c("Select", "select", "One choice from a list in a popup.", false),
          c("Native select", "native-select", "The browser's own select, styled.", false),
          c("Combobox", "combobox", "A select you can type in to filter.", false),
          c("Calendar", "calendar", "Picks a date or a range on a month grid.", false),
          c("Date picker", "date-picker", "A field that opens a calendar.", false),
        ],
      },
      {
        title: "Data display",
        items: [
          c("Avatar", "avatar", "A person or an organisation, as a picture or initials.", false),
          c("Badge", "badge", "A short label for status or a count.", false),
          c("Card", "card", "A surface that groups related content.", false),
          c("Item", "item", "A row of media, text and actions.", false),
          c("Table", "table", "Rows and columns of data.", false),
          c("Data table", "data-table", "A table with sorting, filters and pages.", false),
          c("Chart", "chart", "Line, area and bar charts in Wright colours.", false),
          c("Featured icon", "featured-icon", "An icon on a bevelled tile, to lead a section.", false),
          c("Kbd", "kbd", "A key or a shortcut.", false),
          c("Carousel", "carousel", "Slides that scroll sideways.", false),
          c("Aspect ratio", "aspect-ratio", "Keeps media at a fixed shape.", false),
          c("Comment", "comment", "A message in a discussion thread.", false),
        ],
      },
      {
        title: "Feedback",
        items: [
          c("Alert", "alert", "A message about the page or a task.", false),
          c("Toast", "toast", "A brief message that comes and goes.", false),
          c("Progress", "progress", "How far along a task is.", false),
          c("Spinner", "spinner", "Something is loading.", false),
          c("Skeleton", "skeleton", "A placeholder while content loads.", false),
          c("Empty", "empty", "What to show when there's nothing yet.", false),
        ],
      },
      {
        title: "Overlays",
        items: [
          c("Dialog", "dialog", "A window over the page for a focused task.", false),
          c("Alert dialog", "alert-dialog", "Asks people to confirm before something important.", false),
          c("Sheet", "sheet", "A panel that slides in from an edge.", false),
          c("Drawer", "drawer", "A panel that slides up, made for touch.", false),
          c("Popover", "popover", "Rich content in a bubble, opened on click.", false),
          c("Hover card", "hover-card", "A preview that opens on hover.", false),
          c("Tooltip", "tooltip", "A short hint on hover or focus.", false),
          c("Dropdown menu", "dropdown-menu", "A list of actions opened from a button.", false),
          c("Context menu", "context-menu", "Actions opened with a right-click.", false),
          c("Command", "command", "Search and run commands from the keyboard.", false),
        ],
      },
      {
        title: "Navigation",
        items: [
          c("Breadcrumb", "breadcrumb", "Where the page sits in the hierarchy.", false),
          c("Tabs", "tabs", "Switches between views of the same content.", false),
          c("Pagination", "pagination", "Moves between pages of results.", false),
          c("Navigation menu", "navigation-menu", "A site's main links, with menus.", false),
          c("Menubar", "menubar", "A desktop-style bar of menus.", false),
          c("Sidebar", "sidebar", "An app's main navigation, at the side.", false),
        ],
      },
      {
        title: "Layout",
        items: [
          c("Separator", "separator", "A line between groups of content.", false),
          c("Accordion", "accordion", "Sections that open and close.", false),
          c("Collapsible", "collapsible", "One section that opens and closes.", false),
          c("Scroll area", "scroll-area", "A scrolling region with Wright scrollbars.", false),
          c("Resizable", "resizable", "Panels people can resize.", false),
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
