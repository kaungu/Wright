import type { Decorator, Preview } from "@storybook/react-vite"
import { useEffect } from "react"

import "./wright.css"

// Light and dark come from the `dark` class, and the brand colour from the `data-brand` attribute,
// as in a project. Both sit on the same wrapper so the brand variables resolve in that theme.
const Theme: Decorator = (Story, context) => {
  const { theme, brand } = context.globals as { theme?: string; brand?: string }
  // Popups (Tooltip and later Popover, Menu…) render in a layer on <body>, outside the wrapper, so the
  // page itself follows the theme too. In "Light + dark" they open in light.
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark")
    document.documentElement.dataset.brand = brand ?? "blue"
  }, [theme, brand])
  // On a Docs page each story is a small block, so it shouldn't fill the screen.
  const fill = context.viewMode === "docs" ? "" : "min-h-screen"
  const pane = (mode: "light" | "dark", fill = "") => (
    <div
      className={`${mode === "dark" ? "dark " : ""}${fill} bg-background p-8 font-sans text-foreground`}
      data-brand={brand ?? "blue"}
    >
      <Story />
    </div>
  )

  if (theme === "both") {
    return (
      // Side by side when both fit, otherwise dark wraps under light.
      <div className={`flex flex-wrap ${fill} [&>div]:min-w-fit [&>div]:grow [&>div]:basis-0`}>
        {pane("light")}
        {pane("dark")}
      </div>
    )
  }
  return pane(theme === "dark" ? "dark" : "light", fill)
}

const preview: Preview = {
  decorators: [Theme],
  parameters: {
    layout: "fullscreen",
    controls: { expanded: true, sort: "requiredFirst" },
    options: { storySort: { order: ["Overview", "Components", "AI elements"] } },
    // Visual tests (Chromatic): every story is snapshotted once in light and once in dark, so popups,
    // which open on <body>, are checked in both themes too. Brand colours are covered by the stories
    // that show them.
    chromatic: {
      modes: {
        light: { theme: "light" },
        dark: { theme: "dark" },
      },
    },
  },
  globalTypes: {
    theme: {
      description: "Light, dark, or both side by side",
      toolbar: {
        title: "Theme",
        icon: "mirror",
        dynamicTitle: true,
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
          { value: "both", title: "Light + dark", icon: "sidebyside" },
        ],
      },
    },
    brand: {
      description: "Brand colour (Figma collection 8. Brand colour)",
      toolbar: {
        title: "Brand",
        icon: "paintbrush",
        dynamicTitle: true,
        items: [
          { value: "blue", title: "Blue (default)" },
          { value: "red", title: "Red" },
          { value: "orange", title: "Orange" },
          { value: "yellow", title: "Yellow" },
          { value: "green", title: "Green" },
          { value: "purple", title: "Purple" },
        ],
      },
    },
  },
  initialGlobals: { theme: "light", brand: "blue" },
  tags: ["autodocs"],
}

export default preview
