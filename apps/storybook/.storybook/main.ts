import { readFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import type { StorybookConfig } from "@storybook/react-vite"
import tailwindcss from "@tailwindcss/vite"

const registry = fileURLToPath(new URL("../../../registry/wright", import.meta.url))
const root = fileURLToPath(new URL("../../../", import.meta.url))

// Registry files import each other the way they do once installed ("@/components/ui/separator",
// "@/hooks/use-mobile", "@/lib/utils"). Point those imports at the registry file that installs to that path.
const installed = {
  name: "wright-installed-paths",
  enforce: "pre" as const,
  resolveId(id: string) {
    const match = id.match(/^@\/((?:components\/ui|hooks|lib)\/.+)$/)
    if (!match) return null
    const registryJson = JSON.parse(readFileSync(root + "registry.json", "utf8"))
    const file = registryJson.items
      .flatMap((item: { files?: { path: string; target?: string }[] }) => item.files ?? [])
      .find((f: { target?: string }) => f.target === `${match[1]}.tsx` || f.target === `${match[1]}.ts`)
    return file ? root + file.path : null
  },
}

const config: StorybookConfig = {
  framework: "@storybook/react-vite",
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-designs", "storybook-addon-pseudo-states"],
  core: { disableTelemetry: true },
  async viteFinal(config) {
    const { mergeConfig } = await import("vite")
    return mergeConfig(config, {
      plugins: [installed, tailwindcss()],
      resolve: {
        // Stories import registry/wright files as "@/button/button".
        alias: [{ find: /^@\/(?!components\/ui\/|hooks\/|lib\/)/, replacement: `${registry}/` }],
        // Registry files live outside this package, so resolve their packages from here.
        dedupe: [
          "react",
          "react-dom",
          "@base-ui/react",
          "@shadcn/react",
          "@tanstack/react-table",
          "class-variance-authority",
          "clsx",
          "cmdk",
          "date-fns",
          "embla-carousel-react",
          "input-otp",
          "lucide-react",
          "react-day-picker",
          "react-resizable-panels",
          "recharts",
          "shiki",
          "tailwind-merge",
        ],
      },
      server: { fs: { allow: ["../../.."] } },
    })
  },
}

export default config
